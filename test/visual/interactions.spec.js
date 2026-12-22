const { test: base, expect } = require("@playwright/test");
const { preparePage, stabilizeVisuals, openPage } = require("./helpers");

const test = base.extend({
  runtimeErrors: [
    async ({ page }, use) => {
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await use(errors);
      expect(errors, "Pages should not emit uncaught JavaScript errors").toEqual([]);
    },
    { auto: true },
  ],
});

const corePages = [
  { path: "/", heading: /Josh(?:ua)? Faskowitz/, content: "Section on Functional Imaging Methods" },
  { path: "/notes/", heading: "notes", content: "brain networks as objects to think with" },
  { path: "/publications/", heading: "publications", content: "Mapping high-amplitude fMRI edge time series events across space and time" },
  { path: "/projects/", heading: "projects", content: "the timing of functional connectivity" },
  { path: "/projects/dynamic-functional-connectivity/", heading: "the timing of functional connectivity", content: "edge time series" },
  { path: "/projects/overlapping-brain-systems/", heading: "overlapping brain systems", content: "edge functional connectivity" },
  { path: "/projects/mesoscale-architecture/", heading: "mesoscale architecture", content: "weighted stochastic block models" },
  { path: "/projects/comparative-connectomics/", heading: "comparative connectomics", content: "201 animals from 103 species" },
  { path: "/projects/naturalistic-cognition/", heading: "brain networks during naturalistic experience", content: "movie" },
  { path: "/code-data/", heading: "code & data", content: "Edge-centric demo" },
  { path: "/cv/", heading: "CV", content: "Download the current CV (PDF)" },
  { path: "/coauthors/", heading: "coauthors", content: "my bibliography" },
];

for (const { path, heading, content } of corePages) {
  test(`real site page loads: ${path}`, async ({ page }) => {
    await preparePage(page);
    await openPage(page, path);
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { name: heading, level: 1, exact: typeof heading === "string" })).toBeVisible();
    await expect(main).toContainText(content);
  });
}

test("notes links open the site's published articles", async ({ page }) => {
  await preparePage(page);
  await openPage(page, "/notes/");
  const posts = [
    { title: "hire me!", path: "/notes/2026/hire-me/", content: "My research in a nutshell" },
    {
      title: "brain networks as objects to think with",
      path: "/notes/2026/brain-networks-as-objects-to-think-with/",
      content: "The model is not the system",
    },
  ];
  for (const post of posts) {
    const link = page.getByRole("main").getByRole("link", { name: post.title, exact: true });
    await expect(link).toHaveAttribute("href", post.path);
    const [response] = await Promise.all([page.waitForNavigation({ waitUntil: "load" }), link.click()]);
    expect(response.status(), `${post.path} should return HTTP 200`).toBe(200);
    await expect(page).toHaveURL(new RegExp(`${post.path}$`));
    await expect(page.getByRole("main").getByRole("heading", { level: 1, name: post.title, exact: true })).toBeVisible();
    await expect(page.getByRole("main")).toContainText(post.content);
    await openPage(page, "/notes/");
  }
});

test("code and data resources preserve old links and support section navigation", async ({ page }) => {
  await preparePage(page);
  await page.goto("/repositories/", { waitUntil: "load" });
  await expect(page).toHaveURL(/\/code-data\/$/);
  await expect(page.getByRole("main").getByRole("heading", { name: "code & data", level: 1, exact: true })).toBeVisible();

  const catalog = page.locator(".resource-catalog");
  const demo = catalog.locator("#resource-edge-centric-demo");
  await expect(demo.locator(".resource-start")).toHaveAttribute(
    "href",
    /^https:\/\/github\.com\/brain-networks\/edge-centric_demo\/blob\/[^/]+\/example_code\.m$/
  );
  const events = catalog.locator("#resource-edgeevents");
  await expect(events.locator(".resource-start")).toHaveAttribute("href", /^https:\/\/github\.com\/nimh-sfim\/edgeevents(?:\/|$)/);
  await expect(catalog.locator("#resource-multi-atlas-tt")).toContainText(/dormant|legacy/i);

  const dataLink = catalog.locator('a[href="#data"]');
  await expect(dataLink).toHaveCount(1);
  await dataLink.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/code-data\/#data$/);
  await expect(catalog.locator("#data")).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "Resource cards and links should fit the viewport").toBe(
    true
  );
});

