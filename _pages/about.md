---
layout: default
title: about
permalink: /
---

<link rel="stylesheet" href="{{ '/assets/css/homepage.css' | relative_url }}">

<article class="homepage" markdown="1">

<header class="home-hero">
  <div class="home-intro">
    <h1><strong>Josh</strong> Faskowitz</h1>
    <p class="home-affiliation">Hi there! 👋 I'm a postdoctoral fellow in the <a href="https://fim.nimh.nih.gov/">Section on Functional Imaging Methods</a> (aka <a href="https://www.nimh.nih.gov/research/research-conducted-at-nimh/principal-investigators/peter-bandettini">Dr. Peter Bandettini's group</a>) at the <a href="https://www.nimh.nih.gov/">NIMH</a>.</p>
    <p class="home-research-statement">I study how brain networks are organized—and how they change with time and experience.</p>
    <p class="home-job-market"><strong>I'm on the academic job market!</strong> <a href="{{ '/notes/2026/hire-me/' | relative_url }}">Read my “hire me!” post.</a></p>
  </div>
  <div class="home-portrait">
    {% include figure.liquid path="assets/img/profile/prof_pic.jpg" alt="Joshua Faskowitz" width="1842" height="1842" sizes="(min-width: 768px) 270px, 120px" loading="eager" class="home-portrait-image" cache_bust=true %}
    <p>Coffee enthusiast.<br>Occasional bash &amp; HPC wrangler.</p>
  </div>
</header>

<section class="home-section" aria-labelledby="home-research-heading" markdown="1">

## Brain networks, in space and time {#home-research-heading}

I study how functional networks are organized across the brain 🧠 in space 📍 and time ⏱️, with a particular interest in edge-centric approaches to fMRI and computational models of brain organization. My work sits within a scientific community that examines brain architecture through the lens of networks 🕸️, using network science & graph-theoretic applications. An advantage of our network neuroscience approach is that we can attempt to clarify "organization" with intuitive algorithms and simplifying operations 💻, all while retaining sensitivity to the complexities of our data.

