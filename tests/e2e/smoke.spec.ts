import { expect, test } from "@playwright/test";

test("home page loads with brand tokens", async ({ page }) => {
    const res = await page.goto("/");
    expect(res?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    const crimson = await page.evaluate(() => 
        getComputedStyle(document.documentElement).getPropertyValue("--crimson").trim()
    );
    expect(crimson.toLowerCase()).toBe("#8c000f");
});