# frozen_string_literal: true

# Site-owned publication metadata is joined to the externally maintained BibTeX
# during every build. The source bibliography is never rewritten.
require "bibtex"
require "cgi"
require "fileutils"
require "nokogiri"
require "tempfile"
require "uri"

module PublicationPreviews
  class Error < StandardError; end

  GENERATED_SOURCE = ".jekyll-cache/publication-previews"
  GENERATED_BIBLIOGRAPHY = "papers.bib"
  IMAGE_DIRECTORY = "assets/img/publication_preview"
  REQUIRED_FIELDS = %w[title file figure credit copyright source_url license license_url changes alt].freeze

  module_function

  def normalize_doi(value)
    URI::DEFAULT_PARSER.unescape(value.to_s.strip.delete("{}"))
       .sub(%r{\Ahttps?://(?:dx\.)?doi\.org/}i, "")
       .sub(/\Adoi:\s*/i, "")
       .strip.downcase
  end

  def validate_record!(key, record, root)
    raise Error, "#{key}: preview metadata must be a mapping" unless record.is_a?(Hash)

    REQUIRED_FIELDS.each do |field|
      next if record[field].is_a?(String) && !record[field].strip.empty?

      raise Error, "#{key}: missing or empty #{field}"
    end
    unless record["file"].match?(/\A[[:alnum:]][[:alnum:]._-]*\.(?:jpe?g|png|webp|gif)\z/i)
      raise Error, "#{key}: file must be an image basename inside #{IMAGE_DIRECTORY}"
    end
    %w[source_url license_url].each do |field|
      uri = URI.parse(record[field])
      raise Error, "#{key}: #{field} must be an HTTP(S) URL" unless %w[http https].include?(uri.scheme) && uri.host
    rescue URI::InvalidURIError
      raise Error, "#{key}: invalid #{field} URL"
    end
    image = File.join(root, IMAGE_DIRECTORY, record["file"])
    raise Error, "#{key}: preview image not found: #{image}" unless File.file?(image)
  end

  def resolve_entry!(key, record, entries, doi_index)
    by_key = entries[key]
    doi = normalize_doi(record["doi"])
    doi_matches = doi.empty? ? [] : doi_index.fetch(doi, [])
    raise Error, "#{key}: DOI #{doi} matches multiple bibliography entries" if doi_matches.length > 1

    by_doi = doi_matches.first
    if by_key && by_doi && by_key.key != by_doi.key
      raise Error, "#{key}: BibTeX key and DOI identify different publications"
    end
    if by_key && !doi.empty?
      source_doi = normalize_doi(by_key[:doi])
      if !source_doi.empty? && source_doi != doi
        raise Error, "#{key}: metadata DOI conflicts with the bibliography DOI #{source_doi}"
      end
    end
    by_doi || by_key || raise(Error, "#{key}: no bibliography entry matches its DOI or BibTeX key")
  end

  def credit_html(record)
    escape = ->(value) { CGI.escapeHTML(value.to_s) }
    changes = record["display_changes"] || (record["changes"].match?(/\ANone\b/i) ? "Reproduced without changes." : record["changes"])
    copyright = record["copyright"].sub(/[.\s]+\z/, "")
    repository_credit = record["repository_credit"] ? " #{escape.call(record["repository_credit"])}" : ""
    %(<small class="publication-preview-credit">#{escape.call(record["figure"])} from ) +
      %(<a href="#{escape.call(record["source_url"])}">#{escape.call(record["credit"])}</a>. ) +
      %(#{escape.call(copyright)}. ) +
      %(<a href="#{escape.call(record["license_url"])}">#{escape.call(record["license"])}</a>. ) +
      %(#{escape.call(changes)}#{repository_credit}</small>)
  end

  def enrich(source, metadata, root:)
    raise Error, "publication_previews.yml must contain a mapping keyed by BibTeX key" unless metadata.is_a?(Hash)

    bibliography = BibTeX.parse(source)
    raise Error, "Cannot parse source bibliography: #{bibliography.errors.first}" unless bibliography.errors.empty?

    entries = bibliography.entries.transform_keys(&:to_s)
    doi_index = Hash.new { |hash, doi| hash[doi] = [] }
    entries.each_value do |entry|
      doi = normalize_doi(entry[:doi])
      doi_index[doi] << entry unless doi.empty?
    end
    matched = {}
    metadata.each do |key, record|
      key = key.to_s
      validate_record!(key, record, root)
      entry = resolve_entry!(key, record, entries, doi_index)
      if matched.key?(entry.key)
        raise Error, "#{key}: publication already has preview metadata under #{matched[entry.key]}"
      end

      matched[entry.key] = key
      entry[:preview] = record["file"]
      note = entry[:note].to_s.strip
      entry[:note] = [note, credit_html(record)].reject(&:empty?).join("<br>")
    end
    [bibliography.to_s, matched.keys]
  end

  def source_path(site, scholar)
    source = scholar.fetch("source", "_bibliography")
    directory = source.start_with?("/") && File.directory?(source) ? source : File.join(site.source, source)
    filename = scholar.fetch("bibliography", "papers.bib")
    if filename.match?(/[\*?\[\]{}]/)
      raise Error, "Publication preview enrichment requires a single scholar.bibliography file"
    end
    filename.start_with?("/") && File.file?(filename) ? filename : File.join(directory, filename)
  end

  def write_if_changed(path, content)
    return if File.file?(path) && File.binread(path) == content.b

    FileUtils.mkdir_p(File.dirname(path))
    Tempfile.create(["publication-previews-", ".bib"], File.dirname(path)) do |file|
      file.write(content)
      file.close
      File.rename(file.path, path)
    end
  end

  def prepare(site)
    scholar = site.config["scholar"] ||= {}
    original = site.instance_variable_get(:@publication_previews_original_scholar)
    if original.nil? || scholar["source"] != GENERATED_SOURCE || scholar["bibliography"] != GENERATED_BIBLIOGRAPHY
      original = scholar.slice("source", "bibliography")
      site.instance_variable_set(:@publication_previews_original_scholar, original)
    end
    metadata = site.data["publication_previews"]
    if metadata.nil? || metadata == {}
      scholar.delete("source")
      scholar.delete("bibliography")
      scholar.merge!(original)
      site.data["publication_preview_matches"] = []
      return
    end

    path = source_path(site, original)
    output, matches = enrich(File.read(path), metadata, root: site.source)
    write_if_changed(File.join(site.source, GENERATED_SOURCE, GENERATED_BIBLIOGRAPHY), output)
    scholar["source"] = GENERATED_SOURCE
    scholar["bibliography"] = GENERATED_BIBLIOGRAPHY
    site.data["publication_preview_matches"] = matches
    Jekyll.logger.info("Publication previews:", "matched #{matches.length} selected publications") if defined?(Jekyll.logger)
  rescue Error, Errno::ENOENT => error
    raise Jekyll::Errors::FatalException, "Publication previews: #{error.message}" if defined?(Jekyll::Errors::FatalException)

    raise
  end

  # Keep the native bibliography layout while supplying this site's descriptive
  # alt text and deferring full-resolution figures until their entries are near
  # the viewport. Intrinsic dimensions reserve the correct image proportions.
  def decorate_previews(page)
    return unless page.output.include?("publication-preview-credit")

    metadata = page.site.data["publication_previews"] || {}
    by_file = metadata.values.to_h { |record| [record["file"], record] }
    document = Nokogiri::HTML.parse(page.output)
    document.css("img.preview").each do |image|
      path = URI.parse(image["src"].to_s).path.to_s
      next unless path.include?("/#{IMAGE_DIRECTORY}/")

      record = by_file[File.basename(path)]
      next unless record

      image["alt"] = record["alt"]
      image["loading"] = "lazy"
      image["decoding"] = "async"
      %w[width height].each do |dimension|
        value = record[dimension]
        image[dimension] = value.to_s if value.is_a?(Integer) && value.positive?
      end
    end
    page.output = document.to_html
  end
end

Jekyll::Hooks.register :site, :post_read do |site|
  PublicationPreviews.prepare(site)
end if defined?(Jekyll::Hooks)

Jekyll::Hooks.register :pages, :post_render do |page|
  PublicationPreviews.decorate_previews(page)
end if defined?(Jekyll::Hooks)
