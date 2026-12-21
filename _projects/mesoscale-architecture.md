---
layout: page
title: mesoscale architecture
description: How can we describe the organization between individual brain regions and the whole network?
figure_id: mesoscale
importance: 3
category: research
img: assets/img/projects/mesoscale-architecture.jpg
---

How should we parse a brain network into meaningful groups of regions? I like this question because the answer depends on what we mean by a group in the first place! A set of regions might be densely connected internally, or its members might share a similar pattern of connections to the rest of the brain. Those descriptions can lead us to different views of the same network.

My early graduate work on **weighted stochastic block models (WSBM)** explores this broader definition of community structure. These statistical models describe patterns of connections within and between groups, allowing us to examine modules alongside arrangements such as a connected core and its periphery.

In our [human lifespan study](https://doi.org/10.1038/s41598-018-31202-1), WSBM communities were more symmetric across hemispheres and less spatially compact than communities found with modularity maximization. We also found age associations in connections between particular groups, especially involving prefrontal cortex. 

Our [rat cortex study](https://doi.org/10.1007/s00429-019-01984-9) recovered plenty of modular organization, along with communities enriched in highly connected core regions. Networks generated from the block model also reproduced several features of the observed network more closely than the modular comparison. Looking across plausible partitions helped us see how a region's organizational role can depend on the particular grouping. This makes model variation something we can study, rather than just an inconvenience!

<figure class="research-figure">
  <a href="{{ '/assets/img/projects/mesoscale-architecture.jpg' | relative_url }}">
    <img src="{{ '/assets/img/projects/mesoscale-architecture.jpg' | relative_url }}" class="img-fluid rounded" alt="Six panels showing networks as graphs, connection matrices, and block models, including modular and core-periphery organization." loading="lazy">
  </a>
  <figcaption>
    Different network arrangements, viewed as graphs and matrices. Figure 1 from <a href="https://doi.org/10.1038/s41598-018-31202-1">Faskowitz, Yan, Zuo and Sporns (2018)</a>, © the authors, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Reproduced in full without changes.
  </figcaption>
</figure>

- **Papers:** [human lifespan, 2018](https://doi.org/10.1038/s41598-018-31202-1); [rat cortex, online 2019 / issue 2020](https://doi.org/10.1007/s00429-019-01984-9).
- **Code:** [human analysis](https://github.com/faskowit/Faskowitz2018wsbmLifeSpan) and [blockmodelTools](https://github.com/faskowit/blockmodeltools).

This connects with my work on [overlapping brain systems]({{ '/projects/overlapping-brain-systems/' | relative_url }}) and [comparative connectomics]({{ '/projects/comparative-connectomics/' | relative_url }}). I'm interested in when different descriptions agree, when they reveal complementary features, and which distinctions help us understand [functional network dynamics]({{ '/projects/dynamic-functional-connectivity/' | relative_url }}).

<link rel="stylesheet" href="{{ '/assets/css/research-projects.css' | relative_url }}">