<div class="home-explore">
  <div class="home-explore-preview">
    <!-- Static preview sampled from the illustrative worked example on the explainer page. -->
    <svg viewBox="0 0 800 400" width="800" height="400" role="img" aria-labelledby="home-preview-title home-preview-description">
      <title id="home-preview-title">From two signals to an edge time series</title>
      <desc id="home-preview-description">Two illustrative regional signals are shown above their moment-by-moment product, which contributes to the correlation between them. The solid and dashed curves distinguish the two signals.</desc>
      <text x="0" y="24">Two signals</text>
      <g transform="translate(0 42) scale(1 .72)">
        <line class="home-preview-guide" x1="0" y1="90" x2="800" y2="90"/>
        <path class="home-preview-a" d="M0.00,78.78 L10.04,72.50 L20.08,67.54 L30.13,63.00 L40.17,60.31 L50.21,62.04 L60.25,69.44 L70.29,80.67 L80.33,91.26 L90.38,96.73 L100.42,95.51 L110.46,90.34 L120.50,86.75 L130.54,89.60 L140.59,99.92 L150.63,113.98 L160.67,125.32 L170.71,128.47 L180.75,121.86 L190.79,108.29 L200.84,92.81 L210.88,79.58 L220.92,69.93 L230.96,62.80 L241.00,56.86 L251.05,52.64 L261.09,52.71 L271.13,59.91 L281.17,74.60 L291.21,93.31 L301.26,109.86 L311.30,118.53 L321.34,117.36 L331.38,109.28 L341.42,100.33 L351.46,96.04 L361.51,98.23 L371.55,104.22 L381.59,108.91 L391.63,108.15 L401.67,101.22 L411.72,90.76 L421.76,80.63 L431.80,73.19 L441.84,68.19 L451.88,63.80 L461.92,59.05 L471.97,55.52 L482.01,56.90 L492.05,66.54 L502.09,84.49 L512.13,106.39 L522.18,125.09 L532.22,134.21 L542.26,131.58 L552.30,120.18 L562.34,106.18 L572.38,95.34 L582.43,89.97 L592.47,88.44 L602.51,87.19 L612.55,83.69 L622.59,78.24 L632.64,73.39 L642.68,71.63 L652.72,73.21 L662.76,75.78 L672.80,76.27 L682.85,73.56 L692.89,69.95 L702.93,70.14 L712.97,78.20 L723.01,94.47 L733.05,114.54 L743.10,131.18 L753.14,138.11 L763.18,133.27 L773.22,119.59 L783.26,102.93 L793.31,88.58 L800.00,81.55"/>
        <path class="home-preview-b" d="M0.00,55.36 L10.04,56.85 L20.08,64.92 L30.13,75.34 L40.17,86.52 L50.21,98.89 L60.25,111.53 L70.29,120.15 L80.33,119.22 L90.38,106.82 L100.42,87.79 L110.46,71.66 L120.50,66.43 L130.54,73.06 L140.59,85.19 L150.63,94.24 L160.67,95.74 L170.71,91.80 L180.75,88.27 L190.79,89.59 L200.84,95.67 L210.88,102.81 L220.92,107.13 L230.96,106.83 L241.00,102.14 L251.05,93.72 L261.09,82.33 L271.13,69.92 L281.17,60.55 L291.21,59.00 L301.26,67.27 L311.30,81.93 L321.34,95.46 L331.38,101.24 L341.42,98.53 L351.46,93.17 L361.51,92.95 L371.55,101.30 L381.59,114.45 L391.63,124.35 L401.67,124.64 L411.72,114.78 L421.76,99.16 L431.80,82.75 L441.84,67.72 L451.88,54.03 L461.92,42.72 L471.97,37.94 L482.01,44.87 L492.05,64.82 L502.09,92.21 L512.13,116.70 L522.18,129.48 L532.22,128.84 L542.26,120.56 L552.30,112.84 L562.34,110.01 L572.38,110.11 L582.43,107.64 L592.47,98.77 L602.51,84.33 L612.55,68.82 L622.59,56.96 L632.64,51.26 L642.68,52.11 L652.72,59.20 L662.76,71.91 L672.80,88.17 L682.85,103.54 L692.89,112.63 L702.93,112.73 L712.97,106.44 L723.01,100.45 L733.05,100.67 L743.10,107.22 L753.14,113.90 L763.18,112.80 L773.22,100.61 L783.26,81.46 L793.31,64.01 L800.00,57.05"/>
      </g>
      <text x="0" y="230">Their moment-by-moment product</text>
      <g transform="translate(0 250) scale(1 .72)">
        <line class="home-preview-guide" x1="0" y1="90" x2="800" y2="90"/>
        <path class="home-preview-product" d="M0.00,81.36 L10.04,77.11 L20.08,77.48 L30.13,81.20 L40.17,87.71 L50.21,95.52 L60.25,99.84 L70.29,96.25 L80.33,89.18 L90.38,87.49 L100.42,90.27 L110.46,90.14 L120.50,88.30 L130.54,89.85 L140.59,91.06 L150.63,87.74 L160.67,85.49 L170.71,88.46 L180.75,91.22 L190.79,90.16 L200.84,89.65 L210.88,92.97 L220.92,97.64 L230.96,100.18 L241.00,98.94 L251.05,93.09 L261.09,83.65 L271.13,76.57 L281.17,79.92 L291.21,92.28 L301.26,100.03 L311.30,95.12 L321.34,86.68 L331.38,85.19 L341.42,88.04 L351.46,89.57 L361.51,89.46 L371.55,86.43 L381.59,79.73 L391.63,76.14 L401.67,81.36 L411.72,89.58 L421.76,91.91 L431.80,87.29 L441.84,79.20 L451.88,69.06 L461.92,57.49 L471.97,50.11 L482.01,56.80 L492.05,76.87 L502.09,90.27 L512.13,80.27 L522.18,59.22 L532.22,51.84 L542.26,61.76 L552.30,74.68 L562.34,82.80 L572.38,87.61 L582.43,90.01 L592.47,90.30 L602.51,89.65 L612.55,87.03 L622.59,81.36 L632.64,75.70 L642.68,74.53 L652.72,78.51 L662.76,84.28 L672.80,89.44 L682.85,94.94 L692.89,100.08 L702.93,100.03 L712.97,94.31 L723.01,88.96 L733.05,84.18 L743.10,74.24 L753.14,64.44 L763.18,68.08 L773.22,83.02 L783.26,92.45 L793.31,89.18 L800.00,83.82"/>
      </g>
    </svg>
  </div>
  <div class="home-explore-copy">
    <p class="home-eyebrow">Try an idea</p>
    <h3>Unrolling a correlation</h3>
    <p>A single connection can emerge from different patterns over time. Explore the moments behind a functional connection in this small interactive example.</p>
    <a href="{{ '/explore/edge-time-series/' | relative_url }}">Explore edge time series <span aria-hidden="true">→</span></a>
  </div>
</div>

I've benefited greatly from my colleagues' openly available data and code. Hopefully I can return the favor! Visit [Code & data]({{ '/code-data/' | relative_url }}) for tools, worked examples, and shared resources.

<details class="home-details" markdown="1">
<summary>More code &amp; data links</summary>

