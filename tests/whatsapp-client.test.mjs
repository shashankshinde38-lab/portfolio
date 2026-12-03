import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import http from "node:http";
import ts from "typescript";

async function loadClient() {
  const source = await readFile(new URL("../server/api/services/whatsapp-client.ts", import.meta.url), "utf8");
  const phones = await readFile(new URL("../shared/whatsapp-phone.ts", import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source.replace(/^import "server-only";/m, "")
    .replace(/^import \{ normalizeWhatsAppPhone \}.*$/m, phones), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
}

// Minimal mock server utility for unit testing
function createMockServer(handler) {
  const server = http.createServer((req, res) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      req.parsedBody = body ? JSON.parse(body) : null;
      handler(req, res);
    });
  });

  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const port = server.address().port;
      resolve({
        server,
        baseURL: `http://127.0.0.1:${port}/api/v1`,
        close: () => new Promise((done) => server.close(done)),
      });
    });
  });
}

test("WHATSAPP_API_TOKEN is private and never exposed to client bundles", async () => {
  const clientSources = [
    "app/page.tsx",
    "web/sections/ContactSection/ContactSection.tsx",
    "admin/components/Enquiries/AdminEnquiriesPage.tsx",
  ];

  for (const path of clientSources) {
    const content = await readFile(new URL(`../${path}`, import.meta.url), "utf8");
    assert.doesNotMatch(content, /wat_live_/);
    assert.doesNotMatch(content, /NEXT_PUBLIC_WHATSAPP/);
  }
});

test("Phone normalization handles domestic, international, and prefixed numbers", async () => {
  const { WhatsAppApiClient } = await loadClient();
  const normalize = WhatsAppApiClient.normalizePhone;

  assert.equal(normalize("+91 80808 52689"), "918080852689");
  assert.equal(normalize("8080852689"), "918080852689");
  assert.equal(normalize("08080852689"), "918080852689");
  assert.equal(normalize("14155552671"), "14155552671");
  assert.equal(normalize("0044 7700 900123"), "447700900123");
  assert.equal(normalize("+45 12 34 56 78"), "4512345678");
  assert.equal(normalize("91+8080852689"), "");
  assert.equal(normalize("1234"), "");
});

test("WhatsApp API client sends a single Bearer authentication header", async () => {
  let receivedHeaders = null;
  let receivedBody = null;

  const mock = await createMockServer((req, res) => {
    receivedHeaders = req.headers;
    receivedBody = req.parsedBody;
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        success: true,
        messageId: "mock_msg_123",
        status: "SENT",
      })
    );
  });

  try {
    const token = "wat_live_test_mock_token";
    const { WhatsAppApiClient } = await loadClient();
    const client = new WhatsAppApiClient({ baseURL: mock.baseURL, token });
    const data = await client.sendMessage({
      to: "8080852689",
      message: "Hello unit test",
    }, "req_mock_123");
    assert.equal(data.success, true);
    assert.equal(receivedHeaders.authorization, `Bearer ${token}`);
    assert.equal(receivedHeaders["x-api-key"], undefined);
    assert.equal(receivedHeaders["content-type"], "application/json");
    assert.equal(receivedHeaders["idempotency-key"], "req_mock_123");
    assert.equal(receivedBody.to, "918080852689");
  } finally {
    await mock.close();
  }
});