test("publication search filters entries, handles no matches, and clears", async ({ page }) => {
  await preparePage(page);
  await openPage(page, "/publications/");
  const search = page.getByPlaceholder("Type to filter", { exact: true });
  const allEntries = page.locator("ol.bibliography > li");
  const visibleEntries = page.locator("ol.bibliography > li:visible");
  const initialCount = await allEntries.count();
  expect(initialCount).toBeGreaterThan(1);
  await expect(visibleEntries).toHaveCount(initialCount);

  await search.fill("Mapping high-amplitude fMRI edge time series events across space and time");
  await expect(visibleEntries).toHaveCount(1);
  await expect(visibleEntries).toContainText("Mapping high-amplitude fMRI edge time series events across space and time");
  await search.fill("no-such-publication-visual-test");
  await expect(visibleEntries).toHaveCount(0);
  await search.clear();
  await expect(visibleEntries).toHaveCount(initialCount);
});

test("selected publication figures load with credits and open in the image viewer", async ({ page }) => {
  await preparePage(page);
  await openPage(page, "/publications/");
  const figures = page.locator(".publications img.preview");
  await expect(figures).toHaveCount(40);
  await expect(page.locator(".publication-preview-credit")).toHaveCount(40);
  await expect(figures.first()).toHaveAttribute("loading", "lazy");
  await figures.evaluateAll((images) => images.forEach((image) => (image.loading = "eager")));
  await expect
    .poll(() => figures.evaluateAll((images) => images.every((image) => image.complete && image.naturalWidth > 0 && image.alt.length > 30)))
    .toBe(true);
  expect(
    await figures.evaluateAll((images) =>
      images.every((image) => image.getBoundingClientRect().width <= image.closest(".abbr").getBoundingClientRect().width + 1)
    ),
    "Preview figures should fit their thumbnail columns"
  ).toBe(true);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
    "Publication figures should not cause horizontal scrolling"
  ).toBe(true);

  const entries = page.locator("ol.bibliography > li");
  const selected = entries.filter({ has: page.locator('[id="faskowitz2026mapping"]') });
  await expect(selected.locator("img.preview")).toHaveCount(1);
  await expect(selected.locator(".publication-preview-credit")).toContainText("CC BY 4.0");
  const unselected = entries.filter({ has: page.locator('[id="zhan2015heritability"]') });
  await expect(unselected).toHaveCount(1);
  await expect(unselected.locator("img.preview")).toHaveCount(0);

  const selectedFigure = selected.locator("img.preview");
  await Promise.all([
    selectedFigure.evaluate((image) => new Promise((resolve) => image.addEventListener("medium-zoom:opened", () => resolve(), { once: true }))),
    selectedFigure.click(),
  ]);
  await expect(page.locator("img.medium-zoom-image--opened")).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(page.locator("img.medium-zoom-image--opened")).toHaveCount(0);
});

test("mobile navigation opens, closes, and links to real pages", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile navigation behavior");
  await preparePage(page);
  await openPage(page, "/");
  const toggle = page.getByRole("button", { name: "Toggle navigation", exact: true });
  const menu = page.locator("#navbarNav");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeHidden();
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(menu).toBeVisible();

  for (const [name, path] of [
    ["about", "/"],
    ["notes", /^\/notes\/(?:index\.html)?$/],
    ["publications", "/publications/"],
    ["coauthors", "/coauthors/"],
    ["projects", "/projects/"],
    ["code & data", "/code-data/"],
    ["CV", "/cv/"],
  ]) {
    const link = menu.getByRole("link", { name: new RegExp(`^${name}(?:\\s*\\(current\\))?$`, "i") });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", path);
  }
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeHidden();
  await toggle.click();
  await menu.getByRole("link", { name: "publications", exact: true }).click();
  await expect(page).toHaveURL(/\/publications\/$/);
  await expect(page.getByRole("main").getByRole("heading", { name: "publications", level: 1 })).toBeVisible();
});

test("theme choice persists across navigation and reload", async ({ page }, testInfo) => {
  await preparePage(page, "light");
  await openPage(page, "/");
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-theme", "light");
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Toggle navigation", exact: true }).click();
  }
  await page.getByRole("button", { name: "Change color theme", exact: true }).click();
  await expect(html).toHaveAttribute("data-theme-setting", "dark");
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect.poll(() => page.evaluate(() => localStorage.getItem("theme"))).toBe("dark");
  await openPage(page, "/projects/");
  await expect(html).toHaveAttribute("data-theme-setting", "dark");
  await expect(html).toHaveAttribute("data-theme", "dark");
  await page.reload({ waitUntil: "load" });
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect.poll(() => page.evaluate(() => localStorage.getItem("theme"))).toBe("dark");
});

