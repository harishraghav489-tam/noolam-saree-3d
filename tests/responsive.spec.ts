import { expect, test } from "@playwright/test";

for (const [width, height] of [[320, 568], [390, 844], [720, 400], [820, 1180]]) {
  test.describe(`${width} × ${height}`, () => {
    test.use({ viewport: { width, height }, isMobile: true, hasTouch: true });

    test("can browse looks, inspect a product and open the edit bag", async ({ page }) => {
      await page.goto("/");
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      const nextLook = page.getByRole("button", { name: "Next look" });
      await nextLook.scrollIntoViewIfNeeded();
      await expect(nextLook).toBeInViewport({ ratio: 1 });
      await nextLook.tap();
      await expect(page.locator(".look-count")).toContainText("2 of");

      await page.getByRole("button", { name: "Menu", exact: true }).tap();
      await page.getByRole("dialog").getByRole("link", { name: "The Rack" }).tap();
      await page.getByRole("button", { name: "Sarees", exact: true }).tap();
      await page.locator(".catalog-rail button").first().tap();
      const sheet = page.getByRole("dialog");
      await sheet.getByRole("button", { name: "View second photo" }).tap();
      await sheet.getByRole("button", { name: "Add to edit bag" }).tap();
      await sheet.getByRole("button", { name: "Close product details" }).tap();
      await page.getByRole("button", { name: "Bag", exact: true }).tap();
      await expect(page.getByRole("dialog")).toContainText("Total");
    });
  });
}

test("desktop keeps the inline navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".nav-links").getByText("The Rack")).toBeVisible();
  await expect(page.getByRole("button", { name: "Menu", exact: true })).toBeHidden();
});
