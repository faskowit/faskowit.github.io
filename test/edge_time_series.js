const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { standardize, pearson, createPresets } = require("../assets/js/edge-time-series.js");

const mean = (values) => values.reduce((sum, value) => sum + value, 0) / values.length;
const near = (actual, expected, message, tolerance = 1e-10) =>
  assert.ok(Math.abs(actual - expected) < tolerance, `${message}: expected ${expected}, received ${actual}`);

// Independent centered-sum reference; it does not use the explainer's z scores.
function referencePearson(a, b) {
  const meanA = mean(a);
  const meanB = mean(b);
  let cross = 0;
  let squaresA = 0;
  let squaresB = 0;
  for (let i = 0; i < a.length; i++) {
    const da = a[i] - meanA;
    const db = b[i] - meanB;
    cross += da * db;
    squaresA += da * da;
    squaresB += db * db;
  }
  return cross / Math.sqrt(squaresA * squaresB);
}

function largestContributionShare(products) {
  const magnitudes = products.map(Math.abs).sort((a, b) => b - a);
  return (
    magnitudes.slice(0, Math.ceil(products.length / 10)).reduce((sum, value) => sum + value, 0) / magnitudes.reduce((sum, value) => sum + value, 0)
  );
}

near(pearson([1, 2, 3, 4], [1, 3, 2, 4]), 0.8, "Known correlation");
near(pearson([1, 2, 3], [3, 2, 1]), -1, "Opposing signals");
near(pearson([-1, 0, 1], [1, -2, 1]), 0, "Uncorrelated signals");
const z = standardize([2, 4, 6, 8]);
near(mean(z), 0, "Standardization centers signals");
near(mean(z.map((value) => value * value)), 1, "Standardization uses population SD");
const rescaled = standardize([11, 17, 23, 29]);
z.forEach((value, index) => near(rescaled[index], value, "Positive scaling and offsets leave z scores unchanged"));

for (const invalid of [[], [1], [2, 2, 2], [1, NaN, 2], [1, Infinity, 2]]) {
  assert.throws(() => standardize(invalid), RangeError, "Undefined standardizations must be rejected");
  assert.throws(() => pearson(invalid, invalid), RangeError, "Undefined correlations must be rejected");
}
assert.throws(() => pearson([1, 2], [1, 2, 3]), RangeError, "Signals must have matching lengths");
assert.throws(() => pearson([1, 2, 3], [4, 4, 4]), RangeError, "Constant comparison signals must be rejected");

const presets = createPresets();
assert.deepEqual(
  presets.map(({ id }) => id),
  ["distributed", "concentrated", "opposed"]
);
assert.deepEqual(createPresets(), presets, "Examples must be reproducible between visits");
for (const preset of presets) {
  for (const values of [preset.a, preset.b, preset.products]) {
    assert.equal(values.length, 240, `${preset.id}: expected 240 samples`);
    assert.ok(values.every(Number.isFinite), `${preset.id}: all samples must be finite`);
  }
  for (const signal of [preset.a, preset.b]) {
    near(mean(signal), 0, `${preset.id}: signal mean`);
    near(mean(signal.map((value) => value * value)), 1, `${preset.id}: signal variance`);
  }
  preset.products.forEach((value, index) => near(value, preset.a[index] * preset.b[index], `${preset.id}: pointwise contribution`));
  const reference = referencePearson(preset.a, preset.b);
  near(preset.correlation, reference, `${preset.id}: displayed correlation`);
  near(mean(preset.products), reference, `${preset.id}: temporal mean recovers Pearson correlation`);
  near(reference, preset.id === "opposed" ? -0.5 : 0.5, `${preset.id}: intended correlation`);
}

const [distributed, concentrated] = presets;
assert.ok(
  largestContributionShare(concentrated.products) > largestContributionShare(distributed.products) + 0.15,
  "The concentrated example must put appreciably more contribution magnitude into its largest 10% of samples"
);
assert.ok(
  presets.some(({ products }) => products.some((value) => Math.abs(value) > 1)),
  "Individual contributions must not be clipped to ±1"
);

const assets = ["assets/js/edge-time-series.js", "assets/css/edge-time-series.css"];
const bytes = assets.reduce((sum, file) => sum + fs.statSync(path.join(__dirname, "..", file)).size, 0);
assert.ok(bytes < 50 * 1024, `Explainer JavaScript and CSS exceed the 50 KiB budget: ${bytes} bytes`);
console.log(`Edge time-series scientific checks passed; JavaScript + CSS: ${bytes.toLocaleString("en-US")} bytes.`);
