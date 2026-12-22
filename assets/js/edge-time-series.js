(() => {
  "use strict";

  const SAMPLE_COUNT = 240;
  const WIDTH = 800;
  const HEIGHT = 180;

  const mean = (values) => values.reduce((sum, value) => sum + value, 0) / values.length;

  function standardize(values) {
    if (!Array.isArray(values) || values.length < 2 || values.some((value) => !Number.isFinite(value))) {
      throw new RangeError("A signal needs at least two finite numeric samples.");
    }

    // Rescale first to avoid overflow/underflow while preserving z scores.
    const scale = Math.max(...values.map(Math.abs));
    if (scale === 0) throw new RangeError("A constant signal cannot be standardized.");
    const scaled = values.map((value) => value / scale);
    const average = mean(scaled);
    const centered = scaled.map((value) => value - average);
    // Population SD makes mean(zA * zB) equal Pearson's r exactly, apart from rounding.
    const deviation = Math.sqrt(mean(centered.map((value) => value * value)));
    if (!Number.isFinite(deviation) || deviation === 0) {
      throw new RangeError("A constant signal cannot be standardized.");
    }
    return centered.map((value) => value / deviation);
  }

  function pearson(first, second) {
    if (!Array.isArray(first) || !Array.isArray(second) || first.length !== second.length) {
      throw new RangeError("Signals must contain the same number of samples.");
    }
    const a = standardize(first);
    const b = standardize(second);
    return Math.max(-1, Math.min(1, mean(a.map((value, index) => value * b[index]))));
  }

  function createPresets() {
    const phases = Array.from({ length: SAMPLE_COUNT }, (_, index) => (2 * Math.PI * index) / SAMPLE_COUNT);
    const baseA = phases.map((t) => Math.sin(4 * t) + 0.55 * Math.sin(7 * t + 0.8) + 0.28 * Math.cos(11 * t + 1.5));
    const baseRaw = phases.map((t) => Math.cos(5 * t + 0.5) + 0.5 * Math.sin(9 * t + 0.4) + 0.2 * Math.cos(13 * t + 0.9));
    const build = (id, title, description, envelope, target) => {
      const weights = phases.map((_, index) => envelope(index / SAMPLE_COUNT));
      const a = standardize(baseA.map((value, index) => weights[index] * value));
      const raw = standardize(baseRaw.map((value, index) => weights[index] * value));
      // Remove the component parallel to A, then mix orthogonal unit-variance signals.
      // This fixes the finite-sample correlation without fitting or remote data.
      const projection = mean(a.map((value, index) => value * raw[index]));
      const independent = standardize(raw.map((value, index) => value - projection * a[index]));
      const b = standardize(a.map((value, index) => target * value + Math.sqrt(1 - target * target) * independent[index]));
      const products = a.map((value, index) => value * b[index]);
      return { id, title, description, a, b, products, correlation: pearson(a, b) };
    };

    return [
      build(
        "distributed",
        "Spread out",
        "Positive and negative contributions are spread throughout the series. Their average is +0.50.",
        () => 1,
        0.5
      ),
      build(
        "concentrated",
        "Concentrated",
        "The same overall correlation comes from briefer, larger co-fluctuations. The axes stay fixed so you can compare this example with Spread out.",
        (t) => 0.08 + Math.exp(-0.5 * ((t - 0.3) / 0.075) ** 2) + 0.9 * Math.exp(-0.5 * ((t - 0.72) / 0.06) ** 2),
        0.5
      ),
      build(
        "opposed",
        "Opposing",
        "The signals tend to fall on opposite sides of their means, giving a negative average product. Individual time points can still contribute positively.",
        () => 1,
        -0.5
      ),
    ];
  }

  function mount(root) {
    const slider = root.querySelector("#edge-time");
    const charts = Array.from(root.querySelectorAll("[data-chart]"));
    const paths = Object.fromEntries(["a", "b", "product"].map((key) => [key, root.querySelector(`[data-path="${key}"]`)]));
    const dots = Object.fromEntries(["a", "b", "product"].map((key) => [key, root.querySelector(`[data-dot="${key}"]`)]));
    if (!slider || charts.length !== 2 || Object.values(paths).some((path) => !path) || Object.values(dots).some((dot) => !dot)) return;

    const presets = createPresets();
    const signalLimit = Math.ceil(Math.max(...presets.flatMap((preset) => [...preset.a, ...preset.b]).map(Math.abs)) * 1.05);
    const productLimit = Math.ceil(Math.max(...presets.flatMap((preset) => preset.products).map(Math.abs)) * 1.05);
    const buttons = Array.from(root.querySelectorAll("[data-preset]"));
    const cursors = Array.from(root.querySelectorAll("[data-cursor]"));
    const meanLine = root.querySelector("[data-mean]");
    let preset = presets[0];
    let selected = 119;
    let activePointer = null;
    let pendingIndex = null;
    let pendingFrame = null;

    const write = (selector, value) => {
      root.querySelectorAll(selector).forEach((element) => {
        if (element.textContent !== value) element.textContent = value;
      });
    };
    const signed = (number) => {
      const value = Math.abs(number) < 0.005 ? 0 : number;
      return `${value > 0 ? "+" : ""}${value.toFixed(2)}`;
    };
    const x = (index) => (index / (SAMPLE_COUNT - 1)) * WIDTH;
    const y = (value, limit) => HEIGHT / 2 - (value / limit) * (HEIGHT / 2);
    const pathFor = (values, limit) =>
      values.map((value, index) => `${index ? "L" : "M"}${x(index).toFixed(2)},${y(value, limit).toFixed(2)}`).join(" ");
    const updatePath = (path, values, limit) => {
      const next = pathFor(values, limit);
      if (path.getAttribute("d") !== next) path.setAttribute("d", next);
    };

    const selectTime = (index) => {
      selected = Math.max(0, Math.min(SAMPLE_COUNT - 1, Math.round(index)));
      const a = preset.a[selected];
      const b = preset.b[selected];
      const product = preset.products[selected];
      const position = x(selected).toFixed(2);
      slider.value = String(selected);
      slider.setAttribute(
        "aria-valuetext",
        `Time point ${selected + 1} of ${SAMPLE_COUNT}; signal A ${signed(a)}; signal B ${signed(b)}; contribution ${signed(product)}`
      );
      write("[data-sample]", String(selected + 1));
      write('[data-readout="a"]', signed(a));
      write('[data-readout="b"]', signed(b));
      write('[data-readout="product"]', signed(product));
      cursors.forEach((cursor) => {
        cursor.setAttribute("x1", position);
        cursor.setAttribute("x2", position);
      });
      [
        ["a", a, signalLimit],
        ["b", b, signalLimit],
        ["product", product, productLimit],
      ].forEach(([key, value, limit]) => {
        dots[key].setAttribute("cx", position);
        dots[key].setAttribute("cy", y(value, limit).toFixed(2));
      });
      let description;
      if (Math.abs(product) < 0.005) {
        description = "This contribution is very small and rounds to 0.00.";
      } else if (product > 0) {
        description = `Both signals are ${a > 0 ? "above" : "below"} their own means here, giving a positive contribution.`;
      } else {
        description = "The signals are on opposite sides of their own means here, giving a negative contribution.";
      }
      if (Math.abs(product) >= 0.005 && product * preset.correlation < 0) {
        description += ` The full-series average is still ${preset.correlation > 0 ? "positive" : "negative"}.`;
      }
      write("[data-point-description]", description);
    };

    const cancelPendingPointer = () => {
      if (pendingFrame !== null) cancelAnimationFrame(pendingFrame);
      pendingFrame = null;
      pendingIndex = null;
    };

    const renderPreset = (next) => {
      cancelPendingPointer();
      preset = next;
      updatePath(paths.a, preset.a, signalLimit);
      updatePath(paths.b, preset.b, signalLimit);
      updatePath(paths.product, preset.products, productLimit);
      if (meanLine) {
        const position = y(preset.correlation, productLimit).toFixed(2);
        meanLine.setAttribute("y1", position);
        meanLine.setAttribute("y2", position);
      }
      root.dataset.preset = preset.id;
      write("[data-preset-description]", preset.description);
      write("[data-correlation]", signed(preset.correlation));
      buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.preset === preset.id)));
      selectTime(selected);
    };

    write('[data-limit="signals-high"]', `+${signalLimit}`);
    write('[data-limit="signals-low"]', `-${signalLimit}`);
    write('[data-limit="product-high"]', `+${productLimit}`);
    write('[data-limit="product-low"]', `-${productLimit}`);
    write("[data-time-end]", String(SAMPLE_COUNT));
    slider.min = "0";
    slider.max = String(SAMPLE_COUNT - 1);
    slider.step = "1";
    slider.addEventListener("input", () => {
      cancelPendingPointer();
      selectTime(Number(slider.value));
    });
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const next = presets.find((candidate) => candidate.id === button.dataset.preset);
        if (next) renderPreset(next);
      });
    });

    charts.forEach((chart) => {
      const pick = (event) => {
        const bounds = chart.getBoundingClientRect();
        if (!bounds.width) return;
        pendingIndex = ((event.clientX - bounds.left) / bounds.width) * (SAMPLE_COUNT - 1);
        if (pendingFrame === null) {
          pendingFrame = requestAnimationFrame(() => {
            const index = pendingIndex;
            pendingFrame = null;
            pendingIndex = null;
            if (index !== null) selectTime(index);
          });
        }
      };
      chart.addEventListener("pointerdown", (event) => {
        if (!event.isPrimary || event.button !== 0) return;
        activePointer = event.pointerId;
        chart.setPointerCapture(event.pointerId);
        pick(event);
      });
      chart.addEventListener("pointermove", (event) => {
        if (event.pointerType === "mouse" || event.pointerId === activePointer) pick(event);
      });
      ["pointerup", "pointercancel", "lostpointercapture"].forEach((type) => {
        chart.addEventListener(type, () => {
          activePointer = null;
        });
      });
    });

    renderPreset(preset);
    buttons.forEach((button) => {
      button.disabled = false;
    });
    slider.disabled = false;
    root.querySelectorAll("[data-interactive-controls]").forEach((controls) => {
      controls.hidden = false;
    });
    root.querySelectorAll("[data-static-note]").forEach((note) => {
      note.hidden = true;
    });
    root.dataset.ready = "true";
  }

  if (typeof module !== "undefined" && module.exports) module.exports = { standardize, pearson, createPresets };
  if (typeof document !== "undefined") {
    const root = document.getElementById("edge-explainer");
    if (root) mount(root);
  }
})();
