# Josh Faskowitz Website

Personal academic website for Josh Faskowitz.

Live site: <https://faskowit.github.io/>

Built with [Jekyll](https://jekyllrb.com/) using the [al-folio](https://github.com/alshedivat/al-folio) theme.

## Editing Content

- About page: [`_pages/about.md`](_pages/about.md)
- CV data: [`_data/cv.yml`](_data/cv.yml)
- Publications: [`_bibliography/papers.bib`](_bibliography/papers.bib)
- Selected publication previews and figure reuse records: [`_data/publication_previews.yml`](_data/publication_previews.yml); see [the preview guide](docs/PUBLICATION_PREVIEWS.md).
- Projects: [`_projects/`](_projects/)
- Project figure sources and reuse records: [`_data/project_figures.yml`](_data/project_figures.yml)
- Notes: [`_posts/`](_posts/)
- News: [`_news/`](_news/)
- Code & data catalog: [`_data/resources.yml`](_data/resources.yml); page layout in [`_pages/code-data.md`](_pages/code-data.md). The former `/repositories/` address redirects to `/code-data/`.
- Co-authors: [`_data/coauthors.yml`](_data/coauthors.yml)
- Interactive edge time series explainer: [`_pages/edge-time-series.md`](_pages/edge-time-series.md), [`assets/js/edge-time-series.js`](assets/js/edge-time-series.js), and [`assets/css/edge-time-series.css`](assets/css/edge-time-series.css). Run `node test/edge_time_series.js` to check the calculations and the 50 KiB combined JavaScript/CSS budget. Its script and styles load only on the explainer page; the initial worked example also renders without JavaScript.

MathJax is disabled in `_config.yml` because the current published content uses plain text and SVG for mathematical notation. Enable `enable_math` when adding TeX equations that require it; the installed math plugin's loader is controlled by this site-wide setting.

## Static Assets

- Images: [`assets/img/`](assets/img/)
- PDFs: [`assets/pdf/`](assets/pdf/)
- CV rendering assets: [`assets/rendercv/`](assets/rendercv/)

## Local Development

Typical local workflow from the repo root:

```bash
docker compose up
```

If you are using the devcontainer or local Ruby setup, use the commands already configured for this repo.

## Website Checks

Playwright checks the current site's pages and interactions on desktop and mobile. Linux screenshots in [`test/visual/snapshots/`](test/visual/snapshots/) are the approved visual baselines. CI builds this site at `/`, applies deployment's CSS cleanup, and compares against those images. Browser checks use committed CV and publication data; deployment additionally refreshes those files from `mycv_rendercv`.

For a quick local interaction check with Ruby and Node installed:

```bash
npm ci
npx playwright install chromium webkit
npm run test:visual
```

For the same screenshot environment as CI, build the site and run the pinned Linux browser image:

```bash
JEKYLL_ENV=production bundle exec jekyll build --baseurl ""
npm install --global purgecss
purgecss -c purgecss.config.js
docker run --rm --init --ipc=host --platform linux/amd64 \
  --volume "$PWD:/work" --volume /work/node_modules --workdir /work \
  --env CI=1 --env STATIC_SITE=1 \
  mcr.microsoft.com/playwright:v1.58.2-noble \
  /bin/bash -lc 'npm ci && npm run test:visual'
```

After an intentional visual change, add `-- --update-snapshots` to `npm run test:visual` in that Docker command. Review the changed PNGs and commit them with the change. Keep the image version aligned with `package-lock.json`. Screenshot comparisons are skipped on macOS and Windows; CI never creates missing baselines automatically. Failed CI runs include the Playwright HTML report, image diffs and traces as downloadable artifacts.

On an institutional network, the local browser image may also need that network's trusted CA installed to load CDN scripts and fonts. Resolve certificate errors before generating references; the font check rejects fallback-font screenshots.

The **Lighthouse reports** workflow audits the published home, publications, coauthors, CV and interactive explainer pages on mobile and desktop after a successful production deployment. It can also run manually from Actions. Scores are advisory; failed audits fail the job. HTML and JSON reports are downloadable artifacts, with no report commits or extra write token required.

## Notes

- This repository is the source for the live website, not the upstream theme repository.
- Site-specific content and configuration live here.
- Agent and automation instructions are kept separately in [`AGENTS.md`](AGENTS.md).
