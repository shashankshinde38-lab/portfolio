import { expect } from "@playwright/test";
import { base, launchBrowser } from "./browser-env.mjs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const out = path.resolve("artifacts/door-and-card");
await mkdir(out, { recursive: true });
const browser = await launchBrowser();
const checked = [];
const errors = [];
const track = (page) => page.on("pageerror", (e) => errors.push(String(e)));
const screenshot = (page, name) =>
  page.screenshot({ path: path.join(out, "ability-" + name + ".png") });
const cardButton = (page) => page.getByRole("button", { name: /3D Ability Card of Shashank/ });
try {
  const desktop = await browser.newContext({ viewport: { width: 1866, height: 946 } });
  await desktop.addInitScript(() => sessionStorage.setItem("ss_intro_viewed", "true"));
  const page = await desktop.newPage();
  track(page);
  let allowImage;
  let artworkRequested = false;
  const holdImage = new Promise((resolve) => {
    allowImage = resolve;
  });
  const artwork = "**/images/premium_portfolio_portrait.webp";
  await page.route(artwork, async (route) => {
    artworkRequested = true;
    await holdImage;
    await route.continue().catch(() => { });
  });
  await page.goto(base + "/work", { waitUntil: "domcontentloaded" });
  const progress = page.getByRole("progressbar", { name: "Loading the card" });
  const dialog = page.getByRole("dialog", { name: "3D Ability Card of Shashank Shinde" });
  await expect.poll(() => artworkRequested).toBe(true);
  await expect(progress).toBeVisible();
  await expect
    .poll(async () => Number(await progress.getAttribute("aria-valuenow")))
    .toBeGreaterThan(0);
  await expect(progress).not.toHaveAttribute("aria-valuenow", "100");
  await expect(dialog).toHaveAttribute("data-card-ready", "false");
  await expect(dialog.locator(".ability-card-stage-wrap")).toHaveAttribute("inert", "");
  await screenshot(page, "loader");
  checked.push("Network-delayed art holds real progress below 100 percent.");
  await page.getByRole("button", { name: "Close Ability Card" }).click();
  await expect(page).toHaveURL(base + "/");
  allowImage();
  await page.unroute(artwork);
  checked.push("Close works before art is ready.");
  const trigger = page.getByRole("button", { name: "My ability card", exact: true });
  await trigger.click();
  await expect(dialog).toHaveAttribute("data-card-ready", "true");
  const card = cardButton(page);
  const stage = dialog.locator(".ability-card-stage");
  await expect(card).toBeVisible();
  await expect(card.getByRole("heading")).toHaveCount(0);
  await expect(stage.getByRole("heading", { name: "Shashank Shinde" })).toBeVisible();
  await expect(stage.getByRole("img", { name: "Professional portrait of Shashank Shinde" })).toBeVisible();
  for (const [skill, rating] of [
    ["Web & Mobile Testing", "90"],
    ["End-to-End Testing", "85"],
    ["API Testing", "88"],
    ["Regression & Bug Reverification", "85"],
  ]) {
    const row = stage.locator(".card-skill-row").filter({ hasText: skill });
    await expect(row.locator(".card-skill-score")).toHaveText(rating);
  }
  await expect(stage.locator(".card-skill-row")).toHaveCount(4);
  await expect(progress).toHaveCount(0);
  await expect(stage).toHaveAttribute("data-reveal", "resting");
  const front = await stage.boundingBox();
  expect(front.width).toBeCloseTo(440, 0);
  expect(front.height).toBeCloseTo(440 / 0.682, 0);
  await screenshot(page, "front");
  checked.push("Art, four current QA ratings and desktop card dimensions.");
  const x = front.x + front.width / 2,
    y = front.y + front.height / 2;
  await page.mouse.move(x + 120, y - 30);
  const transform = () => stage.evaluate((el) => el.style.transform);
  await expect.poll(transform).toMatch(/rotate/);
  const atHover = await transform();
  await page.mouse.down();
  await page.mouse.move(x - 80, y + 60, { steps: 12 });
  await expect(stage).toHaveClass(/is-dragging/);
  await expect.poll(transform).not.toEqual(atHover);
  await page.mouse.up();
  await page.mouse.dblclick(x, y);
  await expect(card).toHaveAttribute("aria-pressed", "true");
  await page.mouse.move(50, 400);
  await page.waitForTimeout(900);
  await screenshot(page, "back");
  await page.getByRole("button", { name: "Verified credentials" }).click();
  const credentials = page.getByRole("region", { name: "Verified credentials" });
  await expect(credentials).toContainText("SEED Infotech Pune");
  await expect(credentials).toContainText("99.4%");
  await credentials.focus();
  await page.keyboard.press("Escape");
  await expect(credentials).toHaveCount(0);
  await card.focus();
  await page.keyboard.press("Space");
  await expect(card).toHaveAttribute("aria-pressed", "false");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  checked.push(
    "Tilt, drag, double-click, credentials, two Escape levels, Space flip and focus return.",
  );
  await desktop.close();

  const phone = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const mobile = await phone.newPage();
  track(mobile);
  await mobile.goto(base + "/work", { waitUntil: "domcontentloaded" });
  await expect(mobile.getByRole("dialog", { name: "3D Ability Card of Shashank Shinde" }))
    .toHaveAttribute("data-card-ready", "true");
  const small = cardButton(mobile);
  await expect(small).toBeVisible();
  const size = await small.boundingBox();
  expect(size.x).toBeGreaterThanOrEqual(0);
  expect(size.y + size.height).toBeLessThan(844);
  await screenshot(mobile, "touch-front");
  await small.tap();
  await expect(small).toHaveAttribute("aria-pressed", "true");
  await mobile.getByRole("button", { name: "FLIP TO FRONT" }).tap();
  await expect(small).toHaveAttribute("aria-pressed", "false");
  await expect
    .poll(() =>
      mobile.locator(".ability-card-body").evaluate((el) => {
        const durations = getComputedStyle(el).transitionDuration;
        return Math.max(...durations.split(",").map((duration) =>
          parseFloat(duration) * (duration.trim().endsWith("ms") ? 1 : 1000),
        ));
      }),
    )
    .toBeLessThanOrEqual(1);
  await phone.close();
  checked.push("Touch tap, flip button, reduced-motion and small-screen fit.");
  expect(errors).toEqual([]);
  await writeFile(
    path.join(out, "ability-regression.json"),
    JSON.stringify({ checked, front, errors }, null, 2),
  );
  console.log(JSON.stringify({ checked: checked.length, front, errors }));
} finally {
  await browser.close();
}
