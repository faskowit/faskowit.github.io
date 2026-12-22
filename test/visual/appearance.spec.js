const { test, expect } = require("@playwright/test");
const { preparePage, openPage, stabilizeVisuals } = require("./helpers");

const routes = [
  { path: "/", id: "home" },
  { path: "/notes/", id: "notes" },
  { path: "/projects/", id: "projects" },
  { path: "/publications/", id: "publications", fullPage: false },
  { path: "/code-data/", id: "code-data" },
  { path: "/explore/edge-time-series/", id: "edge-time-series" },
];

// Reference images are generated in the same pinned Linux container as CI.
test.skip(process.platform !== "linux", "Run screenshot comparisons in the documented Playwright container.");

for (const theme of ["light", "dark"]) {
  for (const route of routes) {
    test(`${route.id} appearance (${theme})`, async ({ page }) => {
      await preparePage(page, theme);
      await openPage(page, route.path);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await stabilizeVisuals(page);
      // Load lazy images before capturing the full page and catch broken assets.
      await page.locator("img").evaluateAll((images) => images.forEach((image) => (image.loading = "eager")));
      await expect
        .poll(() => page.locator("img:visible").evaluateAll((images) => images.every((image) => image.complete && image.naturalWidth > 0)))
        .toBe(true);
      await expect(page).toHaveScreenshot(`${route.id}-${theme}.png`, { fullPage: route.fullPage !== false });
    });
  }
}
