# Selected publication previews

Publication text comes from the authoritative bibliography in `faskowit/mycv_rendercv`. Deployment refreshes `_bibliography/papers.bib` from that repository. Keep website image assignments in `_data/publication_previews.yml` and the corresponding original figures in `assets/img/publication_preview/`.

The YAML is a curated list. Publications omitted from it keep their normal text entry. Each selected record contains the paper's DOI, its figure filename and description, and source, copyright, license, and modification details. Check the figure caption for separate third-party credits before adding a figure, even when the article is openly licensed.

## Build behavior

`_plugins/publication_previews.rb` runs automatically after Jekyll reads site data and before it generates or renders publication entries. This is part of a normal `bundle exec jekyll build` or `serve`, including local development, pull requests, visual tests, and production deployment. No separate manual preparation command is needed.

The hook parses the freshly available bibliography with the existing BibTeX library, matches selected papers by normalized DOI with an exact BibTeX-key fallback, and writes an enriched copy to the ignored `.jekyll-cache/publication-previews/papers.bib`. Jekyll Scholar uses this generated copy for the current build. The original `_bibliography/papers.bib` is never rewritten by the preview hook, and the external CV repository is unaffected.

Each matched entry receives the theme's native `preview` field and a visible figure credit below the publication information. Existing notes are preserved. Original figures remain available through the theme's image zoom. Full, unmodified figures are used; display sizing does not change their scientific content.

The rendered previews receive descriptive alt text and intrinsic dimensions from the YAML. Full-resolution images load lazily as their entries approach the viewport. Figures extracted as complete images from a published PDF record that format conversion; an author-preprint figure is explicitly identified with its own source and reuse license.

The build fails with an explanatory error if a selected image is missing, an identifier is unmatched or ambiguous, or a DOI conflicts with the named entry. Most existing BibTeX entries lack DOI fields, so their current keys provide the initial match. If an upstream key changes, keep its DOI in the upstream entry or update the YAML key here.

## Adding or changing a selection

Use the exact BibTeX key as the YAML record key. Include a DOI where available so matching can survive future key changes. The `file` is a basename within `assets/img/publication_preview/`.

```yaml
example2026:
  doi: "10.example/paper"
  title: "Paper title"
  file: "paper-title-figure-1.jpg"
  alt: "A description of the figure."
  figure: "Figure 1"
  credit: "Author et al. (2026)"
  copyright: "© 2026 The Authors"
  source_url: "https://doi.org/10.example/paper"
  license: "CC BY 4.0"
  license_url: "https://creativecommons.org/licenses/by/4.0/"
  changes: "None. Original published figure; display sizing only."
```

Also record the original download URL, license evidence, image dimensions, and any figure-specific reuse conditions. `display_changes` can supply a short visible description while `changes` preserves the full provenance detail. A non-Creative-Commons author-reuse permission must be identified as such rather than labeled as a Creative Commons license.

## Verification

```bash
bundle exec ruby test/publication_previews.rb
bundle exec jekyll build --baseurl ""
```

Review the selected entries, their figure credits, zoom behavior, and bibliography search on desktop and mobile. Refresh publication screenshot references after an intentional visual change, following the repository's documented pinned Linux browser workflow.
