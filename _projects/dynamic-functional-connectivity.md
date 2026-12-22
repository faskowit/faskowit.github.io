---
layout: page
title: the timing of functional connectivity
description: What does average connectivity conceal about when interactions occur and how long they last?
importance: 1
category: research
img: assets/img/projects/connectivity-events.jpg
figure_id: timing
---

A correlation coefficient gives us a useful summary of how two brain regions' fMRI signals vary together over a scan. I'm interested in the temporal patterns behind that summary. Two connections can have similar average correlations and still take quite different paths to get there. When do their strongest co-fluctuations occur, and how long do those moments last?

One way to approach this question is to work with **edge time series**. These traces describe moment-to-moment co-fluctuations between pairs of regions, at the temporal resolution of the original fMRI data. They give us a way to unpack the correlation calculation and ask questions about individual connections as a scan unfolds.

[Try the interactive explainer]({{ '/explore/edge-time-series/' | relative_url }}) to explore two signals, their co-fluctuations, and examples with the same correlation but different temporal patterns.

In our [2026 Imaging Neuroscience study](https://doi.org/10.1162/IMAG.a.1126), we identified **edge events**: contiguous periods when a connection's co-fluctuation exceeded a threshold. We recorded each event's occurrence and duration. This definition concerns individual connections; it is distinct from selecting high-amplitude frames across the whole brain.

<figure class="research-figure">
  <a href="{{ '/assets/img/projects/connectivity-events.jpg' | relative_url }}">
    <img src="{{ '/assets/img/projects/connectivity-events.jpg' | relative_url }}" alt="Diagram connecting regional fMRI signals to an edge time series, with a threshold marking individual events and their durations." loading="lazy">
  </a>
  <figcaption>
    From regional signals to the timing and duration of individual edge events. Figure 1 from <a href="https://doi.org/10.1162/IMAG.a.1126">Faskowitz, Bandettini and González-Castillo (2026)</a>, © the authors. Reproduced in full without changes under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Select the image to view the full figure.
  </figcaption>
</figure>

At the selected threshold, counting prominent events closely approximated the spatial pattern of time-averaged connectivity. Duration added another view: connections involving primary sensory areas tended to have longer events, and separating events by duration revealed different spatial patterns. These features would be difficult to see in an average correlation matrix alone.

I led this work with Peter Bandettini and Javier González-Castillo in the Section on Functional Imaging Methods at NIMH. We also used simulations to examine how the underlying signals shape the events we measure. Event durations depend on the threshold, sampling, and hemodynamic responses, so their relationship to the duration of neural communication remains a question to investigate.

- **Paper:** [Mapping high-amplitude fMRI edge time series events across space and time](https://doi.org/10.1162/IMAG.a.1126).
- **Code:** [edgeevents](https://github.com/nimh-sfim/edgeevents), with analysis scripts and functions; [edge-ts](https://github.com/brain-networks/edge-ts), for introductory edge time series tools.

Further questions I want to pursue concern the relationship between these temporal features and [ongoing cognition]({{ '/projects/naturalistic-cognition/' | relative_url }}). How do they change with what a person is experiencing? The same edge time series also support my work on [overlapping brain systems]({{ '/projects/overlapping-brain-systems/' | relative_url }}), where I focus on the relationships among connections across the cortex.

<link rel="stylesheet" href="{{ '/assets/css/research-projects.css' | relative_url }}">
