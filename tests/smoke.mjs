import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const money = value => new Intl.NumberFormat(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
function dcf(fcf, growth, discount, terminal, debt, shares) {
  let pv = 0;
  for (let year = 1; year <= 5; year++) pv += fcf * Math.pow(1 + growth / 100, year) / Math.pow(1 + discount / 100, year);
  const f5 = fcf * Math.pow(1 + growth / 100, 5);
  const tv = f5 * (1 + terminal / 100) / (discount / 100 - terminal / 100);
  return (pv + tv / Math.pow(1 + discount / 100, 5) - debt) / shares;
}
try {
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
  assert.equal(await page.title(), "DCF Valuation Calculator — Eleanor Ridge");
  const initial = dcf(100000000, 8, 10, 3, 200000000, 50000000);
  assert.equal(await page.locator("#per-share").innerText(), money(initial));
  assert.equal(await page.locator("#error").innerText(), "");

  await page.locator("#discount").fill("3");
  assert.equal(await page.locator("#error").innerText(), "Discount rate must be greater than terminal growth.");
  await page.locator("#discount").fill("12");
  assert.equal(await page.locator("#error").innerText(), "");
  assert.equal(await page.locator("#per-share").innerText(), money(dcf(100000000, 8, 12, 3, 200000000, 50000000)));

  await page.locator("#reset").click();
  assert.equal(await page.locator("#per-share").innerText(), money(initial));
  await page.setViewportSize({ width: 390, height: 844 });
  assert.ok(await page.locator("#per-share").isVisible());
  console.log("DCF smoke test passed: baseline valuation, WACC/terminal validation, recalculation, reset, and mobile visibility.");
} finally {
  await browser.close();
}
