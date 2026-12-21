const path = require("path");
const { devices } = require("@playwright/test");

const repoRoot = path.resolve(__dirname, "../..");
const baseURL = process.env.BASE_URL || "http://127.0.0.1:4000";

module.exports = {
  testDir: __dirname,
  outputDir: path.join(repoRoot, "test-results"),
  snapshotPathTemplate: "{testDir}/snapshots/{projectName}/{arg}{ext}",
  // Missing references must fail CI; new references require an explicit update.
  updateSnapshots: "none",
  forbidOnly: Boolean(process.env.CI),
  fullyParallel: true,
  workers: process.env.CI ? 2 : undefined,
  retries: process.env.CI ? 1 : 0,
  timeout: 45000,
  reporter: [["line"], ["html", { outputFolder: path.join(repoRoot, "playwright-report"), open: "never" }]],
  expect: {
    timeout: 10000,
    toHaveScreenshot: { animations: "disabled", maxDiffPixelRatio: 0.01 },
  },
  use: {
    baseURL,
    locale: "en-US",
    timezoneId: "America/New_York",
    colorScheme: "light",
    reducedMotion: "reduce",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  webServer: process.env.NO_WEBSERVER
    ? undefined
    : {
        command: process.env.STATIC_SITE
          ? "node test/visual/serve-site.js"
          : "bundle exec jekyll serve --host 127.0.0.1 --port 4000 --baseurl '' --quiet",
        cwd: repoRoot,
        url: baseURL,
        reuseExistingServer: !process.env.CI,
        timeout: 300000,
      },
  projects: [
    { name: "desktop", use: { browserName: "chromium", viewport: { width: 1366, height: 1000 } } },
    { name: "mobile", use: { ...devices["iPhone 12"] } },
  ],
};
