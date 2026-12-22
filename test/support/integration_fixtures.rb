# frozen_string_literal: true

require "jekyll"

# Loaded explicitly by integration tests, never by a normal site build. Test
# pages use the site's real layouts and plugins without adding public demo posts.
Jekyll::Hooks.register :site, :post_read do |site|
  group = site.config["integration_fixture"]
  next unless group

  unless %w[comments distill].include?(group)
    raise Jekyll::Errors::FatalException, "Unknown integration fixture group: #{group}"
  end

  directory = File.join("test", "fixtures", group)
  Dir.glob(File.join(site.source, directory, "*.md")).sort.each do |path|
    site.pages << Jekyll::Page.new(site, site.source, directory, File.basename(path))
  end
end