test("CV download serves a PDF and the embedded viewer uses the same file", async ({ page }) => {
  await preparePage(page);
  await openPage(page, "/cv/");
  const pdfPath = "/assets/pdf/Joshua_Faskowitz_CV.pdf";
  await expect(page.getByRole("link", { name: "Download the current CV (PDF)", exact: true })).toHaveAttribute("href", pdfPath);
  await expect(page.locator('iframe[title="Joshua Faskowitz curriculum vitae"]')).toHaveAttribute("src", pdfPath);
  const response = await page.request.get(pdfPath);
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toMatch(/application\/pdf/i);
  const bytes = await response.body();
  expect(bytes.subarray(0, 5).toString()).toBe("%PDF-");
});

test("coauthor selection reveals shared papers and toggles off", async ({ page }) => {
  await preparePage(page);
  await openPage(page, "/coauthors/");
  await stabilizeVisuals(page);
  const network = page.getByRole("img", { name: "Interactive co-authorship network", exact: true });
  const nodes = network.locator("circle");
  await expect.poll(() => nodes.count()).toBeGreaterThan(1);
  const permanentLabels = network.locator(".coauthor-labels text");
  const permanentLabelCount = await permanentLabels.count();
  const candidate = await network.locator("svg").evaluate((svg) => {
    const labeledIds = new Set(Array.from(svg.querySelectorAll(".coauthor-labels text"), (label) => label.__data__.id));
    const circles = Array.from(svg.querySelectorAll("circle"));
    const links = Array.from(svg.querySelectorAll("line"), (line) => line.__data__);
    const index = circles.findIndex((circle) => {
      const id = circle.__data__.id;
      return links.some((link) => {
        const neighbor = link.source.id === id ? link.target.id : link.target.id === id ? link.source.id : null;
        return neighbor && !labeledIds.has(neighbor);
      });
    });
    return { index, name: circles[index]?.__data__.name };
  });
  expect(candidate.index).toBeGreaterThanOrEqual(0);
  const node = nodes.nth(candidate.index);
  const details = page.locator("#network-details");
  await node.click({ force: true });
  await expect(details.locator("strong")).toContainText(candidate.name);
  await expect.poll(() => details.getByRole("listitem").count()).toBeGreaterThan(0);
  await expect.poll(() => network.locator(".coauthor-neighbor-labels text").count()).toBeGreaterThan(0);
  await expect(network.locator('line[stroke-opacity="0.75"]').first()).toBeAttached();
  await node.click({ force: true });
  await expect(details).toHaveText("Select an author to see shared papers.");
  await expect(network.locator('circle:not([opacity="1"])')).toHaveCount(0);
  await expect(network.locator('line:not([stroke-opacity="0.18"])')).toHaveCount(0);
  await expect(network.locator(".coauthor-selected-label text")).toHaveText("");
  await expect(network.locator(".coauthor-neighbor-labels text")).toHaveCount(0);
  await expect(permanentLabels).toHaveCount(permanentLabelCount);
});

test("coauthor threshold filters collaborations and reset restores the network", async ({ page }) => {
  await preparePage(page);
  await openPage(page, "/coauthors/");
  const network = page.getByRole("img", { name: "Interactive co-authorship network", exact: true });
  const slider = page.getByRole("slider", { name: /Show collaborations with at least/ });
  const nodes = network.locator("circle");
  const links = network.locator("line");
  await expect.poll(() => nodes.count()).toBeGreaterThan(1);
  const initialNodeCount = await nodes.count();
  const initialLinkCount = await links.count();
  const max = await slider.getAttribute("max");
  const expectedLinks = await page.locator("#coauthorship-data").evaluate((script, threshold) => {
    return JSON.parse(script.textContent).links.filter((link) => link.weight >= Number(threshold)).length;
  }, max);
  await slider.focus();
  await slider.press("End");
  await expect(slider).toHaveValue(max);
  await expect(page.locator("#minimum-output")).toHaveText(max);
  await expect(links).toHaveCount(expectedLinks);
  expect(expectedLinks).toBeLessThan(initialLinkCount);
  await expect(page.locator("#network-summary")).toContainText(`${expectedLinks} collaborations`);
  await page.getByRole("button", { name: "Reset view", exact: true }).click();
  await expect(slider).toHaveValue("2");
  await expect(page.locator("#minimum-output")).toHaveText("2");
  await expect(nodes).toHaveCount(initialNodeCount);
  await expect(links).toHaveCount(initialLinkCount);
  await expect(page.locator("#network-details")).toHaveText("Select an author to see shared papers.");
});
