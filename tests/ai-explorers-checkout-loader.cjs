const assert = require("node:assert/strict");
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    for (const scenario of ["ready", "script-failed"]) {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      await page.route("https://js.paystack.co/v2/inline.js", (route) => scenario === "ready"
        ? route.fulfill({ status: 200, contentType: "application/javascript", body: "window.PaystackPop = class { resumeTransaction(code) { window.checkoutCode = code; } };" })
        : route.abort());
      await page.route("**/api/ai-explorers/initialize", (route) => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ accessCode: "test-access-code", reference: "test-reference" }) }));
      await page.route("**/api/ai-explorers/verify?**", (route) => route.fulfill({ status: 200, contentType: "application/json", body: '{"verified":false}' }));
      await page.goto("http://127.0.0.1:8765/ai-explorers/", { waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => document.documentElement.dataset.aiExplorersReady === "true");
      assert.equal(await page.locator('script[src="https://js.paystack.co/v2/inline.js"]').count(), 0, "Paystack must not block page startup");
      await page.locator("[data-ai-product='workbook']").first().click();
      await page.locator("[data-ai-checkout-form] input[name='firstName']").fill("Checkout Test");
      await page.locator("[data-ai-checkout-form] input[name='email']").fill("checkout-test@example.com");
      await page.locator("[data-ai-checkout-form] button[type='submit']").click();
      if (scenario === "ready") {
        await page.waitForFunction(() => window.checkoutCode === "test-access-code");
        assert.equal(await page.locator("[data-ai-checkout-dialog]").evaluate((dialog) => dialog.open), false);
      } else {
        await page.locator(".ai-explorers-checkout-status").getByText("Secure checkout could not load", { exact: false }).waitFor();
        assert.equal(await page.locator("[data-ai-checkout-dialog]").evaluate((dialog) => dialog.open), true);
        assert.equal(await page.locator("[data-ai-checkout-form] button[type='submit']").isEnabled(), true);
      }
      await page.close();
    }
    console.log(JSON.stringify({ passed: true, scenarios: ["ready", "script-failed"] }));
  } finally {
    await browser.close();
  }
})().catch((error) => { console.error(error); process.exit(1); });
