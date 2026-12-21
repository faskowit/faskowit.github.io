const { expect } = require("@playwright/test");

const REPO_CARD = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="180" viewBox="0 0 400 180"><rect width="400" height="180" rx="8" fill="#f3f4f6" stroke="#d1d5db"/><text x="20" y="48" font-size="20" font-family="Arial, sans-serif" fill="#111827">GitHub repository</text><text x="20" y="84" font-size="14" font-family="Arial, sans-serif" fill="#374151">Stable fixture for browser checks</text></svg>`;

async function preparePage(page, theme = "light") {
  await page.addInitScript((setting) => {
    if (localStorage.getItem("theme") === null) localStorage.setItem("theme", setting);
  }, theme);

  // Repository statistics are owned by external services and vary between runs.
  await page.route("**/*", async (route) => {
    const hostname = new URL(route.request().url()).hostname;
    if (["github-stats-extended.vercel.app", "github-readme-stats.vercel.app", "github-profile-trophy.vercel.app"].includes(hostname)) {
      await route.fulfill({ status: 200, contentType: "image/svg+xml", body: REPO_CARD });
    } else if (
      ["google-analytics.com", "plausible.io", "badge.dimensions.ai"].some((domain) => hostname === domain || hostname.endsWith(`.${domain}`))
    ) {
      await route.abort();
    } else {
      await route.continue();
    }
  });
}

async function openPage(page, route) {
  const response = await page.goto(route, { waitUntil: "load" });
  expect(response, `No response for ${route}`).not.toBeNull();
  expect(response.status(), `HTTP status for ${route}`).toBe(200);
  await expect(page.getByRole("main")).toBeVisible();
  return response;
}

async function stabilizeVisuals(page) {
  const fonts = await page.evaluate(async () => (await document.fonts.load("300 16px Roboto")).length);
  expect(fonts, "Load the site's Roboto font before capturing its appearance").toBeGreaterThan(0);
  await page.evaluate(async () => {
    await document.fonts.ready;
    // Footer dates are generated at build time, so normalize only those texts.
    document.querySelectorAll("footer").forEach((footer) => {
      const walker = document.createTreeWalker(footer, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        walker.currentNode.textContent = walker.currentNode.textContent
          .replace(/Last updated: [^.]+\./, "Last updated: January 1, 2026.")
          .replace(/© Copyright \d{4}/, "© Copyright 2026");
      }
    });
  });
  await page.addStyleTag({
    content: `*, *::before, *::after { animation: none !important; transition: none !important; caret-color: transparent !important; }`,
  });
  await expect(page.locator("body")).toBeVisible();
}

module.exports = { preparePage, openPage, stabilizeVisuals };
