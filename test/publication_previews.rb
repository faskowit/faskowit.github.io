# frozen_string_literal: true

# Integration checks for this site's YAML-to-BibTeX build wiring. No changes to
# the citation gem's parser, rendering, or components are made here.
require "tmpdir"
require "fileutils"
require "ostruct"
require_relative "../_plugins/publication_previews"

def assert(condition, message)
  raise message unless condition
end

def assert_error(message)
  yield
  raise "Expected error containing #{message.inspect}"
rescue PublicationPreviews::Error => error
  assert(error.message.include?(message), "Unexpected error: #{error.message}")
end

Dir.mktmpdir("publication-previews-test-") do |root|
  image_directory = File.join(root, PublicationPreviews::IMAGE_DIRECTORY)
  FileUtils.mkdir_p(image_directory)
  File.write(File.join(image_directory, "selected-figure.jpg"), "fixture")
  record = {
    "title" => "Selected paper", "doi" => "https://doi.org/10.1234/SELECTED",
    "file" => "selected-figure.jpg", "figure" => "Figure 1", "credit" => "Author et al. (2020)",
    "copyright" => "© 2020 The Authors", "source_url" => "https://doi.org/10.1234/selected",
    "license" => "CC BY 4.0", "license_url" => "https://creativecommons.org/licenses/by/4.0/",
    "changes" => "None. Original JPEG.", "alt" => "The selected paper's brain network figure."
  }
  source = <<~BIB
    @article{selected,
      title = {Selected paper},
      author = {Author, First},
      year = {2020},
      doi = {10.1234/selected},
      note = {Existing note}
    }
    @article{unselected,
      title = {Unselected paper},
      author = {Other, Second},
      year = {2021},
      doi = {10.1234/unselected}
    }
  BIB
  metadata = { "selected" => record }
  output, matches = PublicationPreviews.enrich(source, metadata, root: root)
  enriched = BibTeX.parse(output)
  assert(matches == ["selected"], "Expected exactly one selected publication")
  assert(enriched["selected"][:preview].to_s == "selected-figure.jpg", "Missing preview field")
  note = enriched["selected"][:note].to_s
  assert(note.start_with?("Existing note<br>"), "Existing notes must be preserved")
  assert(note.include?("publication-preview-credit") && note.include?("CC BY 4.0"), "Visible credits missing")
  assert(enriched["unselected"].to_s == BibTeX.parse(source)["unselected"].to_s, "Unselected entry changed")

  # The native layout's filename-based alt text is replaced from the same local
  # metadata, with dimensions and deferred loading for the large source figure.
  display_site = OpenStruct.new(data: { "publication_previews" => {
    "selected" => record.merge("width" => 1600, "height" => 900, "alt" => 'Two regions & their "connections".')
  } })
  page = OpenStruct.new(site: display_site, output: <<~HTML)
    <!DOCTYPE html><html><body>
    <img class="preview" src="/al-folio/assets/img/publication_preview/selected-figure.jpg" alt="selected-figure.jpg" loading="eager">
    <img src="/unrelated.jpg" alt="Unrelated image">
    <small class="publication-preview-credit">Figure credit</small>
    </body></html>
  HTML
  PublicationPreviews.decorate_previews(page)
  document = Nokogiri::HTML.parse(page.output)
  selected_image = document.at_css("img.preview")
  assert(selected_image["alt"] == 'Two regions & their "connections".', "Descriptive alt text was not preserved")
  assert(selected_image["loading"] == "lazy" && selected_image["width"] == "1600" && selected_image["height"] == "900", "Figure loading or intrinsic dimensions missing")
  assert(document.at_css('img[src="/unrelated.jpg"]')["alt"] == "Unrelated image", "Unrelated image changed")

  # DOI matching survives a renamed external BibTeX key.
  renamed_output, renamed_matches = PublicationPreviews.enrich(source.sub("{selected,", "{renamed,"), metadata, root: root)
  assert(renamed_matches == ["renamed"] && renamed_output.include?("preview = {selected-figure.jpg}"), "DOI lookup failed")
  # Older external bibliographies often lack DOI fields; exact keys remain valid.
  no_doi = source.sub("  doi = {10.1234/selected},\n", "")
  assert(PublicationPreviews.enrich(no_doi, metadata, root: root).last == ["selected"], "Key fallback failed")
  assert_error("identify different publications") do
    PublicationPreviews.enrich(source, { "unselected" => record }, root: root)
  end
  duplicate_doi = source.sub("10.1234/unselected", "10.1234/selected")
  assert_error("matches multiple") { PublicationPreviews.enrich(duplicate_doi, metadata, root: root) }
  assert_error("conflicts with") do
    PublicationPreviews.enrich(source, { "selected" => record.merge("doi" => "10.1234/wrong") }, root: root)
  end
  assert_error("no bibliography entry") do
    PublicationPreviews.enrich(source, { "missing" => record.merge("doi" => "") }, root: root)
  end
  assert_error("already has preview") do
    PublicationPreviews.enrich(source, metadata.merge("another-key" => record), root: root)
  end
  assert_error("image not found") do
    PublicationPreviews.enrich(source, { "selected" => record.merge("file" => "missing.jpg") }, root: root)
  end

  # Simulate an externally synced bibliography, two watch rebuilds, and then a
  # fresh sync, all with the same Jekyll site object and unchanged source bytes.
  source_directory = File.join(root, "_bibliography")
  FileUtils.mkdir_p(source_directory)
  source_file = File.join(source_directory, "papers.bib")
  File.write(source_file, source)
  site = OpenStruct.new(source: root, config: { "scholar" => { "source" => "/_bibliography/", "bibliography" => "papers.bib" } }, data: { "publication_previews" => metadata })
  generated = File.join(root, PublicationPreviews::GENERATED_SOURCE, PublicationPreviews::GENERATED_BIBLIOGRAPHY)
  PublicationPreviews.prepare(site)
  generated_mtime = File.mtime(generated)
  PublicationPreviews.prepare(site)
  assert(File.read(source_file) == source, "Build mutated the source bibliography")
  assert(File.mtime(generated) == generated_mtime, "Unchanged metadata must not rewrite the generated bibliography")
  assert(File.read(generated).scan("publication-preview-credit").length == 1, "Watch rebuild duplicated credits")
  assert(site.config.dig("scholar", "source") == ".jekyll-cache/publication-previews", "Scholar source must stay repository-relative")
  coauthor_path = File.join(site.source, site.config.dig("scholar", "source").sub(%r{\A/}, ""), site.config.dig("scholar", "bibliography"))
  assert(File.file?(coauthor_path), "Generated path is incompatible with coauthor generator")
  synced = source.sub("Existing note", "Updated external note")
  File.write(source_file, synced)
  PublicationPreviews.prepare(site)
  assert(File.read(source_file) == synced && File.read(generated).include?("Updated external note"), "Fresh external sync was not respected")
  site.data["publication_previews"] = {}
  PublicationPreviews.prepare(site)
  assert(site.config.dig("scholar", "source") == "/_bibliography/", "Disabling previews must restore the source")
end

puts "Publication preview build integration checks passed."
