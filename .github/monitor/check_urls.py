"""Check priority public SEO pages without Search Console or paid tools."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
import json
from pathlib import Path
from urllib.parse import urljoin, urlsplit, urldefrag
from urllib.request import Request, urlopen
from urllib.robotparser import RobotFileParser
import xml.etree.ElementTree as ET


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.canonical, self.links, self.directives = [], set(), []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "a" and attrs.get("href"):
            self.links.add(attrs["href"])
        if tag == "link" and "canonical" in (attrs.get("rel") or "").lower().split() and attrs.get("href"):
            self.canonical.append(attrs["href"])
        if tag == "meta" and (attrs.get("name") or "").lower() in {"robots", "googlebot"}:
            self.directives.extend((attrs.get("content") or "").lower().replace(",", " ").split())


def fetch(url):
    request = Request(url, headers={"User-Agent": "SEO-Pilot-Check/1.0"})
    with urlopen(request, timeout=12) as response:
        body = response.read(4_000_000).decode("utf-8", errors="replace")
        return response.geturl(), response.status, response.headers, body


def inspect(config):
    base = config["site"]
    origin = urlsplit(base).netloc
    sitemap_url = urljoin(base, "/sitemap.xml")
    failures, routes = [], {}
    try:
        _, _, _, xml = fetch(sitemap_url)
        sitemap = {node.text.strip() for node in ET.fromstring(xml).findall(".//{*}loc") if node.text}
    except (OSError, ET.ParseError) as error:
        sitemap = None
        failures.append({"url": sitemap_url, "issue": str(error)})
    robots_url = urljoin(base, "/robots.txt")
    robots = RobotFileParser()
    try:
        _, _, _, body = fetch(robots_url)
        robots.parse(body.splitlines())
    except OSError as error:
        robots = None
        failures.append({"url": robots_url, "issue": str(error)})

    for path, rule in config["pages"].items():
        url = urljoin(base, path)
        try:
            actual, status, headers, body = fetch(url)
            page = Page(body)
        except (OSError, ValueError) as error:
            failures.append({"url": url, "issue": str(error)})
            continue
        links = {urldefrag(urljoin(actual, href))[0] for href in page.links}
        routes[url] = links
        directives = page.directives + headers.get("X-Robots-Tag", "").lower().replace(",", " ").split()
        checks = {
            "response or redirect did not match": status != 200 or actual.rstrip("/") != url.rstrip("/"),
            "canonical is missing or points elsewhere": len(page.canonical) != 1 or urljoin(actual, page.canonical[0]).rstrip("/") != url.rstrip("/"),
            "page sends a noindex directive": "noindex" in directives or "none" in directives,
            "robots.txt disallows Googlebot": robots is not None and not robots.can_fetch("Googlebot", url),
            "page missing from sitemap": sitemap is not None and not any(value in sitemap for value in (url, url.rstrip("/")) if value),
        }
        for message, failed in checks.items():
            if failed:
                failures.append({"url": url, "issue": message})
        for target in rule.get("links", []):
            if urljoin(base, target) not in links:
                failures.append({"url": url, "issue": "expected link missing", "target": target})
        for target in rule.get("contact", []):
            if not any(href == target or href.startswith(target + "?") for href in page.links):
                failures.append({"url": url, "issue": "expected contact destination missing", "target": target})

    destinations = sorted({urlsplit(link)._replace(query="", fragment="").geturl()
                           for links in routes.values() for link in links
                           if urlsplit(link).scheme == "https" and urlsplit(link).netloc == origin
                           and link not in routes})

    def check_link(target):
        try:
            if fetch(target)[1] != 200:
                return target, "linked page did not return HTTP 200"
        except OSError as error:
            return target, str(error)
        return None

    with ThreadPoolExecutor(max_workers=6) as pool:
        for result in pool.map(check_link, destinations):
            if result:
                target, issue = result
                sources = sorted(url for url, links in routes.items() if
                                 any(urlsplit(link)._replace(query="", fragment="").geturl() == target for link in links))
                failures.append({"url": target, "issue": issue, "linked_from": sources})
    return {"site": base, "priority_pages": len(routes), "linked_pages": len(destinations), "issues": failures}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("site", choices=["recruitment", "sourceloom"])
    args = parser.parse_args()
    config = json.loads(Path(__file__).with_name("sites.json").read_text(encoding="utf-8-sig"))
    result = inspect(config[args.site])
    print(json.dumps(result, ensure_ascii=True))
    raise SystemExit(1 if result["issues"] else 0)
