#!/usr/bin/env python3
"""Refresh crawl files and structured data from the public HTML and site settings."""

import argparse
import json
import re
import subprocess
from datetime import datetime
from html import escape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import quote, urljoin, urlsplit
from xml.etree import ElementTree as ET
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
SETTINGS = ROOT / "site.json"
TODAY = datetime.now(ZoneInfo("America/Toronto")).date().isoformat()


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.description = ""
        self.title = ""
        self.main = False
        self.noindex = False
        self.section = ""
        self.sections = {}
        self.faqs = []
        self.details = None
        self.capture = None
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "meta":
            if attrs.get("name") == "description":
                self.description = attrs.get("content", "")
            if attrs.get("name") == "robots":
                self.noindex = "noindex" in attrs.get("content", "").lower()
        if tag == "main":
            self.main = True
        if self.main and tag == "section":
            self.section = attrs.get("id", "")
        if self.main and tag == "details":
            self.details = {"summary": [], "p": []}
        if tag == "title" or self.main and tag in {"h1", "h2", "h3", "p", "li", "summary"}:
            self.capture = (tag, [])

    def handle_data(self, data):
        if self.capture:
            self.capture[1].append(data)

    def handle_endtag(self, tag):
        if self.capture and self.capture[0] == tag:
            value = " ".join("".join(self.capture[1]).split())
            self.capture = None
            if tag == "title":
                self.title = value
            elif self.details is not None and tag in self.details:
                self.details[tag].append(value)
            elif value:
                self.sections.setdefault(self.section, []).append((tag, value))
        if tag == "details" and self.details is not None:
            question = " ".join(self.details["summary"])
            answer = " ".join(self.details["p"])
            if question and answer:
                self.faqs.append((question, answer))
            self.details = None
        if tag == "section":
            self.section = ""
        if tag == "main":
            self.main = False


def replace_block(html, name, content):
    pattern = rf"(<!-- {name}:start -->).*?(<!-- {name}:end -->)"
    return re.sub(pattern, lambda m: f"{m[1]}\n{content}\n  {m[2]}", html, flags=re.S)


def git(*args):
    return subprocess.check_output(["git", *args], cwd=ROOT, text=True).strip()


def last_modified(path):
    source = path.relative_to(ROOT).as_posix()
    if git("status", "--porcelain", "--", source, SETTINGS.name):
        return TODAY
    timestamp = git("log", "-1", "--format=%ct", "--invert-grep",
                    "--grep=^Refresh search metadata$", "--", source, SETTINGS.name)
    return datetime.fromtimestamp(int(timestamp), ZoneInfo("America/Toronto")).date().isoformat() if timestamp else TODAY


def contact_content(settings):
    lines = []
    if settings["broker_name"]:
        lines.append(f'<h3>{escape(settings["broker_name"])}</h3>')
        role = settings["broker_title"]
        licence = settings["broker_licence"]
        credentials = " · ".join(filter(None, (role, f"Licence #{licence}" if licence else "")))
        if credentials:
            lines.append(f"<p>{escape(credentials)}</p>")
    for key in ("brokerage_name", "brokerage_licence"):
        if settings[key]:
            prefix = "Brokerage Licence #" if key == "brokerage_licence" else ""
            lines.append(f"<p>{prefix}{escape(settings[key])}</p>")
    for key, scheme in (("email", "mailto"), ("phone", "tel")):
        if settings[key]:
            value = settings[key]
            target = re.sub(r"[^+0-9]", "", value) if key == "phone" else value
            lines.append(f'<p><a href="{scheme}:{escape(target)}">{escape(value)}</a></p>')
    if not settings["email"] and not settings["phone"]:
        lines.append("<p>Public phone and email details will be posted here.</p>")
    return "\n        ".join(lines)


def schema(settings, page, base):
    business = {
        "@type": "FinancialService",
        "@id": base + "#business",
        "name": settings["business_name"],
        "url": base,
        "description": page.description,
        "areaServed": {"@type": "AdministrativeArea", "name": "Ontario, Canada"},
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Ontario mortgage options",
            "itemListElement": [
                {"@type": "Offer", "itemOffered": {"@type": "Service", "name": value,
                                                  "serviceType": "Mortgage broker services"}}
                for tag, value in page.sections.get("options", []) if tag == "h3"
            ],
        },
    }
    graph = [business]
    if settings["brokerage_name"]:
        brokerage = {"@type": "Organization", "@id": base + "#brokerage",
                     "name": settings["brokerage_name"]}
        if settings["brokerage_licence"]:
            brokerage["identifier"] = {"@type": "PropertyValue", "propertyID": "Brokerage licence",
                                       "value": settings["brokerage_licence"]}
        graph.append(brokerage)
    if settings["broker_name"]:
        person = {"@type": "Person", "@id": base + "#broker", "name": settings["broker_name"],
                  "jobTitle": settings["broker_title"]}
        if settings["brokerage_name"]:
            person["worksFor"] = {"@id": base + "#brokerage"}
        if settings["broker_licence"]:
            person["identifier"] = {"@type": "PropertyValue", "propertyID": "Mortgage agent licence",
                                    "value": settings["broker_licence"]}
        graph.append(person)
    for field, prop in (("email", "email"), ("phone", "telephone")):
        if settings[field]:
            business[prop] = settings[field]
    if page.faqs:
        graph.append({
            "@type": "FAQPage",
            "@id": base + "#faq",
            "about": {"@id": business["@id"]},
            "mainEntity": [
                {"@type": "Question", "name": question,
                 "acceptedAnswer": {"@type": "Answer", "text": answer}}
                for question, answer in page.faqs
            ],
        })
    return json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False, indent=2).replace("<", "\\u003c")