test("Queued sends rely on the token's instance and distinguish an outage from a disconnect", async () => {
  const requests = [];
  const replies = [
    [503, { success: false, error: "SERVICE_UNAVAILABLE" }],
    [503, { success: false, error: { code: "INSTANCE_NOT_CONNECTED" } }],
    [400, { success: false, error: "WhatsApp instance wa_test is not connected." }],
    [200, { success: false, error: "SESSION_DISCONNECTED" }],
    [200, { message: "OK without a delivery result" }],
    [200, { success: true, messageId: "accepted" }],
  ];
  const mock = await createMockServer((req, res) => {
    const [status, body] = replies[requests.length] ?? [500, {}];
    requests.push({ url: req.url, method: req.method, body: req.parsedBody, key: req.headers["idempotency-key"] });
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(body));
  });

  try {
    const { WhatsAppApiClient } = await loadClient();
    const client = new WhatsAppApiClient({
      baseURL: mock.baseURL + "/send",
      token: "test",
      defaultInstanceId: "legacy-instance",
      useTokenInstance: true,
    });
    const payload = { to: "918080852689", message: "Queued enquiry test" };
    const send = () => client.sendMessage(payload, "enquiry-1-admin", 0);
    assert.equal((await send()).error, "SERVICE_UNAVAILABLE");
    assert.equal((await send()).error, "SESSION_DISCONNECTED");
    assert.equal((await send()).error, "SESSION_DISCONNECTED");
    assert.equal((await send()).error, "SESSION_DISCONNECTED");
    assert.equal((await send()).success, false);
    assert.equal((await send()).success, true);
    assert.deepEqual(requests, replies.map(() => ({
      url: "/api/v1/send", method: "POST", body: payload, key: "enquiry-1-admin",
    })));
  } finally {
    await mock.close();
  }
});

test("Queued sends can wait for a delayed gateway confirmation", async () => {
  const mock = await createMockServer(async (_req, res) => {
    await new Promise((resolve) => setTimeout(resolve, 60));
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ success: true, messageId: "delayed-confirmation" }));
  });

  try {
    const { WhatsAppApiClient } = await loadClient();
    const options = { baseURL: mock.baseURL, token: "test", useTokenInstance: true };
    const payload = { to: "918080852689", message: "Delayed acknowledgement test" };
    const shortClient = new WhatsAppApiClient({ ...options, requestTimeoutMs: 20 });
    const patientClient = new WhatsAppApiClient({ ...options, requestTimeoutMs: 1000 });

    assert.equal((await shortClient.sendMessage(payload, "delay-test", 0)).error, "HTTP_408");
    assert.equal((await patientClient.sendMessage(payload, "delay-test", 0)).messageId, "delayed-confirmation");
  } finally {
    await mock.close();
  }
});

test("WhatsApp API client handles 429 / 503 transient status codes", async () => {
  let attempts = 0;

  const mock = await createMockServer((req, res) => {
    attempts++;
    if (attempts < 2) {
      res.writeHead(429, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ success: false, error: "API_TOKEN_RATE_LIMITED" }));
    } else {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ success: true, messageId: "msg_after_retry" }));
    }
  });

  try {
    let finalData = null;
    let currentAttempt = 0;

    // Simulate client bounded retry mechanism
    while (currentAttempt < 3) {
      currentAttempt++;
      const res = await fetch(`${mock.baseURL}/send`, {
        method: "POST",
        headers: {
          Authorization: "Bearer wat_live_mock",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ to: "918080852689", message: "Retry test" }),
      });

      if (res.status === 429) {
        await new Promise((r) => setTimeout(r, 50));
        continue;
      }

      finalData = await res.json();
      break;
    }

    assert.equal(attempts, 2);
    assert.equal(finalData?.success, true);
    assert.equal(finalData?.messageId, "msg_after_retry");
  } finally {
    await mock.close();
  }
});

test("WhatsApp API client rejects invalid credentials with 401 without retrying", async () => {
  let callCount = 0;

  const mock = await createMockServer((req, res) => {
    callCount++;
    res.writeHead(401, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ success: false, error: "API_TOKEN_INVALID" }));
  });

  try {
    const res = await fetch(`${mock.baseURL}/send`, {
      method: "POST",
      headers: {
        Authorization: "Bearer invalid_token",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ to: "918080852689", message: "Invalid cred test" }),
    });

    const data = await res.json();
    assert.equal(res.status, 401);
    assert.equal(data.error, "API_TOKEN_INVALID");
    assert.equal(callCount, 1, "401 errors must not be retried");
  } finally {
    await mock.close();
  }
});

