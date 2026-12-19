import assert from "node:assert/strict";
import axe from "axe-core";
import { expect } from "@playwright/test";
import { base, launchBrowser } from "./browser-env.mjs";

const sitemap = await fetch(base + "/sitemap.xml");
assert.equal(sitemap.status, 200);
const paths = Array.from((await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => new URL(url).pathname);
assert.ok(paths.includes("/") && paths.includes("/contact") && paths.includes("/qa-lab"));
paths.push("/work", "/missing-portfolio-page-seo-check");

const browser = await launchBrowser();
const failures = [];
try {
  for (const colorScheme of ["light", "dark"]) {
    const context = await browser.newContext({
      colorScheme,
      reducedMotion: "reduce",
      viewport: { width: 320, height: 862 },
    });
    try {
      const page = await context.newPage();
      for (const route of paths) {
        const response = await page.goto(base + route, { waitUntil: "domcontentloaded" });
        assert.equal(response?.status(), route === "/missing-portfolio-page-seo-check" ? 404 : 200, route);
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        if (route === "/work") {
          const card = page.getByRole("dialog", { name: "3D Ability Card of Shashank Shinde" });
          await expect(card).toHaveAttribute("data-card-ready", "true");
          await expect(card.getByRole("button", { name: /^3D Ability Card of Shashank Shinde/ }))
            .toHaveAttribute("data-reveal", "resting");
        }
        await page.addScriptTag({ content: axe.source });
        const violations = await page.evaluate(async () => {
          const { violations } = await window.axe.run({
            runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
          });
          return violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }));
        });
        if (violations.length) failures.push({ route, colorScheme, violations });
      }
      console.log(`Checked ${paths.length} pages at 320 px in the ${colorScheme} theme.`);
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
assert.deepEqual(failures, []);
