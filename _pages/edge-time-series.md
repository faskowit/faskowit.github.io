---
layout: page
permalink: /explore/edge-time-series/
title: unrolling a correlation
description: Explore the moments behind a functional connection.
nav: false
---

<link rel="stylesheet" href="{{ '/assets/css/edge-time-series.css' | relative_url }}">

A correlation summarizes how two signals vary together. But what happens along the way? Edge time series let us look at the contribution from each moment. These illustrative examples show how the same correlation can emerge from different temporal patterns.

<section id="edge-explainer" class="edge-explainer" data-ready="false" aria-label="Explore two signals and their edge time series">
  <div class="edge-example-heading">
    <fieldset class="edge-presets" data-interactive-controls>
      <legend>Choose an example</legend>
      <div class="edge-preset-buttons">
        <button type="button" data-preset="distributed" aria-pressed="true" disabled>Spread out</button>
        <button type="button" data-preset="concentrated" aria-pressed="false" disabled>Concentrated</button>
        <button type="button" data-preset="opposed" aria-pressed="false" disabled>Opposing</button>
      </div>
    </fieldset>
    <div class="edge-correlation-summary">
      <span>Whole-series correlation</span>
      <output data-correlation aria-live="off">+0.50</output>
    </div>
  </div>

  <p class="edge-example-description" data-preset-description aria-live="polite">Positive and negative contributions are spread throughout the series. Their average is +0.50.</p>
  <div data-static-note><noscript><p class="edge-static-note">This worked example shows time point 120 of 240. Enable JavaScript to switch examples and move the cursor.</p></noscript></div>

  <figure class="edge-figure">
    <figcaption class="edge-figure-heading">
      <h2>Two regional signals</h2>
      <div class="edge-signal-legend"><span class="edge-key-a">Signal A</span><span class="edge-key-b">Signal B</span></div>
    </figcaption>
    <p class="edge-axis-description">Standardized values relative to each signal's mean</p>
    <div class="edge-chart-row">
      <div class="edge-y-axis" aria-hidden="true"><span data-limit="signals-high">+4</span><span>0</span><span data-limit="signals-low">-4</span></div>
      <svg data-chart="signals" viewBox="0 0 800 180" width="800" height="180" preserveAspectRatio="none" role="img" aria-labelledby="edge-signals-title edge-signals-description">
        <title id="edge-signals-title">Two standardized illustrative signals</title>
        <desc id="edge-signals-description">Signal A is solid and Signal B is dashed. The vertical cursor selects the same time point in both signals and the plot below. Selected values are also given as text.</desc>
        <g class="edge-chart-guides"><line x1="0" y1="0" x2="800" y2="0"/><line x1="0" y1="90" x2="800" y2="90"/><line x1="0" y1="180" x2="800" y2="180"/></g>
        <path data-path="a" class="edge-line-a" d="M0.00,78.78 L3.35,76.41 L6.69,74.35 L10.04,72.50 L13.39,70.79 L16.74,69.15 L20.08,67.54 L23.43,65.96 L26.78,64.42 L30.13,63.00 L33.47,61.77 L36.82,60.84 L40.17,60.31 L43.51,60.28 L46.86,60.84 L50.21,62.04 L53.56,63.90 L56.90,66.39 L60.25,69.44 L63.60,72.94 L66.95,76.74 L70.29,80.67 L73.64,84.52 L76.99,88.12 L80.33,91.26 L83.68,93.82 L87.03,95.66 L90.38,96.73 L93.72,97.01 L97.07,96.57 L100.42,95.51 L103.77,93.98 L107.11,92.19 L110.46,90.34 L113.81,88.68 L117.15,87.41 L120.50,86.75 L123.85,86.83 L127.20,87.77 L130.54,89.60 L133.89,92.30 L137.24,95.79 L140.59,99.92 L143.93,104.49 L147.28,109.26 L150.63,113.98 L153.97,118.39 L157.32,122.24 L160.67,125.32 L164.02,127.46 L167.36,128.53 L170.71,128.47 L174.06,127.29 L177.41,125.05 L180.75,121.86 L184.10,117.88 L187.45,113.29 L190.79,108.29 L194.14,103.09 L197.49,97.88 L200.84,92.81 L204.18,88.02 L207.53,83.59 L210.88,79.58 L214.23,75.98 L217.57,72.78 L220.92,69.93 L224.27,67.36 L227.62,65.00 L230.96,62.80 L234.31,60.71 L237.66,58.73 L241.00,56.86 L244.35,55.17 L247.70,53.73 L251.05,52.64 L254.39,52.02 L257.74,52.01 L261.09,52.71 L264.44,54.23 L267.78,56.62 L271.13,59.91 L274.48,64.07 L277.82,69.01 L281.17,74.60 L284.52,80.67 L287.87,86.99 L291.21,93.31 L294.56,99.40 L297.91,104.99 L301.26,109.86 L304.60,113.82 L307.95,116.74 L311.30,118.53 L314.64,119.19 L317.99,118.76 L321.34,117.36 L324.69,115.17 L328.03,112.39 L331.38,109.28 L334.73,106.07 L338.08,103.01 L341.42,100.33 L344.77,98.20 L348.12,96.74 L351.46,96.04 L354.81,96.10 L358.16,96.87 L361.51,98.23 L364.85,100.04 L368.20,102.10 L371.55,104.22 L374.90,106.18 L378.24,107.80 L381.59,108.91 L384.94,109.38 L388.28,109.14 L391.63,108.15 L394.98,106.45 L398.33,104.11 L401.67,101.22 L405.02,97.93 L408.37,94.39 L411.72,90.76 L415.06,87.18 L418.41,83.77 L421.76,80.63 L425.10,77.81 L428.45,75.33 L431.80,73.19 L435.15,71.33 L438.49,69.69 L441.84,68.19 L445.19,66.75 L448.54,65.30 L451.88,63.80 L455.23,62.24 L458.58,60.64 L461.92,59.05 L465.27,57.58 L468.62,56.36 L471.97,55.52 L475.31,55.23 L478.66,55.65 L482.01,56.90 L485.36,59.11 L488.70,62.32 L492.05,66.54 L495.40,71.73 L498.74,77.77 L502.09,84.49 L505.44,91.68 L508.79,99.07 L512.13,106.39 L515.48,113.35 L518.83,119.66 L522.18,125.09 L525.52,129.41 L528.87,132.48 L532.22,134.21 L535.56,134.60 L538.91,133.68 L542.26,131.58 L545.61,128.48 L548.95,124.60 L552.30,120.18 L555.65,115.47 L559.00,110.73 L562.34,106.18 L565.69,102.01 L569.04,98.37 L572.38,95.34 L575.73,92.95 L579.08,91.19 L582.43,89.97 L585.77,89.20 L589.12,88.74 L592.47,88.44 L595.82,88.17 L599.16,87.78 L602.51,87.19 L605.86,86.32 L609.21,85.15 L612.55,83.69 L615.90,81.99 L619.25,80.14 L622.59,78.24 L625.94,76.41 L629.29,74.76 L632.64,73.39 L635.98,72.39 L639.33,71.80 L642.68,71.63 L646.03,71.86 L649.37,72.41 L652.72,73.21 L656.07,74.12 L659.41,75.02 L662.76,75.78 L666.11,76.29 L669.46,76.48 L672.80,76.27 L676.15,75.68 L679.50,74.75 L682.85,73.56 L686.19,72.25 L689.54,70.99 L692.89,69.95 L696.23,69.34 L699.58,69.35 L702.93,70.14 L706.28,71.84 L709.62,74.52 L712.97,78.20 L716.32,82.84 L719.67,88.32 L723.01,94.47 L726.36,101.07 L729.71,107.85 L733.05,114.54 L736.40,120.83 L739.75,126.46 L743.10,131.18 L746.44,134.78 L749.79,137.11 L753.14,138.11 L756.49,137.76 L759.83,136.10 L763.18,133.27 L766.53,129.44 L769.87,124.80 L773.22,119.59 L776.57,114.06 L779.92,108.44 L783.26,102.93 L786.61,97.70 L789.96,92.89 L793.31,88.58 L796.65,84.81 L800.00,81.55"/>
        <path data-path="b" class="edge-line-b" d="M0.00,55.36 L3.35,54.84 L6.69,55.38 L10.04,56.85 L13.39,59.05 L16.74,61.80 L20.08,64.92 L23.43,68.28 L26.78,71.77 L30.13,75.34 L33.47,78.98 L36.82,82.69 L40.17,86.52 L43.51,90.50 L46.86,94.63 L50.21,98.89 L53.56,103.22 L56.90,107.48 L60.25,111.53 L63.60,115.14 L66.95,118.09 L70.29,120.15 L73.64,121.12 L76.99,120.84 L80.33,119.22 L83.68,116.26 L87.03,112.07 L90.38,106.82 L93.72,100.79 L97.07,94.32 L100.42,87.79 L103.77,81.60 L107.11,76.11 L110.46,71.66 L113.81,68.49 L117.15,66.73 L120.50,66.43 L123.85,67.52 L127.20,69.82 L130.54,73.06 L133.89,76.94 L137.24,81.10 L140.59,85.19 L143.93,88.90 L147.28,91.98 L150.63,94.24 L153.97,95.60 L157.32,96.07 L160.67,95.74 L164.02,94.77 L167.36,93.38 L170.71,91.80 L174.06,90.28 L177.41,89.05 L180.75,88.27 L184.10,88.08 L187.45,88.52 L190.79,89.59 L194.14,91.23 L197.49,93.30 L200.84,95.67 L204.18,98.15 L207.53,100.58 L210.88,102.81 L214.23,104.71 L217.57,106.16 L220.92,107.13 L224.27,107.56 L227.62,107.46 L230.96,106.83 L234.31,105.72 L237.66,104.15 L241.00,102.14 L244.35,99.71 L247.70,96.90 L251.05,93.72 L254.39,90.20 L257.74,86.38 L261.09,82.33 L264.44,78.15 L267.78,73.96 L271.13,69.92 L274.48,66.21 L277.82,63.02 L281.17,60.55 L284.52,58.97 L287.87,58.43 L291.21,59.00 L294.56,60.72 L297.91,63.52 L301.26,67.27 L304.60,71.77 L307.95,76.76 L311.30,81.93 L314.64,86.97 L317.99,91.57 L321.34,95.46 L324.69,98.44 L328.03,100.37 L331.38,101.24 L334.73,101.10 L338.08,100.12 L341.42,98.53 L344.77,96.63 L348.12,94.74 L351.46,93.17 L354.81,92.22 L358.16,92.10 L361.51,92.95 L364.85,94.83 L368.20,97.66 L371.55,101.30 L374.90,105.51 L378.24,110.01 L381.59,114.45 L384.94,118.52 L388.28,121.91 L391.63,124.35 L394.98,125.68 L398.33,125.78 L401.67,124.64 L405.02,122.33 L408.37,118.99 L411.72,114.78 L415.06,109.94 L418.41,104.66 L421.76,99.16 L425.10,93.60 L428.45,88.10 L431.80,82.75 L435.15,77.57 L438.49,72.57 L441.84,67.72 L445.19,63.02 L448.54,58.44 L451.88,54.03 L455.23,49.86 L458.58,46.03 L461.92,42.72 L465.27,40.12 L468.62,38.46 L471.97,37.94 L475.31,38.76 L478.66,41.05 L482.01,44.87 L485.36,50.20 L488.70,56.92 L492.05,64.82 L495.40,73.58 L498.74,82.85 L502.09,92.21 L505.44,101.23 L508.79,109.52 L512.13,116.70 L515.48,122.53 L518.83,126.81 L522.18,129.48 L525.52,130.60 L528.87,130.30 L532.22,128.84 L535.56,126.51 L538.91,123.64 L542.26,120.56 L545.61,117.59 L548.95,114.95 L552.30,112.84 L555.65,111.33 L559.00,110.41 L562.34,110.01 L565.69,109.96 L569.04,110.07 L572.38,110.11 L575.73,109.84 L579.08,109.07 L582.43,107.64 L585.77,105.46 L589.12,102.49 L592.47,98.77 L595.82,94.40 L599.16,89.53 L602.51,84.33 L605.86,79.02 L609.21,73.79 L612.55,68.82 L615.90,64.28 L619.25,60.30 L622.59,56.96 L625.94,54.32 L629.29,52.42 L632.64,51.26 L635.98,50.83 L639.33,51.12 L642.68,52.11 L646.03,53.80 L649.37,56.17 L652.72,59.20 L656.07,62.87 L659.41,67.13 L662.76,71.91 L666.11,77.11 L669.46,82.59 L672.80,88.17 L676.15,93.67 L679.50,98.86 L682.85,103.54 L686.19,107.49 L689.54,110.56 L692.89,112.63 L696.23,113.65 L699.58,113.65 L702.93,112.73 L706.28,111.06 L709.62,108.87 L712.97,106.44 L716.32,104.04 L719.67,101.97 L723.01,100.45 L726.36,99.68 L729.71,99.75 L733.05,100.67 L736.40,102.35 L739.75,104.62 L743.10,107.22 L746.44,109.86 L749.79,112.19 L753.14,113.90 L756.49,114.71 L759.83,114.39 L763.18,112.80 L766.53,109.91 L769.87,105.79 L773.22,100.61 L776.57,94.61 L779.92,88.11 L783.26,81.46 L786.61,75.02 L789.96,69.11 L793.31,64.01 L796.65,59.95 L800.00,57.05"/>
        <line data-cursor x1="398.33" x2="398.33" y1="0" y2="180"/>
        <circle data-dot="a" class="edge-dot-a" cx="398.33" cy="104.11" r="4"/>
        <circle data-dot="b" class="edge-dot-b" cx="398.33" cy="125.78" r="4"/>
      </svg>
    </div>
  </figure>

  <figure class="edge-figure">
    <figcaption class="edge-figure-heading"><h2>Contribution to correlation</h2></figcaption>
    <p class="edge-axis-description">Multiply the two standardized values at each time point: <code>zA × zB</code></p>
    <div class="edge-chart-row">
      <div class="edge-y-axis" aria-hidden="true"><span data-limit="product-high">+8</span><span>0</span><span data-limit="product-low">-8</span></div>
      <svg data-chart="product" viewBox="0 0 800 180" width="800" height="180" preserveAspectRatio="none" role="img" aria-labelledby="edge-product-title edge-product-description">
        <title id="edge-product-title">Edge co-fluctuation time series</title>
        <desc id="edge-product-description">Products above zero contribute positively to the full-series correlation; those below zero contribute negatively. The horizontal dashed line marks their mean. Selected values are also given as text.</desc>
        <defs><linearGradient id="edge-product-gradient" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="180"><stop class="edge-product-positive" offset="50%"/><stop class="edge-product-negative" offset="50%"/></linearGradient></defs>
        <g class="edge-chart-guides"><line x1="0" y1="0" x2="800" y2="0"/><line x1="0" y1="90" x2="800" y2="90"/><line x1="0" y1="180" x2="800" y2="180"/></g>
        <path data-path="product" class="edge-line-product" stroke="url(#edge-product-gradient)" d="M0.00,81.36 L3.35,79.38 L6.69,77.96 L10.04,77.11 L13.39,76.79 L16.74,76.93 L20.08,77.48 L23.43,78.39 L26.78,79.64 L30.13,81.20 L33.47,83.09 L36.82,85.26 L40.17,87.71 L43.51,90.33 L46.86,93.00 L50.21,95.52 L53.56,97.67 L56.90,99.17 L60.25,99.84 L63.60,99.53 L66.95,98.27 L70.29,96.25 L73.64,93.79 L76.99,91.29 L80.33,89.18 L83.68,87.77 L87.03,87.23 L90.38,87.49 L93.72,88.32 L97.07,89.37 L100.42,90.27 L103.77,90.74 L107.11,90.67 L110.46,90.14 L113.81,89.37 L117.15,88.66 L120.50,88.30 L123.85,88.42 L127.20,89.00 L130.54,89.85 L133.89,90.67 L137.24,91.15 L140.59,91.06 L143.93,90.35 L147.28,89.15 L150.63,87.74 L153.97,86.47 L157.32,85.65 L160.67,85.49 L164.02,86.03 L167.36,87.11 L170.71,88.46 L174.06,89.77 L177.41,90.74 L180.75,91.22 L184.10,91.19 L187.45,90.77 L190.79,90.16 L194.14,89.64 L197.49,89.42 L200.84,89.65 L204.18,90.36 L207.53,91.51 L210.88,92.97 L214.23,94.58 L217.57,96.18 L220.92,97.64 L224.27,98.83 L227.62,99.70 L230.96,100.18 L234.31,100.23 L237.66,99.83 L241.00,98.94 L244.35,97.52 L247.70,95.56 L251.05,93.09 L254.39,90.17 L257.74,86.95 L261.09,83.65 L264.44,80.58 L267.78,78.10 L271.13,76.57 L274.48,76.29 L277.82,77.42 L281.17,79.92 L284.52,83.57 L287.87,87.89 L291.21,92.28 L294.56,96.12 L297.91,98.82 L301.26,100.03 L304.60,99.65 L307.95,97.87 L311.30,95.12 L314.64,91.96 L317.99,89.00 L321.34,86.68 L324.69,85.28 L328.03,84.84 L331.38,85.19 L334.73,86.04 L338.08,87.07 L341.42,88.04 L344.77,88.79 L348.12,89.29 L351.46,89.57 L354.81,89.70 L358.16,89.68 L361.51,89.46 L364.85,88.92 L368.20,87.94 L371.55,86.43 L374.90,84.42 L378.24,82.09 L381.59,79.73 L384.94,77.72 L388.28,76.43 L391.63,76.14 L394.98,76.95 L398.33,78.78 L401.67,81.36 L405.02,84.30 L408.37,87.17 L411.72,89.58 L415.06,91.25 L418.41,92.03 L421.76,91.91 L425.10,90.98 L428.45,89.38 L431.80,87.29 L435.15,84.84 L438.49,82.13 L441.84,79.20 L445.19,76.06 L448.54,72.68 L451.88,69.06 L455.23,65.24 L458.58,61.31 L461.92,57.49 L465.27,54.07 L468.62,51.47 L471.97,50.11 L475.31,50.41 L478.66,52.63 L482.01,56.80 L485.36,62.67 L488.70,69.65 L492.05,76.87 L495.40,83.33 L498.74,88.06 L502.09,90.27 L505.44,89.58 L508.79,86.07 L512.13,80.27 L515.48,73.12 L518.83,65.74 L522.18,59.22 L525.52,54.45 L528.87,51.95 L532.22,51.84 L535.56,53.82 L538.91,57.35 L542.26,61.76 L545.61,66.41 L548.95,70.81 L552.30,74.68 L555.65,77.93 L559.00,80.60 L562.34,82.80 L565.69,84.67 L569.04,86.27 L572.38,87.61 L575.73,88.70 L579.08,89.50 L582.43,90.01 L585.77,90.27 L589.12,90.35 L592.47,90.30 L595.82,90.18 L599.16,89.98 L602.51,89.65 L605.86,89.10 L609.21,88.25 L612.55,87.03 L615.90,85.42 L619.25,83.49 L622.59,81.36 L625.94,79.22 L629.29,77.27 L632.64,75.70 L635.98,74.67 L639.33,74.27 L642.68,74.53 L646.03,75.41 L649.37,76.78 L652.72,78.51 L656.07,80.42 L659.41,82.39 L662.76,84.28 L666.11,86.07 L669.46,87.77 L672.80,89.44 L676.15,91.17 L679.50,93.00 L682.85,94.94 L686.19,96.90 L689.54,98.69 L692.89,100.08 L696.23,100.86 L699.58,100.85 L702.93,100.03 L706.28,98.50 L709.62,96.49 L712.97,94.31 L716.32,92.23 L719.67,90.45 L723.01,88.96 L726.36,87.62 L729.71,86.13 L733.05,84.18 L736.40,81.54 L739.75,78.15 L743.10,74.24 L746.44,70.24 L749.79,66.77 L753.14,64.44 L756.49,63.78 L759.83,65.02 L763.18,68.08 L766.53,72.55 L769.87,77.79 L773.22,83.02 L776.57,87.54 L779.92,90.77 L783.26,92.45 L786.61,92.56 L789.96,91.34 L793.31,89.18 L796.65,86.53 L800.00,83.82"/>
        <line data-mean x1="0" x2="800" y1="84.375" y2="84.375"/>
        <line data-cursor x1="398.33" x2="398.33" y1="0" y2="180"/>
        <circle data-dot="product" class="edge-dot-product" cx="398.33" cy="78.78" r="4"/>
      </svg>
    </div>
    <div class="edge-time-axis" aria-hidden="true"><span>Time point 1</span><span data-time-end>240</span></div>
    <p class="edge-chart-note">Dashed horizontal line: whole-series mean. Plot scales stay fixed when you switch examples.</p>
  </figure>

  <div class="edge-time-controls" data-interactive-controls>
    <div class="edge-time-label"><label for="edge-time">Time point</label><span><output data-sample aria-live="off">120</output> / 240</span></div>
    <input id="edge-time" type="range" min="0" max="239" step="1" value="119" aria-describedby="edge-time-help" disabled>
    <p id="edge-time-help">Move through time with the slider or the plots. You can also focus the slider and use the arrow keys.</p>
  </div>

  <dl class="edge-point-values" aria-label="Values at the selected time point">
    <div><dt>Signal A</dt><dd><output data-readout="a" aria-live="off">-0.63</output></dd></div>
    <div><dt>Signal B</dt><dd><output data-readout="b" aria-live="off">-1.59</output></dd></div>
    <div><dt>Product</dt><dd><output data-readout="product" aria-live="off">+1.00</output></dd></div>
  </dl>
  <p class="edge-point-description" data-point-description>Both signals are below their own means here, giving a positive contribution.</p>
