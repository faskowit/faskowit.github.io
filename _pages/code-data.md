---
layout: page
permalink: /code-data/
title: code & data
description: Examples, tools, and datasets for working with brain networks.
nav: true
nav_order: 4
---

Here are tools, examples, and datasets from my work and collaborations, along with a directory of shared brain networks. Start with a demo or jump to the resources you need.

<div class="resource-catalog">
  <figure class="resource-visual">
    <svg viewBox="0 0 900 150" width="900" height="150" role="img" aria-labelledby="resource-visual-title resource-visual-description" xmlns="http://www.w3.org/2000/svg">
      <title id="resource-visual-title">Signals, connections and networks</title>
      <desc id="resource-visual-description">An illustrative banner with colored signal traces, a symmetric connection matrix, and a network of three colored communities.</desc>
      <g fill="none" stroke="currentColor">
        <path class="resource-visual-connector" d="M278 75 C310 54 344 54 376 75 M526 75 C565 98 605 98 641 75" />
        <path class="resource-visual-guide" d="M42 30 H258" />
        <path class="resource-visual-trace resource-visual-a" d="M44.0 32.0 L47.3 36.6 L50.6 38.1 L53.9 39.7 L57.2 37.9 L60.5 32.5 L63.8 30.3 L67.1 33.1 L70.4 32.4 L73.7 25.6 L77.0 20.0 L80.3 19.6 L83.6 20.6 L86.9 23.0 L90.2 30.2 L93.5 37.8 L96.8 38.1 L100.1 34.1 L103.4 34.1 L106.7 37.0 L110.0 36.5 L113.3 33.5 L116.6 31.5 L119.9 27.2 L123.2 19.4 L126.5 15.9 L129.8 21.3 L133.1 28.2 L136.4 30.4 L139.7 31.5 L143.0 34.3 L146.3 35.2 L149.6 34.2 L152.9 36.8 L156.2 40.9 L159.5 38.1 L162.8 28.9 L166.1 22.5 L169.4 21.2 L172.7 20.6 L176.0 21.4 L179.3 26.5 L182.6 30.8 L185.9 29.4 L189.2 27.9 L192.5 32.9 L195.8 39.6 L199.1 40.9 L202.4 38.9 L205.7 36.6 L209.0 30.9 L212.3 22.7 L215.6 19.9 L218.9 24.1 L222.2 26.7 L225.5 24.4 L228.8 23.7 L232.1 26.8 L235.4 29.6 L238.7 32.5 L242.0 38.9 L245.3 44.1 L248.6 40.6 L251.9 32.3 L255.2 28.1" />
        <path class="resource-visual-guide" d="M42 74 H258" />
        <path class="resource-visual-trace resource-visual-b" d="M44.0 86.7 L47.3 81.3 L50.6 77.5 L53.9 76.4 L57.2 73.6 L60.5 70.9 L63.8 71.5 L67.1 70.6 L70.4 64.8 L73.7 61.2 L77.0 66.1 L80.3 74.2 L83.6 78.6 L86.9 81.3 L90.2 83.9 L93.5 82.2 L96.8 76.8 L100.1 75.5 L103.4 78.5 L106.7 77.5 L110.0 70.6 L113.3 65.2 L116.6 64.0 L119.9 63.5 L123.2 65.3 L126.5 72.9 L129.8 80.6 L133.1 80.9 L136.4 77.6 L139.7 78.5 L143.0 81.4 L146.3 80.8 L149.6 78.7 L152.9 77.5 L156.2 72.7 L159.5 64.0 L162.8 60.1 L166.1 64.9 L169.4 70.8 L172.7 72.7 L176.0 74.5 L179.3 77.6 L182.6 78.1 L185.9 77.4 L189.2 81.1 L192.5 85.8 L195.8 83.2 L199.1 74.5 L202.4 68.5 L205.7 66.3 L209.0 64.4 L212.3 64.8 L215.6 70.0 L218.9 73.8 L222.2 71.9 L225.5 70.7 L228.8 76.1 L232.1 82.7 L235.4 84.4 L238.7 83.7 L242.0 82.4 L245.3 76.5 L248.6 67.8 L251.9 65.1 L255.2 68.7" />
        <path class="resource-visual-guide" d="M42 118 H258" />
        <path class="resource-visual-trace resource-visual-c" d="M44.0 118.7 L47.3 113.4 L50.6 114.9 L53.9 115.8 L57.2 112.5 L60.5 110.4 L63.8 111.0 L67.1 110.7 L70.4 111.7 L73.7 119.2 L77.0 128.4 L80.3 130.0 L83.6 125.6 L86.9 122.9 L90.2 121.7 L93.5 118.4 L96.8 116.0 L100.1 116.9 L103.4 115.4 L106.7 108.7 L110.0 104.8 L113.3 109.3 L116.6 116.4 L119.9 120.6 L123.2 124.3 L126.5 127.8 L129.8 126.1 L133.1 121.0 L136.4 120.5 L139.7 123.9 L143.0 122.5 L146.3 115.8 L149.6 110.7 L152.9 108.6 L156.2 106.7 L159.5 108.0 L162.8 115.7 L166.1 123.3 L169.4 123.4 L172.7 120.9 L176.0 122.6 L179.3 125.4 L182.6 125.0 L185.9 123.9 L189.2 123.4 L192.5 118.2 L195.8 108.8 L199.1 104.7 L202.4 108.8 L205.7 113.6 L209.0 115.1 L212.3 117.5 L215.6 120.8 L218.9 120.9 L222.2 120.5 L225.5 125.2 L228.8 130.5 L232.1 128.0 L235.4 120.1 L238.7 114.5 L242.0 111.6 L245.3 108.4 L248.6 108.5 L251.9 113.7 L255.2 116.9" />
      </g>
      <g stroke="none">
        <rect class="resource-visual-a" x="402" y="24" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.82" />
        <rect class="resource-visual-a" x="410" y="24" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.50" />
        <rect class="resource-visual-a" x="418" y="24" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.62" />
        <rect class="resource-visual-a" x="426" y="24" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.74" />
        <rect class="resource-visual-neutral" x="434" y="24" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="442" y="24" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="450" y="24" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="458" y="24" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="466" y="24" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="474" y="24" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="482" y="24" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="490" y="24" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.32" />
        <rect class="resource-visual-a" x="402" y="32" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.50" />
        <rect class="resource-visual-a" x="410" y="32" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.82" />
        <rect class="resource-visual-a" x="418" y="32" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.74" />
        <rect class="resource-visual-a" x="426" y="32" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.38" />
        <rect class="resource-visual-neutral" x="434" y="32" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="442" y="32" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="450" y="32" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="458" y="32" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="466" y="32" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="474" y="32" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="482" y="32" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.32" />
        <rect class="resource-visual-neutral" x="490" y="32" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-a" x="402" y="40" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.62" />
        <rect class="resource-visual-a" x="410" y="40" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.74" />
        <rect class="resource-visual-a" x="418" y="40" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.82" />
        <rect class="resource-visual-a" x="426" y="40" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.50" />
        <rect class="resource-visual-neutral" x="434" y="40" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="442" y="40" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="450" y="40" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.32" />
        <rect class="resource-visual-neutral" x="458" y="40" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="466" y="40" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="474" y="40" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="482" y="40" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="490" y="40" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-a" x="402" y="48" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.74" />
        <rect class="resource-visual-a" x="410" y="48" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.38" />
        <rect class="resource-visual-a" x="418" y="48" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.50" />
        <rect class="resource-visual-a" x="426" y="48" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.82" />
        <rect class="resource-visual-neutral" x="434" y="48" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.32" />
        <rect class="resource-visual-neutral" x="442" y="48" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="450" y="48" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="458" y="48" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="466" y="48" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="474" y="48" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="482" y="48" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="490" y="48" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="402" y="56" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="410" y="56" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="418" y="56" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="426" y="56" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.32" />
        <rect class="resource-visual-b" x="434" y="56" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.82" />
        <rect class="resource-visual-b" x="442" y="56" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.50" />
        <rect class="resource-visual-b" x="450" y="56" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.62" />
        <rect class="resource-visual-b" x="458" y="56" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.74" />
        <rect class="resource-visual-neutral" x="466" y="56" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="474" y="56" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="482" y="56" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="490" y="56" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="402" y="64" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="410" y="64" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="418" y="64" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="426" y="64" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-b" x="434" y="64" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.50" />
        <rect class="resource-visual-b" x="442" y="64" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.82" />
        <rect class="resource-visual-b" x="450" y="64" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.74" />
        <rect class="resource-visual-b" x="458" y="64" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.38" />
        <rect class="resource-visual-neutral" x="466" y="64" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="474" y="64" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.32" />
        <rect class="resource-visual-neutral" x="482" y="64" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="490" y="64" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="402" y="72" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="410" y="72" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="418" y="72" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.32" />
        <rect class="resource-visual-neutral" x="426" y="72" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-b" x="434" y="72" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.62" />
        <rect class="resource-visual-b" x="442" y="72" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.74" />
        <rect class="resource-visual-b" x="450" y="72" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.82" />
        <rect class="resource-visual-b" x="458" y="72" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.50" />
        <rect class="resource-visual-neutral" x="466" y="72" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="474" y="72" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="482" y="72" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="490" y="72" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="402" y="80" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="410" y="80" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="418" y="80" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="426" y="80" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-b" x="434" y="80" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.74" />
        <rect class="resource-visual-b" x="442" y="80" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.38" />
        <rect class="resource-visual-b" x="450" y="80" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.50" />
        <rect class="resource-visual-b" x="458" y="80" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.82" />
        <rect class="resource-visual-neutral" x="466" y="80" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.32" />
        <rect class="resource-visual-neutral" x="474" y="80" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="482" y="80" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="490" y="80" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="402" y="88" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="410" y="88" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="418" y="88" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="426" y="88" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="434" y="88" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="442" y="88" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="450" y="88" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="458" y="88" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.32" />
        <rect class="resource-visual-c" x="466" y="88" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.82" />
        <rect class="resource-visual-c" x="474" y="88" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.50" />
        <rect class="resource-visual-c" x="482" y="88" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.62" />
        <rect class="resource-visual-c" x="490" y="88" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.74" />
        <rect class="resource-visual-neutral" x="402" y="96" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="410" y="96" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="418" y="96" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="426" y="96" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="434" y="96" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="442" y="96" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.32" />
        <rect class="resource-visual-neutral" x="450" y="96" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="458" y="96" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-c" x="466" y="96" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.50" />
        <rect class="resource-visual-c" x="474" y="96" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.82" />
        <rect class="resource-visual-c" x="482" y="96" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.74" />
        <rect class="resource-visual-c" x="490" y="96" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.38" />
        <rect class="resource-visual-neutral" x="402" y="104" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="410" y="104" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.32" />
        <rect class="resource-visual-neutral" x="418" y="104" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="426" y="104" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="434" y="104" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="442" y="104" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="450" y="104" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="458" y="104" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-c" x="466" y="104" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.62" />
        <rect class="resource-visual-c" x="474" y="104" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.74" />
        <rect class="resource-visual-c" x="482" y="104" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.82" />
        <rect class="resource-visual-c" x="490" y="104" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.50" />
        <rect class="resource-visual-neutral" x="402" y="112" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.32" />
        <rect class="resource-visual-neutral" x="410" y="112" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="418" y="112" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="426" y="112" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="434" y="112" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-neutral" x="442" y="112" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.08" />
        <rect class="resource-visual-neutral" x="450" y="112" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.11" />
        <rect class="resource-visual-neutral" x="458" y="112" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.06" />
        <rect class="resource-visual-c" x="466" y="112" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.74" />
        <rect class="resource-visual-c" x="474" y="112" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.38" />
        <rect class="resource-visual-c" x="482" y="112" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.50" />
        <rect class="resource-visual-c" x="490" y="112" width="6.8" height="6.8" rx="1" fill="currentColor" opacity="0.82" />
      </g>
      <g fill="none" stroke="currentColor" stroke-linecap="round">
        <path class="resource-visual-edge resource-visual-a" d="M660 46 L689 20" />
        <path class="resource-visual-edge resource-visual-a" d="M660 46 L716 43" />
        <path class="resource-visual-edge resource-visual-a" d="M660 46 L686 75" />
        <path class="resource-visual-edge resource-visual-a" d="M689 20 L716 43" />
        <path class="resource-visual-edge resource-visual-a" d="M689 20 L686 75" />
        <path class="resource-visual-edge resource-visual-a" d="M716 43 L686 75" />
        <path class="resource-visual-edge resource-visual-b" d="M784 19 L822 35" />
        <path class="resource-visual-edge resource-visual-b" d="M784 19 L811 71" />
        <path class="resource-visual-edge resource-visual-b" d="M784 19 L775 56" />
        <path class="resource-visual-edge resource-visual-b" d="M822 35 L811 71" />
        <path class="resource-visual-edge resource-visual-b" d="M822 35 L775 56" />
        <path class="resource-visual-edge resource-visual-b" d="M811 71 L775 56" />
        <path class="resource-visual-edge resource-visual-c" d="M721 105 L759 90" />
        <path class="resource-visual-edge resource-visual-c" d="M721 105 L793 117" />
        <path class="resource-visual-edge resource-visual-c" d="M721 105 L751 139" />
        <path class="resource-visual-edge resource-visual-c" d="M759 90 L793 117" />
        <path class="resource-visual-edge resource-visual-c" d="M759 90 L751 139" />
        <path class="resource-visual-edge resource-visual-c" d="M793 117 L751 139" />
        <path class="resource-visual-bridge" d="M686 75 L784 19" />
        <path class="resource-visual-bridge" d="M775 56 L721 105" />
        <path class="resource-visual-bridge" d="M689 20 L793 117" />
        <path class="resource-visual-bridge" d="M716 43 L811 71" />
        <path class="resource-visual-bridge" d="M822 35 L759 90" />
        <path class="resource-visual-bridge" d="M660 46 L751 139" />
      </g>
      <g stroke="none">
        <circle class="resource-visual-a" cx="660" cy="46" r="4.50" fill="currentColor" />
        <circle class="resource-visual-a" cx="689" cy="20" r="5.05" fill="currentColor" />
        <circle class="resource-visual-a" cx="716" cy="43" r="5.60" fill="currentColor" />
        <circle class="resource-visual-a" cx="686" cy="75" r="6.15" fill="currentColor" />
        <circle class="resource-visual-b" cx="784" cy="19" r="4.50" fill="currentColor" />
        <circle class="resource-visual-b" cx="822" cy="35" r="5.05" fill="currentColor" />
        <circle class="resource-visual-b" cx="811" cy="71" r="5.60" fill="currentColor" />
        <circle class="resource-visual-b" cx="775" cy="56" r="6.15" fill="currentColor" />
        <circle class="resource-visual-c" cx="721" cy="105" r="4.50" fill="currentColor" />
        <circle class="resource-visual-c" cx="759" cy="90" r="5.05" fill="currentColor" />
        <circle class="resource-visual-c" cx="793" cy="117" r="5.60" fill="currentColor" />
        <circle class="resource-visual-c" cx="751" cy="139" r="6.15" fill="currentColor" />
      </g>
    </svg>
    <div class="resource-visual-labels" aria-hidden="true"><span>Signals</span><span>Connections</span><span>Networks</span></div>
  </figure>

  <nav class="resource-navigation" aria-label="Browse code and data">
    {% for section in site.data.resources.sections %}
    <a href="#{{ section.id }}">{{ section.navigation_title | default: section.title | escape }}</a>
    {% endfor %}
  </nav>

