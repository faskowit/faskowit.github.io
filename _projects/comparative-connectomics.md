---
layout: page
title: comparative connectomics
description: What can differences among mammalian brain networks tell us about their organization?
figure_id: comparative
importance: 4
category: research
img: assets/img/projects/comparative-connectomics.jpg
---

What can we learn about brain organization by looking beyond our own species? Mammalian brains come in an astonishing range of sizes and shapes. I find it exciting that a network description gives us a way to ask questions across that range, while still having to think carefully about what, exactly, we are comparing.

In our [study of mammalian connectome topology](https://doi.org/10.3389/fnins.2022.1044372), we used brain networks reconstructed from the MaMI diffusion MRI database. Our main analyzed sample included **201 animals from 103 species**, spanning 12 taxonomic orders. We compared network organization using measures that do not require us to match individual brain regions across every species.

Networks from animals within the same taxonomic order were generally more similar than networks from different orders. Most of our network distance measures also showed positive relationships with evolutionary distances estimated from phylogenetic trees. This links two very different sources of information: MRI-derived wiring patterns and evolutionary relationships. It gives us evidence of shared organization, while leaving open which biological processes produce those similarities.

<figure class="research-figure">
  <a href="{{ '/assets/img/projects/comparative-connectomics.jpg' | relative_url }}">
    <img src="{{ '/assets/img/projects/comparative-connectomics.jpg' | relative_url }}" class="img-fluid rounded" alt="Matrices and summary plots comparing brain network distances within and between mammalian taxonomic orders." loading="lazy">
  </a>
  <figcaption>
    Comparing networks within and between taxonomic orders. Figure 2 from <a href="https://doi.org/10.3389/fnins.2022.1044372">Faskowitz, Puxeddu, van den Heuvel, Mišić, Yovel, Assaf, Betzel and Sporns (2023)</a>, © the authors, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Reproduced in full without changes.
  </figcaption>
</figure>

In a [later study led by Maria](https://doi.org/10.1371/journal.pbio.3002489), we asked how brain volume relates to network architecture. Larger brains had more spatially compact, dense modules, and spatial distance placed stronger constraints on modeled communication. Together, these studies connect evolutionary comparisons with questions about the physical constraints of building a brain network.

- **Papers:** [taxonomy and phylogeny, published 2023](https://doi.org/10.3389/fnins.2022.1044372); [brain volume, 2024](https://doi.org/10.1371/journal.pbio.3002489).
- **Code:** [mammalian network comparisons](https://github.com/faskowit/faskowitz2022mammals); [brain-volume analysis and data](https://doi.org/10.5281/zenodo.10372945).

This work connects to [mesoscale architecture]({{ '/projects/mesoscale-architecture/' | relative_url }}). Looking ahead, I'm interested in how shared wiring principles might help frame questions about [functional dynamics]({{ '/projects/dynamic-functional-connectivity/' | relative_url }}) and the different [cognitive contexts]({{ '/projects/naturalistic-cognition/' | relative_url }}) those networks support.

<link rel="stylesheet" href="{{ '/assets/css/research-projects.css' | relative_url }}">
