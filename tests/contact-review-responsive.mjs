import { expect } from "@playwright/test";
import { base, launchBrowser } from "./browser-env.mjs";

const browser = await launchBrowser();
const cases = [
  { width: 320, height: 862, theme: "dark", inline: true },
  { width: 320, height: 568, theme: "light", inline: false },
  { width: 375, height: 667, theme: "light", inline: true },
  { width: 667, height: 375, theme: "dark", inline: false },
  { width: 820, height: 1180, theme: "dark", inline: true },
  { width: 1440, height: 900, theme: "light", inline: false },
];

async function assertReviewFits(form) {
  const overflow = await form.locator(".contact-overlay-modal").evaluate((modal) => {
    const selectors = ".review-summary-card, .review-row, .review-k, .review-v, .review-v-msg, .contact-modal-actions, .contact-modal-actions button";
    return [modal, ...modal.querySelectorAll(selectors)]
      .filter((node) => node.scrollWidth > node.clientWidth + 1)
      .map((node) => node.className);
  });
  expect(overflow).toEqual([]);
}

try {
  for (const { width, height, theme, inline } of cases) {
    const context = await browser.newContext({ viewport: { width, height }, colorScheme: theme, reducedMotion: "reduce" });
    try {
      const page = await context.newPage();
      await page.addInitScript(() => {
        window.enquiryAnalytics = [];
        window.addEventListener("portfolio_analytics", (event) => {
          if (event.detail.event === "contact_submit_success") window.enquiryAnalytics.push(event.detail);
        });
      });
      let received;
      let allowResponse;
      const responseReady = new Promise((resolve) => { allowResponse = resolve; });
      await context.route("**/api/enquiries", async (route) => {
        received = route.request().postDataJSON();
        await responseReady;
        await route.fulfill({ status: 201, json: { success: true } });
      });
      try {
        await page.goto(base + (inline ? "/contact" : "/"));
        if (!inline) {
          await page.locator(".site-footer").getByRole("button", { name: /^start an enquiry$/i }).click();
        }
        const form = page.getByRole(inline ? "region" : "dialog", { name: "Start QA Enquiry" });
        const next = form.getByRole("button", { name: "Continue" });
        await form.getByRole("button", { name: /Freelance QA Testing/ }).click();
        await next.click();
        await form.getByRole("button", { name: /Immediate \(1-2 weeks\)/ }).click();
        await next.click();
        const email = "abcdefghij".repeat(6) + "@quality-assurance.example";
        const company = "LongOrganizationIdentifier".repeat(3);
        const message = "Review this test case:\nhttps://example.invalid/" + "longunbrokentext".repeat(44);
        await form.getByLabel("Your Full Name").fill("Responsive QA");
        await form.getByLabel("Work Email Address").fill(email);
        await form.getByLabel("Organization / Project").fill(company);
        await next.click();
        await form.getByLabel("Testing Specifications & Context").fill(message);
        await next.click();
        await expect(form.getByRole("heading", { name: "Review your enquiry before dispatch" })).toBeFocused();
        await expect(form.locator(".review-v").filter({ hasText: email })).toBeVisible();
        await expect(form.locator(".review-v").filter({ hasText: company })).toBeVisible();
        await expect(form.locator(".review-v-msg")).toHaveText(message.replace("\n", " "));
        await assertReviewFits(form);
        if (inline) {
          expect(await form.locator(".contact-overlay-modal").evaluate((modal) => modal.scrollHeight - modal.clientHeight)).toBeLessThanOrEqual(1);
        }
        if (width < 1200) {
          const menu = page.getByRole("button", { name: "Open navigation menu" });
          await expect(menu).toBeVisible();
          const menuBounds = await menu.boundingBox();
          expect(menuBounds.x + menuBounds.width).toBeLessThanOrEqual(width);
        }
        const back = form.getByRole("button", { name: "Back" });
        await back.scrollIntoViewIfNeeded();
        await expect(back).toBeInViewport();
        await back.click();
        await expect(form.getByLabel("Testing Specifications & Context")).toHaveValue(message);
        await next.click();
        const submit = form.getByRole("button", { name: "Transmit Enquiry" });
        await submit.scrollIntoViewIfNeeded();
        await expect(submit).toBeInViewport();
        await submit.click();
        await expect(form.getByRole("button", { name: /dispatching enquiry/i })).toBeDisabled();
        await assertReviewFits(form);
        allowResponse();
        await expect(form.getByRole("heading", { name: "Enquiry Received Successfully!" })).toBeVisible();
        expect(received.email).toBe(email);
        expect(received.message).toContain(message);
        const success = await page.evaluate(() => window.enquiryAnalytics);
        expect(success).toEqual([{
          event: "contact_submit_success",
          data: { location: inline ? "contact_page" : "contact_overlay", reasonCategory: "freelance-qa" },
        }]);
        console.log("PASS", inline ? "contact page" : "overlay", width + "x" + height, theme);
      } finally {
        allowResponse();
      }
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
