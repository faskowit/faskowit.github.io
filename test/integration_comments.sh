#!/usr/bin/env bash
set -euo pipefail

tmp_dir="$(mktemp -d)"
tmp_override="${tmp_dir}/comments-test-override.yml"
tmp_site="${tmp_dir}/site"

cleanup() {
  rm -rf "${tmp_dir}"
}
trap cleanup EXIT

cat >"${tmp_override}" <<'YAML'
integration_fixture: comments
disqus_shortname: integration-test
imagemagick:
  enabled: false
giscus:
  repo: alshedivat/al-folio
  repo_id: R_kgDOExample
  category: Comments
  category_id: DIC_kwDOExample
YAML

bundle exec jekyll build --plugins "_plugins,test/support" \
  --config "_config.yml,${tmp_override}" -d "${tmp_site}" >/dev/null

giscus_page="${tmp_site}/__integration__/comments/giscus/index.html"
disqus_page="${tmp_site}/__integration__/comments/disqus/index.html"

for fixture_page in "${giscus_page}" "${disqus_page}"; do
  if [ ! -f "${fixture_page}" ]; then
    echo "comments fixture was not generated at ${fixture_page}" >&2
    exit 1
  fi
done

grep -q 'https://giscus.app/client.js' "${giscus_page}"
if grep -q 'giscus comments misconfigured' "${giscus_page}"; then
  echo "unexpected giscus misconfiguration warning in ${giscus_page}" >&2
  exit 1
fi

grep -q 'id="disqus_thread"' "${disqus_page}"
grep -q '.disqus.com/embed.js' "${disqus_page}"

echo "comments integration checks passed"