def metadata(page, url, base, settings, home):
    image = urljoin(base, "assets/social.jpg")
    fields = {
        "og:type": "website", "og:locale": "en_CA", "og:site_name": settings["business_name"],
        "og:title": page.title, "og:description": page.description, "og:url": url,
        "og:image": image, "og:image:width": "1200", "og:image:height": "630",
        "og:image:alt": "Front entrance of an Ontario home",
        "twitter:card": "summary_large_image", "twitter:title": page.title,
        "twitter:description": page.description, "twitter:image": image,
        "twitter:image:alt": "Front entrance of an Ontario home",
    }
    lines = [f'<link rel="canonical" href="{escape(url)}">']
    lines.extend(f'<meta {"property" if key.startswith("og:") else "name"}="{key}" content="{escape(value)}">'
                 for key, value in fields.items())
    if home:
        lines.append(f'<script type="application/ld+json">\n{schema(settings, page, base)}\n  </script>')
    return "  " + "\n  ".join(lines)


def generate(settings, paths):
    base = settings["base_url"]
    parts = urlsplit(base)
    if parts.scheme != "https" or not parts.hostname or parts.query or parts.fragment or not base.endswith("/"):
        raise ValueError("site.json base_url must be an absolute HTTPS URL ending in /")
    sitemap = ET.Element("urlset", xmlns="http://www.sitemaps.org/schemas/sitemap/0.9")
    home = Page((ROOT / "index.html").read_text())
    llms = [f'# {settings["business_name"]}', "", f"> {home.description}"]
    for relative in paths:
        path = ROOT / relative
        html = path.read_text()
        home_page = relative == "index.html"
        if home_page:
            html = replace_block(html, "contact", "        " + contact_content(settings))
        route = relative.removesuffix("index.html") if relative.endswith("/index.html") or home_page else relative
        url = urljoin(base, quote(route))
        page = Page(html)
        if relative == "404.html":
            assets = f'  <link rel="icon" href="{escape(urlsplit(urljoin(base, "assets/favicon.png")).path)}">\n'
            assets += f'  <link rel="stylesheet" href="{escape(urlsplit(urljoin(base, "assets/site.css")).path)}">'
            html = replace_block(html, "home", f'    <a class="button" href="{escape(parts.path)}">Return to home</a>')
        else:
            assets = ""
        if "<!-- metadata:start -->" in html:
            html = replace_block(html, "metadata", "\n".join(filter(None, (assets, metadata(page, url, base, settings, home_page)))))
        yield path, html
        if page.noindex:
            continue
        entry = ET.SubElement(sitemap, "url")
        ET.SubElement(entry, "loc").text = url
        ET.SubElement(entry, "lastmod").text = last_modified(path)
        llms.extend(("", f"## [{page.title}]({url})"))
        for section, content in page.sections.items():
            if section:
                llms.append(f"\n[View section]({url}#{section})")
            for tag, value in content:
                llms.append(f"### {value}" if tag.startswith("h") else value)
        for question, answer in page.faqs:
            llms.extend(("", f"### {question}", answer))
    ET.indent(sitemap)
    yield ROOT / "sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n' + ET.tostring(sitemap, encoding="unicode") + "\n"
    crawlers = ("*", "Googlebot", "GPTBot", "OAI-SearchBot", "ClaudeBot", "Claude-SearchBot", "PerplexityBot")
    yield ROOT / "robots.txt", "\n".join(f"User-agent: {bot}\nAllow: /\n" for bot in crawlers) + f"\nSitemap: {urljoin(base, 'sitemap.xml')}\n"
    yield ROOT / "llms.txt", "\n".join(llms) + "\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    settings = json.loads(SETTINGS.read_text())
    candidates = git("ls-files", "-z", "--cached", "--others", "--exclude-standard", "--", "*.html")
    paths = sorted(path for path in set(candidates.split("\0")) if path and (ROOT / path).is_file())
    changes = []
    for path, contents in generate(settings, paths):
        if not path.exists() or path.read_text() != contents:
            changes.append(path.relative_to(ROOT).as_posix())
            if not args.check:
                path.write_text(contents)
    if args.check and changes:
        parser.exit(1, f"Run python3 scripts/metadata.py to refresh {', '.join(changes)}\n")


if __name__ == "__main__":
    main()
