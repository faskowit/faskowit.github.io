---
layout: page
title: overlapping brain systems
description: How can a brain region participate in several functional systems?
figure_id: overlap
importance: 2
category: research
img: assets/img/projects/overlapping-brain-systems.jpg
---

I'm interested in how a brain area participates in the wider network around it. A familiar way to map this organization is to group regions into (canonical) systems: visual areas together, for example, or regions associated with attention. These maps are quite useful! But each area has many connections, and those connections can participate in different patterns. How can we describe that overlap?

During my Ph.D., I worked with Richard Betzel, Olaf Sporns, and colleagues to develop an **edge-centric** view of functional brain organization. In our [2020 paper in Nature Neuroscience](https://doi.org/10.1038/s41593-020-00719-y), we shifted the clustering problem from brain regions to the relationships between them. I co-developed the study and carried out the analyses with Rick.

The starting point is an edge time series, which records moment-to-moment co-fluctuations between two regions' fMRI signals. We can then compare these traces across pairs of connections, forming an **edge functional connectivity** matrix, or eFC. Connections with similar patterns can be grouped into edge communities. Because a single region has connections in several communities, it can naturally participate in several groups. Overlap becomes something we can measure across the cortex.

We found reproducible edge organization across datasets and repeated scans. Sensorimotor and attention regions showed particularly high community overlap, and eFC changed with sensory input during movie watching. These observations encouraged me to think more carefully about how a region's network affiliations depend on the collection of relationships we examine.

<figure class="research-figure">
  <a href="{{ '/assets/img/projects/overlapping-brain-systems.jpg' | relative_url }}">
    <img src="{{ '/assets/img/projects/overlapping-brain-systems.jpg' | relative_url }}" alt="Edge-community embedding, ten cortical community-membership maps, a cortical overlap entropy map, and comparisons across functional systems." loading="lazy">
  </a>
  <figcaption>
    Overlapping edge communities mapped onto the cortex. Panel D shows ten communities, with color intensity indicating the fraction of a region's connections assigned to each community; panel E summarizes overlap using normalized entropy. Figure 1 from <a href="https://doi.org/10.1016/j.celrep.2021.110032">Jo, Zamani Esfahlani, Faskowitz, Chumin, Sporns and Betzel (2021), <em>The diversity and multiplexity of edge communities within and between brain systems</em></a>. © 2021 The Author(s). Reproduced in full without changes under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Select the image to view the full-resolution figure.
  </figcaption>
</figure>

This has also been a collaborative line of work. A [study led by Youngheun Jo](https://doi.org/10.1016/j.celrep.2021.110032) examined how edge communities relate to familiar functional systems, finding multiple communities linking each pair of systems. In [work led by Evgeny Chumin](https://doi.org/10.1016/j.neuroimage.2022.118971), we extended this perspective to interactions between cortex and subcortex; I contributed data curation and writing. These studies help place overlapping organization within a more complete picture of the brain.

I try to keep the interpretation grounded: shared co-fluctuations describe statistical relationships, and do not by themselves demonstrate direct communication or a specific cognitive function. My broader interest is in making these relationships easier to interrogate. The [edge-centric demo](https://github.com/brain-networks/edge-centric_demo) includes example data and code for constructing eFC, measuring overlap, and comparing community profiles.

The same edge time series also underpin my work on [the timing of functional connectivity]({{ '/projects/dynamic-functional-connectivity/' | relative_url }}). Here, the emphasis is on which connections group together; there, I ask when prominent co-fluctuations occur and how long they last.

<link rel="stylesheet" href="{{ '/assets/css/research-projects.css' | relative_url }}">