</section>

## Reading the plots

A positive product can arise when both signals are **above their own means** or when both are **below their own means**. A negative product occurs when they fall on opposite sides. Individual products can exceed ±1, even though the overall correlation stays between −1 and +1.

The average of these products recovers Pearson correlation: <code>r = mean(zA × zB)</code>. Here, each signal is standardized over the complete series using its population standard deviation. Moving the cursor selects a moment; the overall correlation still summarizes all 240 time points.

The **Spread out** and **Concentrated** examples have the same correlation of +0.50. Switch between them to see how differently the contributions can be distributed in time. These synthetic signals illustrate the calculation; interpreting co-fluctuations in recorded fMRI data involves additional questions about sampling, physiology, and neural activity.

For the research behind this approach, see [the timing of functional connectivity]({{ '/projects/dynamic-functional-connectivity/' | relative_url }}) and [overlapping brain systems]({{ '/projects/overlapping-brain-systems/' | relative_url }}). The [edge-centric paper](https://doi.org/10.1038/s41593-020-00719-y) and [MATLAB demo](https://github.com/brain-networks/edge-centric_demo) provide further details and examples.

[← Back to Code & data]({{ '/code-data/' | relative_url }})

<script defer src="{{ '/assets/js/edge-time-series.js' | relative_url }}"></script>