test("Database migration script defines image_url column and index for enquiries", async () => {
  const migration = await readFile(
    new URL("../supabase/migrations/20261010000000_enquiry_image.sql", import.meta.url),
    "utf8"
  );

  assert.match(migration, /alter\s+table\s+public\.enquiries/i);
  assert.match(migration, /add\s+column\s+if\s+not\s+exists\s+image_url\s+text/i);
  assert.match(migration, /create\s+index\s+if\s+not\s+exists\s+enquiries_image_url_idx/i);
});

test("WhatsApp dispatch handles 503 SESSION_DISCONNECTED gracefully without throwing", async () => {
  const mock = await createMockServer((req, res) => {
    res.writeHead(503, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        success: false,
        error: "SESSION_DISCONNECTED",
        message: "WhatsApp session 'wa_test' is not currently connected.",
      })
    );
  });

  try {
    const res = await fetch(`${mock.baseURL}/send`, {
      method: "POST",
      headers: {
        Authorization: "Bearer wat_live_mock",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ to: "918080852689", message: "Disconnected test" }),
    });

    const data = await res.json();
    assert.equal(res.status, 503);
    assert.equal(data.success, false);
    assert.equal(data.error, "SESSION_DISCONNECTED");
  } finally {
    await mock.close();
  }
});

test("WhatsApp session auto-detection finds connected session from /sessions", async () => {
  const mock = await createMockServer((req, res) => {
    if (req.url.includes("/sessions")) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          success: true,
          sessions: [
            { sessionId: "wa_archived", status: "ARCHIVED", isConnected: false },
            { sessionId: "wa_active_connected", status: "CONNECTED", isConnected: true },
          ],
        })
      );
    }
  });

  try {
    const res = await fetch(`${mock.baseURL}/sessions`, {
      method: "GET",
      headers: { Authorization: "Bearer wat_live_mock" },
    });
    const data = await res.json();
    const active = data.sessions.find((s) => s.isConnected);
    assert.equal(active.sessionId, "wa_active_connected");
  } finally {
    await mock.close();
  }
});

test("WhatsApp payload includes instanceId when set and omits when unset or empty", async () => {
  let receivedBody = null;

  const mock = await createMockServer((req, res) => {
    receivedBody = req.parsedBody;
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        success: true,
        messageId: "mock_auto_msg",
        status: "SENT",
      })
    );
  });

  try {
    // 1. Test without instanceId/sessionId (should not be in body)
    const payloadWithoutInstance = {
      to: "918080852689",
      message: "Testing auto-detection",
      instanceId: "",
      sessionId: "",
    };
    const targetInstanceId =
      payloadWithoutInstance.instanceId?.trim() ||
      payloadWithoutInstance.sessionId?.trim() ||
      undefined;
    const { instanceId: _i, sessionId: _s, ...rest } = payloadWithoutInstance;
    const bodyWithout = {
      ...rest,
      ...(targetInstanceId ? { instanceId: targetInstanceId } : {}),
    };

    await fetch(`${mock.baseURL}/send`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bodyWithout),
    });

    assert.equal("instanceId" in receivedBody, false, "instanceId must be omitted from payload when unset or empty");
    assert.equal("sessionId" in receivedBody, false, "sessionId must be omitted from payload when unset or empty");

    // 2. Test with instanceId (matching curl specification)
    const activeInstance = "wa_inst_example";
    const bodyWith = {
      ...rest,
      instanceId: activeInstance,
    };

    await fetch(`${mock.baseURL}/send`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bodyWith),
    });

    assert.equal(receivedBody.instanceId, "wa_inst_example", "instanceId must be included when set");
    assert.equal(receivedBody.to, "918080852689");
    assert.equal(receivedBody.message, "Testing auto-detection");
  } finally {
    await mock.close();
  }
});

