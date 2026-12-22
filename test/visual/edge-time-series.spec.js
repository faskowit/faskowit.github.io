const { test: base, expect } = require("@playwright/test");
const { preparePage, openPage } = require("./helpers");
const { createPresets } = require("../../assets/js/edge-time-series.js");

const route = "/explore/edge-time-series/";
const assetPattern = /\/assets\/(?:js|css)\/edge-time-series\.(?:js|css)(?:[?#]|$)/;
const numericText = async (locator) => Number((await locator.textContent()).trim().replace(/−/g, "-"));
const test = base.extend({
  runtimeErrors: [
    async ({ page }, use) => {
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await use(errors);
      expect(errors, "The explainer should not emit uncaught JavaScript errors").toEqual([]);
    },
    { auto: true },
  ],
});

test("edge time-series presets and time controls update the plotted contributions", async ({ page }, testInfo) => {
  await preparePage(page);
  await openPage(page, route);
  const explainer = page.locator("#edge-explainer");
  await expect(explainer).toHaveAttribute("data-ready", "true");
  await expect(page.getByRole("main").getByRole("heading", { name: /unrolling a correlation/i, level: 1 })).toBeVisible();
  await expect.poll(() => numericText(explainer.locator("[data-correlation]"))).toBeCloseTo(0.5, 2);
  const initialPath = await explainer.locator('[data-path="product"]').getAttribute("d");

  await explainer.locator('[data-preset="concentrated"]').click();
  await expect(explainer.locator('[data-preset="concentrated"]')).toHaveAttribute("aria-pressed", "true");
  await expect(explainer.locator('[data-preset="distributed"]')).toHaveAttribute("aria-pressed", "false");
  await expect.poll(() => numericText(explainer.locator("[data-correlation]"))).toBeCloseTo(0.5, 2);
  await expect(explainer.locator('[data-path="product"]')).not.toHaveAttribute("d", initialPath);
  await explainer.locator('[data-preset="opposed"]').click();
  await expect.poll(() => numericText(explainer.locator("[data-correlation]"))).toBeCloseTo(-0.5, 2);

  await explainer.locator('[data-preset="distributed"]').click();
  const slider = explainer.locator("#edge-time");
  const before = Number(await slider.inputValue());
  const beforeX = await explainer.locator('[data-chart="signals"] [data-cursor]').getAttribute("x1");
  await slider.focus();
  await page.keyboard.press("ArrowRight");
  await expect(slider).toHaveValue(String(before + 1));
  await expect(explainer.locator("[data-sample]")).toHaveText(String(before + 2));
  await expect(explainer.locator('[data-chart="signals"] [data-cursor]')).not.toHaveAttribute("x1", beforeX);

  const chart = explainer.locator('[data-chart="product"]');
  const box = await chart.boundingBox();
  const position = { x: box.width * 0.75, y: box.height / 2 };
  if (testInfo.project.name === "mobile") await chart.tap({ position });
  else await chart.click({ position });
  await expect.poll(async () => Math.abs(Number(await slider.inputValue()) - 0.75 * 239)).toBeLessThanOrEqual(1);
  const sample = Number(await slider.inputValue());
  expect(Math.abs(sample - 0.75 * 239), "Selecting a plot position should scrub its time point").toBeLessThanOrEqual(1);
  await expect(explainer.locator("[data-sample]")).toHaveText(String(sample + 1));
  const distributed = createPresets().find(({ id }) => id === "distributed");
  for (const [field, values] of [
    ["a", distributed.a],
    ["b", distributed.b],
    ["product", distributed.products],
  ]) {
    expect(await numericText(explainer.locator(`[data-readout="${field}"]`))).toBeCloseTo(values[sample], 2);
  }
  const cursorA = Number(await explainer.locator('[data-chart="signals"] [data-cursor]').getAttribute("x1"));
  const cursorB = Number(await explainer.locator('[data-chart="product"] [data-cursor]').getAttribute("x1"));
  expect(cursorA).toBeCloseTo(cursorB, 6);
  await expect(slider).toHaveAttribute("aria-valuetext", new RegExp(String(sample + 1)));
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "Plots and controls should fit the viewport").toBe(true);

  await explainer.locator('[data-preset="concentrated"]').click();
  await slider.evaluate((input) => {
    input.value = "15";
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await expect(explainer.locator('[data-readout="product"]')).toHaveText("0.00");
  await expect(explainer.locator("[data-point-description]")).toContainText("rounds to 0.00");
});

test("the explainer loads its assets only when a visitor opens its page", async ({ page }) => {
  await preparePage(page);
  const assets = [];
  page.on("request", (request) => {
    if (assetPattern.test(request.url())) assets.push(request.url());
  });
  await openPage(page, "/");
  await openPage(page, "/code-data/");
  expect(assets, "Regular pages should not download the explainer's code or stylesheet").toEqual([]);
  const link = page.locator("#resource-edge-centric-demo").getByRole("link", { name: /Try the interactive explainer/ });
  await expect(link).toHaveAttribute("href", route);
  await Promise.all([page.waitForURL(`**${route}`), link.click()]);
  await expect(page.locator("#edge-explainer")).toHaveAttribute("data-ready", "true");
  expect(assets.some((url) => url.includes("/assets/js/edge-time-series.js"))).toBe(true);
  expect(assets.some((url) => url.includes("/assets/css/edge-time-series.css"))).toBe(true);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("the edge time-series page retains its worked example", async ({ page }) => {
    await preparePage(page);
    await openPage(page, route);
    const explainer = page.locator("#edge-explainer");
    await expect(explainer).not.toHaveAttribute("data-ready", "true");
    for (const button of await explainer.locator("[data-preset]").all()) {
      await expect(button).toBeDisabled();
    }
    await expect(explainer.locator("[data-static-note]")).toBeVisible();
    await expect(explainer.locator("#edge-time")).toBeDisabled();
    await expect.poll(() => numericText(explainer.locator("[data-correlation]"))).toBeCloseTo(0.5, 2);
    for (const field of ["a", "b", "product"]) {
      await expect(explainer.locator(`[data-path="${field}"]`)).toHaveAttribute("d", /^M.+/);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  });
});
