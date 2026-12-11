# 2econd-Chance

Static website for 2econd Chance Mortgages in Ontario. Serve the repository root with `python3 -m http.server 3000` for local development. The site uses plain HTML and CSS, with no runtime package dependencies.

## Content and search metadata

Edit the visible content in `index.html` and set the public website URL and verified business details in `site.json`. The canonical URL is https://www.2econdchance.ca/. The agent and brokerage details are configured. Provide a public phone number or email address in site.json when available. Mortgage broker services are described using the Schema.org FinancialService, Service and serviceType terms.

Run `python3 scripts/metadata.py` after editing or adding a public HTML page. It refreshes sitemap.xml, llms.txt, robots.txt and any HTML metadata blocks. Use `python3 scripts/metadata.py --check` to check for stale generated files. Add an HTML description and title to each page. Use sections with unique IDs and native details / summary pairs for FAQs. Set `noindex` on pages that should be excluded from the sitemap and AI summary. The custom 404 is excluded by default. Configure your host to serve it with HTTP status 404.

On pushes to main, the metadata workflow also regenerates and commits changed outputs. It needs GitHub Actions permission to write to main. The generator uses the latest source commit date for sitemap entries, or today's Ontario date when relevant files are locally changed. If deploying with GitHub Pages, run generation before uploading the Pages artifact in the deployment workflow so the deployed copy includes the refreshed files.
