import { expect } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { base, launchBrowser } from "./browser-env.mjs";

const out = path.resolve("artifacts/reference-upgrade/local");
await mkdir(out, { recursive: true });
const browser = await launchBrowser();
const checks = [], errors = [];
const track = (page) => page.on("pageerror", (error) => errors.push(String(error)));
const shot = (page, name) => page.screenshot({ path: path.join(out, name + ".png") });
async function check(name, fn) {
  try {
    await fn();
    checks.push({ name, status: "pass" });
    console.log("PASS", name);
  } catch (error) {
    checks.push({ name, status: "fail", error: String(error) });
    console.error("FAIL", name, String(error));
  }
}

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
  track(page);
  await page.goto(base + "/qa-lab");
  const lab = page.getByRole("region", { name: "Interactive QA Lab" });
  await check("QA Lab supports pointer pan, zoom, and reset", async () => {
    const canvas = lab.getByRole("region", { name: /^Evidence canvas/ });
    await lab.getByRole("button", { name: "Zoom in" }).click();
    await expect(lab.getByLabel("Zoom level")).not.toHaveText("100%");
    await expect(canvas).toBeVisible();
    const position = () => canvas.evaluate(e => [e.scrollLeft, e.scrollTop]);
    const start = await position();
    const bounds = await canvas.boundingBox();
    const x = bounds.x + bounds.width * 0.6, y = bounds.y + bounds.height * 0.55;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x - 180, y - 85, { steps: 8 });
    await expect(canvas).toHaveAttribute("data-dragging", "true");
    await expect.poll(position).not.toEqual(start);
    await page.mouse.up();
    await expect(canvas).toHaveAttribute("data-dragging", "false");
    await shot(page, "qa-lab-canvas");
    await lab.getByRole("button", { name: "Reset view" }).click();
    await expect(lab.getByLabel("Zoom level")).toHaveText("100%");
  });
  await check("QA Lab list, filter, keyboard inspector, and focus return", async () => {
    await lab.getByRole("button", { name: "List view", exact: true }).click();
    const artifacts = lab.getByRole("region", { name: "Artifact list" });
    await expect(artifacts.getByRole("article")).toHaveCount(8);
    const api = lab.getByRole("group", { name: "Filter artifacts" }).getByRole("button", { name: "API & contracts", exact: true });
    await api.click();
    await expect(api).toHaveAttribute("aria-pressed", "true");
    await expect(artifacts.getByRole("article")).toHaveCount(2);
    const inspect = artifacts.getByRole("button", { name: /^Inspect / }).first();
    const title = (await inspect.getAttribute("aria-label")).replace(/^Inspect /, "");
    await inspect.focus();
    await inspect.press("Enter");
    const dialog = page.getByRole("dialog", { name: title });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Tab");
    expect(await dialog.evaluate(e => e.contains(document.activeElement))).toBe(true);
    await shot(page, "qa-lab-inspector");
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(inspect).toBeFocused();
  });

  const mobileOptions = {
    viewport: { width: 390, height: 844 }, reducedMotion: "reduce", isMobile: true, hasTouch: true,
  };
  for (const [id, route] of [
    ["automation", "automation-testing"], ["mobile", "mobile-testing"], ["manual", "manual-testing"],
    ["api", "api-testing"], ["performance", "performance-testing"],
  ]) {
    await check("keyboard door " + route + " and browser Back", async () => {
      const doorPage = await browser.newPage(mobileOptions);
      track(doorPage);
      try {
        await doorPage.goto(base + "/#doors");
        const door = doorPage.locator(`#doors [data-door="${id}"] button`);
        await door.scrollIntoViewIfNeeded();
        await door.focus();
        await door.press("Enter");
        await expect(doorPage).toHaveURL(base + "/" + route);
        await doorPage.goBack();
        await expect(doorPage).toHaveURL(base + "/#doors");
        await expect(door).toBeFocused();
      } finally {
        await doorPage.close();
      }
    });
  }
  const touch = await browser.newPage(mobileOptions);
  track(touch);
  await check("coarse pointer and reduced motion retain readable scroll controls", async () => {
    await touch.goto(base + "/automation-testing");
    const card = touch.locator("[data-project-card]").first();
    const screen = card.getByRole("region", { name: /scrollable monitor screen/i });
    await expect(card).toHaveCSS("position", "relative");
    await expect(screen).toHaveCSS("overflow-y", "auto");
    await card.getByRole("button", { name: /Scroll .* screen down/i }).tap();
    await expect.poll(() => screen.evaluate(e => e.scrollTop)).toBeGreaterThan(0);
  });
  await check("reduced-motion QA Lab defaults to the accessible list", async () => {
    await touch.goto(base + "/qa-lab");
    await expect(touch.getByRole("region", { name: "Artifact list" }).getByRole("article")).toHaveCount(8);
    await expect(touch.getByRole("region", { name: /^Evidence canvas/ })).toHaveCount(0);
    await shot(touch, "qa-lab-mobile-list");
  });
  await check("standalone preview inherits saved theme", async () => {
    await page.goto(base);
    const dark = page.getByRole("button", { name: "Switch to Dark Mode", exact: true });
    if (await dark.isVisible()) await dark.click();
    await expect(page.locator("html")).toHaveClass(/dark-theme/);
    await page.goto(base + "/qa-doors/index.html");
    await expect(page.locator("html")).toHaveAttribute("data-mode", "dark");
  });
  await check("skip link targets the subpage main", async () => {
    await page.goto(base + "/about");
    const skip = page.getByRole("link", { name: "Skip to content", exact: true }).first();
    await skip.focus();
    await skip.press("Enter");
    await expect(page.getByRole("main")).toBeFocused();
  });
} finally {
  await browser.close();
  await writeFile(path.join(out, "extended-regression.json"), JSON.stringify({ checks, errors }, null, 2));
}
if (checks.some(c => c.status === "fail") || errors.length) process.exitCode = 1;
