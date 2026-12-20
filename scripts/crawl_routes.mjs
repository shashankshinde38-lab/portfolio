import { writeFile } from "node:fs/promises";

import { setTimeout as delay } from "node:timers/promises";

const canonicalOrigin = "https://shashankshindeportfolio.vercel.app";
const target = new URL(process.env.SEO_TEST_ORIGIN ?? canonicalOrigin).origin;
const report = { checkedAt: new Date().toISOString(), target, pages: [], endpoints: [], problems: [] };
async function request(url, options = {}) {
  const send = () => fetch(url, { redirect: "manual", signal: AbortSignal.timeout(15_000), ...options });
  try {
    const response = await send();
    if (response.status !== 429 && response.status < 500) return response;
    await response.body?.cancel();
  } catch (error) {
    if (!["TimeoutError", "TypeError"].includes(error.name)) throw error;
  }
  await delay(1_000);
  return send();
}
const tags = (html, element) => Array.from(html.matchAll(new RegExp("<" + element + "\\b[^>]*>", "gi")), ([tag]) =>
  Object.fromEntries(Array.from(tag.matchAll(/([\w:-]+)="([^"]*)"/g), ([, name, value]) => [name, value])),
);
const problem = (url, message) => report.problems.push({ url, message });
const hasNoindex = (value) => /\b(?:noindex|none)\b/i.test(value ?? "");
const matchesUrl = (values, url) => values.length === 1 && URL.canParse(values[0]) && new URL(values[0]).href === url.href;
const sameOriginAssets = new Set();
const sameOriginLinks = new Set();
const socialImages = new Set();
const titles = new Set();
const descriptions = new Set();

async function auditPage(url) {
  const path = url.pathname;
  const start = performance.now();
  const res = await request(new URL(path, target));
  const html = await res.text();
  const head = html.split("</head>", 1)[0];
  const metas = tags(head, "meta");
  const links = tags(head, "link");
  const title = Array.from(head.matchAll(/<title>([^<]*)<\/title>/g), ([, text]) => text);
  const meta = (name, key = "name") => metas.filter((tag) => tag[key] === name).map((tag) => tag.content);
  const descriptionsForPage = meta("description");
  const canonical = links.filter((tag) => tag.rel === "canonical").map((tag) => tag.href);
  const images = meta("og:image", "property");
  const ogFields = ["title", "description", "type", "site_name", "locale", "image:width", "image:height", "image:alt"];
  const twitterFields = ["title", "description", "image", "image:alt"];
  const twitter = meta("twitter:card");
  const headings = Array.from(html.matchAll(/<h1\b/g)).length;
  const indexes = [...meta("robots"), ...meta("googlebot"), res.headers.get("x-robots-tag")];
  const graphTypes = [];

  for (const [, data] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const schema = JSON.parse(data);
      graphTypes.push(...(schema["@graph"] ?? [schema]).map((entity) => entity["@type"]));
    } catch {
      problem(path, "Invalid JSON-LD");
    }
  }

  if (res.status !== 200) problem(path, "Expected HTTP 200");
  if (head === html) problem(path, "Missing initial HTML head");
  if (!matchesUrl(canonical, url)) problem(path, "Incorrect canonical");
  if (title.length !== 1 || !title[0]?.trim() || titles.has(title[0])) problem(path, "Missing or duplicate title");
  if (descriptionsForPage.length !== 1 || !descriptionsForPage[0]?.trim() || descriptions.has(descriptionsForPage[0])) {
    problem(path, "Missing or duplicate description");
  }
  if (indexes.some(hasNoindex)) problem(path, "Sitemap URL has an indexing restriction");
  if (headings !== 1) problem(path, "Expected one initial HTML H1");
  if (!graphTypes.length || graphTypes.some((type) => !type)) problem(path, "Missing structured data type");
  if (!matchesUrl(meta("og:url", "property"), url) || images.length !== 1 ||
      !URL.canParse(images[0]) || new URL(images[0]).origin !== canonicalOrigin ||
      twitter.join() !== "summary_large_image" ||
      meta("twitter:image").join() !== images[0] ||
      ogFields.some((name) => meta("og:" + name, "property").filter(Boolean).length !== 1) ||
      twitterFields.some((name) => meta("twitter:" + name).filter(Boolean).length !== 1)) {
    problem(path, "Incomplete social metadata");
  }
  titles.add(title[0]);
  descriptions.add(descriptionsForPage[0]);

  const outgoingLinks = new Set();
  for (const [value, set] of [
    ...images.map((src) => [src, sameOriginAssets]),
    ...links.filter((tag) => /^(?:icon|apple-touch-icon|manifest)$/.test(tag.rel)).map(({ href }) => [href, sameOriginAssets]),
    ...tags(html, "img").map(({ src }) => [src, sameOriginAssets]),
    ...tags(html, "a").filter(({ href }) => href).map(({ href }) => [href, sameOriginLinks]),
  ]) {
    if (!value) continue;
    const reference = new URL(value.replaceAll("&amp;", "&"), url);
    if (reference.origin === canonicalOrigin && !reference.pathname.startsWith("/api/")) {
      set.add(reference.pathname);
      if (set === sameOriginLinks && reference.pathname !== path) outgoingLinks.add(reference.pathname);
    }
  }
  for (const image of images.filter((src) => URL.canParse(src))) {
    const address = new URL(image);
    if (address.origin === canonicalOrigin) socialImages.add(address.pathname);
  }

  report.pages.push({
    path, status: res.status, elapsedMs: Math.round(performance.now() - start),
    title: title[0], description: descriptionsForPage[0], canonical: canonical[0],
    headings, robots: indexes.filter(Boolean), socialImage: images[0],
    socialType: meta("og:type", "property")[0], twitterCard: twitter[0], graphTypes,
    outgoingLinks: [...outgoingLinks],
  });
}

