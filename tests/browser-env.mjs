import { chromium } from "@playwright/test";

export const base = (process.env.TEST_BASE_URL || "http://localhost:3000").replace(/\/$/, "");

export function launchBrowser() {
  const channel = process.env.TEST_BROWSER_CHANNEL || (process.platform === "win32" ? "msedge" : undefined);
  return chromium.launch({ channel });
}
