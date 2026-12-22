---
layout: page
permalink: /publications/
title: publications
description: Papers and preprints, grouped by year from newest to oldest.
nav: true
nav_order: 2
---

<link rel="stylesheet" href="{{ '/assets/css/publication-previews.css' | relative_url }}">

<!-- _pages/publications.md -->

<!-- Bibsearch Feature -->

{% if site.bib_search %}

<div class="publication-search">
  <label class="publication-search-label" for="bibsearch">Filter publications</label>
  {% include bib_search.liquid %}
</div>
{% endif %}

<div class="publications">

{% bibliography %}

</div>