async function checkEndpoint(path, expectedStatus, validate, headers) {
  const res = await request(new URL(path, target), { headers });
  report.endpoints.push({
    path, status: res.status, location: res.headers.get("location"),
    cache: res.headers.get("cache-control"), type: res.headers.get("content-type"),
  });
  if (res.status !== expectedStatus || (validate && !(await validate(res)))) {
    problem(path, "Unexpected status, headers, or content");
  }
  if (!res.bodyUsed) await res.body?.cancel();
}

try {
  const sitemap = await request(new URL("/sitemap.xml", target));
  const xml = await sitemap.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, value]) => new URL(value));
  const sitemapPaths = new Set(urls.map((url) => url.pathname));
  if (sitemap.status !== 200 || urls.length === 0 || urls.length !== sitemapPaths.size ||
      !sitemapPaths.has("/") || !sitemapPaths.has("/contact") || !sitemapPaths.has("/projects") ||
      urls.some((url) => url.origin !== canonicalOrigin || url.hash || url.search)) {
    throw new Error("Invalid production sitemap");
  }

  for (const url of urls) {
    try {
      await auditPage(url);
    } catch (error) {
      problem(url.pathname, error.message);
    }
  }

  const pageByPath = new Map(report.pages.map((page) => [page.path, page]));
  const depths = new Map([["/", 0]]);
  const queue = ["/"];
  for (const from of queue) {
    for (const to of pageByPath.get(from)?.outgoingLinks ?? []) {
      if (!sitemapPaths.has(to) || depths.has(to)) continue;
      depths.set(to, depths.get(from) + 1);
      queue.push(to);
    }
  }
  for (const page of report.pages) {
    page.incomingLinks = report.pages.reduce((count, source) =>
      count + Number(source.outgoingLinks.includes(page.path)), 0);
    page.depthFromHome = depths.get(page.path) ?? null;
    if (page.depthFromHome === null) problem(page.path, "Sitemap page is unreachable from the homepage through initial HTML links");
  }

  await checkEndpoint("/robots.txt", 200, async (res) => {
    const robots = await res.text();
    const groups = robots.split(/\r?\n\s*\r?\n/);
    return robots.includes("Sitemap: " + canonicalOrigin + "/sitemap.xml") &&
      ["Googlebot", "Googlebot-Image", "Bingbot", "OAI-SearchBot", "Claude-SearchBot", "PerplexityBot", "*"].every((agent) =>
        groups.some((group) => group.split(/\r?\n/).includes("User-agent: " + agent) &&
          group.includes("Allow: /") && group.includes("Disallow: /admin") && group.includes("Disallow: /api/")),
      );
  });
  await checkEndpoint("/llms.txt", 200, async (res) => (await res.text()).includes("[Homepage](" + canonicalOrigin + "/)"));
  await checkEndpoint("/llms-full.txt", 200);
  await checkEndpoint("/favicon.ico", 200, (res) => res.headers.get("content-type")?.startsWith("image/"));
  await checkEndpoint("/files/Shashank_Shinde_Resume.pdf", 200, (res) => res.headers.get("content-type")?.startsWith("application/pdf"));
  await checkEndpoint("/work", 200, async (res) => /name="robots" content="noindex/.test(await res.text()));
  await checkEndpoint("/missing-portfolio-page-seo-check", 404);
  if (report.pages.some((page) => page.path.startsWith("/field-notes/"))) {
    await checkEndpoint("/field-notes/feed.xml", 200, async (res) => {
      const feed = await res.text();
      const articles = report.pages.filter((page) => page.path.startsWith("/field-notes/"));
      return res.headers.get("content-type")?.includes("application/rss+xml") &&
        articles.every((page) => page.graphTypes.includes("Article") &&
          feed.includes(`<guid>${page.canonical}</guid>`));
    });
    await checkEndpoint("/field-notes/nonexistent-article", 404);
  }

  for (const path of [...sameOriginAssets, ...sameOriginLinks]) {
    if (sitemapPaths.has(path) || report.endpoints.some((endpoint) => endpoint.path === path)) continue;
    const validate = socialImages.has(path) ? (res) => res.headers.get("content-type")?.startsWith("image/") : undefined;
    await checkEndpoint(path, 200, validate);
  }
} catch (error) {
  problem(target, error.message);
}

if (process.env.SEO_CRAWL_REPORT) {
  await writeFile(process.env.SEO_CRAWL_REPORT, JSON.stringify(report, null, 2) + "\n");
}
console.log(report.pages.length + " sitemap pages and " + report.endpoints.length + " additional URLs checked.");
for (const issue of report.problems) console.error(issue.url + " " + issue.message);
process.exitCode = Number(report.problems.length > 0);