Check out [my GitHub](https://github.com/faskowit) for scripts, code, and data related to these endeavors! For projects on [community detection in brain networks](https://www.nature.com/articles/s41598-018-31202-1), see the [human lifespan code](https://github.com/faskowit/Faskowitz2018wsbmLifeSpan) and [rat brain code](https://github.com/faskowit/Faskowitz2019wsbmRatBrain). Also, some edgy tools: [an edge-centric demo](https://github.com/brain-networks/edge-centric_demo), [overlap analysis code](https://github.com/faskowit/overlap_on_NxN_func), and [edge time series](https://github.com/brain-networks/edge-ts). I've also been compiling a list of [openly available brain network data](https://github.com/faskowit/brain-networks-across-the-web), for all of us to enjoy.

</details>
</section>

<section class="home-section" aria-labelledby="home-about-heading" markdown="1">

## A little about me {#home-about-heading}

<div class="home-about-grid">
<div markdown="1">

### Background

I completed my Ph.D. in 2021 under the supervision of Dr. Olaf Sporns at [Indiana University](https://www.indiana.edu/) and thereafter I completed a postdoc year jointly with the [Brain Networks & Behavior Lab](https://www.brainnetworkslab.com/) and the Computational Cognitive Neuroscience Lab (i.e. spornslab). My grad work was supported by an NSF GRFP, the IU graduate school, and the IU psych department.

I studied neuroscience and cognitive science (and minored in marketing 🤷) at the [University of Southern California](https://dornsife.usc.edu/) ✌️ (2014), and spent my time as an undergraduate assistant in Dr. Mara Mather's [Emotion and Cognition Lab](http://gero.usc.edu/labs/matherlab/). Following graduation, I made the trek westward to Marina del Rey, where I worked as a research assistant for the USC [Imaging Genetics Center](http://igc.ini.usc.edu/) under the mentorship of Dr. Neda Jahanshad. There I assisted on a wide range of projects (including [Enigma](http://enigma.ini.usc.edu/)), and picked up an affinity for bash scripting, data sharing, and non-linear registration techniques.

</div>
<div markdown="1">

### Outside research

I'm originally from Orange County, CA - a nice locale with a stunning shoreline 🌴, great weather, and a vibrant sporting culture. I'm an admirer of [modern architecture](http://www.getty.edu/visit/center/architecture.html) and [abstract art](http://www.mwmgraphics.com/vectorfunk.html). I enjoy perusing Google Earth 🌍 for unique geological features and man-made wonders. I am fond of Americano [coffee](https://deansbeans.com/), spy novels, 1970s [prog-rock](https://en.wikipedia.org/wiki/Selling_England_by_the_Pound), Jeopardy!, grillin' burgers, and [Tottenham Hotspur](https://www.reddit.com/r/coys/) Football Club. I'm an especially avid disc golf 🥏⛳️ and pickleball player 🥒🎾. I would be remiss not to mention my wonderful family: my wife Elizabeth and our baby daughter, who shares my affection for [Richard Scarry](https://www.richardscarry.com/) illustrations and long afternoon naps.

<details class="home-details" markdown="1">
<summary>Other corners of the internet</summary>

- [LA Times interview](http://articles.latimes.com/1998/mar/21/local/me-31178): a very old but still amusing appearance from 1998.
- [Leavy Library wall of scholars](https://libraries.usc.edu/wallofscholars?award=2851&name=&year=All): apparently I made it onto a wall.
- [High-school art](https://www.flickr.com/photos/45120681@N04/): some older visual work from well before the brain-network era.

</details>
</div>
</div>
</section>

<section class="home-section" aria-labelledby="home-writing-heading" markdown="1">

## Writing & talks {#home-writing-heading}

<div class="home-writing-grid">
  <div>
    <h3>Recent notes</h3>
    <ul class="home-reading-list">
      {% for post in site.posts limit:2 %}
      <li><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a><time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: '%b %-d, %Y' }}</time></li>
      {% endfor %}
    </ul>
    <a class="home-more-link" href="{{ '/notes/' | relative_url }}">All notes <span aria-hidden="true">→</span></a>
  </div>
  <div>
    <h3>Online talks & lectures</h3>
    <ul class="home-reading-list">
      <li><a href="https://youtu.be/BRPxxah3BBo">fMRI connectivity and advanced processing strategies</a><span>2026 fMRI Summer Course</span></li>
      <li><a href="https://www.youtube.com/watch?v=mbW4xOVorgY">Edge analysis in fMRI</a><span>2024 fMRI Summer Course</span></li>
    </ul>
  </div>
</div>

{% assign latest_news = site.news | sort: 'date' | last %}
{% if latest_news %}

<div class="home-site-note">
  <p class="home-eyebrow">Site note · <time datetime="{{ latest_news.date | date: '%Y-%m-%d' }}">{{ latest_news.date | date: '%b %-d, %Y' }}</time></p>
  {{ latest_news.content | markdownify }}
</div>
{% endif %}
</section>

<section class="home-section home-elsewhere" aria-labelledby="home-elsewhere-heading" markdown="1">

## Elsewhere {#home-elsewhere-heading}

<ul class="home-profile-links">
  <li><a href="https://github.com/faskowit">GitHub</a></li>
  <li><a href="https://scholar.google.com/citations?user=GE4rM3QAAAAJ&amp;hl=en">Google Scholar</a></li>
  <li><a href="https://www.linkedin.com/in/joshuafaskowitz">LinkedIn</a></li>
</ul>

<details class="home-details" markdown="1">
<summary>More profiles &amp; research outputs</summary>

- [Publons](https://publons.com/researcher/1642616/joshua-faskowitz/): peer-review activity and publication-related metadata.
- [Figshare](https://figshare.com/authors/josh_faskowitz/4974431): shared datasets, figures, and other research outputs.
- [Twitter](https://twitter.com/joshfasky): science, links, and occasional non-science detours.

</details>
</section>
</article>
