---
layout: page
title: projects
permalink: /projects/
description: Brain connections across systems, time, and biological contexts.
nav: true
nav_order: 3
---

I study how brain connections organize into systems, unfold over time, and vary across brains. These projects connect questions about the networks we measure with questions about how we describe them. Each page brings together selected findings, papers, code, and the next questions I'd like to explore.

<section class="research-section" aria-labelledby="research-projects-heading">
  <h2 id="research-projects-heading">Research</h2>
  <div class="research-grid">
    {% assign research_projects = site.projects | where: "category", "research" | sort: "importance" %}
    {% for project in research_projects %}
    {% assign figure = site.data.project_figures[project.figure_id] %}
    <article class="research-card">
      <a class="research-card-link" href="{{ project.url | relative_url }}">
        <div class="research-card-image">
          {% if figure.preview_crop %}<div class="research-card-preview-{{ figure.preview_crop }}">{% endif %}
          <img src="{{ project.img | relative_url }}" alt="{{ figure.preview_alt | default: figure.alt | escape }}" loading="lazy" width="{{ figure.width }}" height="{{ figure.height }}">
          {% if figure.preview_crop %}</div>{% endif %}
        </div>
        <div class="research-card-body">
          <h3>{{ project.title }}</h3>
          <p>{{ project.description }}</p>
        </div>
      </a>
      <p class="research-card-credit">
        {{ figure.preview_figure | default: figure.figure }}: <a href="{{ figure.source_url }}">{{ figure.credit }}</a>.
        {{ figure.copyright }}. <a href="{{ figure.license_url }}">{{ figure.license }}</a>; {{ figure.preview_changes | default: "reproduced without changes" }}.
      </p>
    </article>
    {% endfor %}
  </div>
</section>

<section class="research-section" aria-labelledby="research-direction-heading">
  <h2 id="research-direction-heading">A developing direction</h2>
  <p>My collaborations on movie watching and novelty provide a starting point for questions about attention, cognitive control, and experience as it unfolds.</p>
  {% assign future_projects = site.projects | where: "category", "future directions" | sort: "importance" %}
  {% for project in future_projects %}
  {% assign figure = site.data.project_figures[project.figure_id] %}
  <article class="research-card research-card-wide">
    <a class="research-card-link" href="{{ project.url | relative_url }}">
      <div class="research-card-image">
        <img src="{{ project.img | relative_url }}" alt="{{ figure.alt | escape }}" loading="lazy" width="{{ figure.width }}" height="{{ figure.height }}">
      </div>
      <div class="research-card-body">
        <p class="research-card-status">Published foundations · Future questions</p>
        <h3>{{ project.title }}</h3>
        <p>{{ project.description }}</p>
      </div>
    </a>
    <p class="research-card-credit">
      {{ figure.figure }}: <a href="{{ figure.source_url }}">{{ figure.credit }}</a>.
      {{ figure.copyright }}. <a href="{{ figure.license_url }}">{{ figure.license }}</a>; reproduced without changes.
    </p>
  </article>
  {% endfor %}
</section>

## Connections across projects

The edge time series link [overlapping functional systems]({{ '/projects/overlapping-brain-systems/' | relative_url }}) with [connectivity through time]({{ '/projects/dynamic-functional-connectivity/' | relative_url }}). Models of [mesoscale architecture]({{ '/projects/mesoscale-architecture/' | relative_url }}) give us tools for studying variation [across mammals]({{ '/projects/comparative-connectomics/' | relative_url }}). Together, these perspectives help frame my questions about [brain networks during naturalistic experience]({{ '/projects/naturalistic-cognition/' | relative_url }}).

Sharing code and data is part of this work. For reusable tools and examples, see the [edge-centric demo](https://github.com/brain-networks/edge-centric_demo), [blockmodelTools](https://github.com/faskowit/blockmodeltools), and my collection of [open brain-network datasets](https://github.com/faskowit/brain-networks-across-the-web).

<link rel="stylesheet" href="{{ '/assets/css/research-projects.css' | relative_url }}">