{% for section in site.data.resources.sections %}

  <section class="resource-section" id="{{ section.id }}" aria-labelledby="{{ section.id }}-heading">
    <header class="resource-section-heading">
      <h2 id="{{ section.id }}-heading">{{ section.title | escape }}</h2>
      <p>{{ section.description | escape }}</p>
    </header>
    <div class="resource-grid">
      {% for resource in section.resources %}
      <article class="resource-card{% if section.id == 'learn' and forloop.first %} resource-card-featured{% endif %}" id="resource-{{ resource.id }}" aria-labelledby="resource-{{ resource.id }}-heading">
        <div class="resource-card-body">
          <div class="resource-card-labels">
            <span class="resource-kind">{{ resource.kind | escape }}</span>
            {% if section.id == 'learn' and forloop.first %}<span class="resource-recommendation">Start here</span>{% endif %}
            {% if resource.status %}<span class="resource-status">{{ resource.status | escape }}</span>{% endif %}
          </div>
          <h3 id="resource-{{ resource.id }}-heading">{{ resource.title | escape }}</h3>
          <p class="resource-summary">{{ resource.summary | escape }}</p>
          <p class="resource-environment">{{ resource.environment | escape }}</p>
          <dl class="resource-io">
            {% unless resource.kind == 'Dataset' or resource.kind == 'Directory' %}
            <div><dt>Input</dt><dd>{{ resource.input | escape }}</dd></div>
            {% endunless %}
            <div><dt>{% if resource.kind == 'Directory' %}Find{% elsif resource.kind == 'Dataset' %}Files{% else %}Output{% endif %}</dt><dd>{{ resource.output | escape }}</dd></div>
          </dl>
          {% if resource.status_note %}<p class="resource-status-note">{{ resource.status_note | escape }}</p>{% endif %}
        </div>
        <footer class="resource-card-footer">
          <p class="resource-credit">{{ resource.credit | escape }}</p>
          <div class="resource-links" aria-label="Links for {{ resource.title | escape }}">
            <a class="resource-start" href="{{ resource.start_url | escape }}" aria-label="{{ resource.start_label | escape }}: {{ resource.title | escape }}">{{ resource.start_label | escape }} <span aria-hidden="true">↗</span></a>
            {% for link in resource.links %}
            <a href="{% if link.internal %}{{ link.url | relative_url }}{% else %}{{ link.url | escape }}{% endif %}" aria-label="{{ link.label | escape }}: {{ resource.title | escape }}">{{ link.label | escape }}</a>
            {% endfor %}
          </div>
        </footer>
      </article>
      {% endfor %}
    </div>
  </section>
  {% endfor %}

  <p class="resource-more">More scripts and experiments live on <a href="https://github.com/faskowit">my GitHub</a>. For the questions behind this work, visit the <a href="{{ '/projects/' | relative_url }}">research projects</a>.</p>
</div>

<link rel="stylesheet" href="{{ '/assets/css/code-data.css' | relative_url }}">
