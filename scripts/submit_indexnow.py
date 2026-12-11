#!/usr/bin/env python3
"""Push all URLs from sitemap.xml to Bing / DuckDuckGo / Yandex / Naver via IndexNow."""
from __future__ import annotations

import json
import sys
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

HOST = "scrates1.github.io"
KEY = "8f4c2e9a1d7b46039c5e2a8f1b6d3e74"
KEY_LOCATION = f"https://{HOST}/{KEY}.txt"
LIVE_SITEMAP = f"https://{HOST}/sitemap.xml"
INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow"


def load_sitemap_xml(local_path: Path | None) -> str:
    if local_path and local_path.is_file():
        return local_path.read_text(encoding="utf-8")
    with urllib.request.urlopen(LIVE_SITEMAP, timeout=15) as resp:
        return resp.read().decode("utf-8")


def extract_urls(xml_text: str) -> list[str]:
    root = ET.fromstring(xml_text)
    ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    urls = [el.text.strip() for el in root.findall(".//sm:loc", ns) if el.text]
    return sorted(set(urls))


def main() -> int:
    local_arg = Path(sys.argv[1]) if len(sys.argv) > 1 else None
    xml_text = load_sitemap_xml(local_arg)
    urls = extract_urls(xml_text)
    if not urls:
        print("[indexnow] No URLs found in sitemap.xml", file=sys.stderr)
        return 1

    payload = {
        "host": HOST,
        "key": KEY,
        "keyLocation": KEY_LOCATION,
        "urlList": urls,
    }
    req = urllib.request.Request(
        INDEXNOW_ENDPOINT,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        code = resp.getcode()
    print(f"[indexnow] Submitted {len(urls)} URL(s) from sitemap.xml -> HTTP {code}")
    return 0 if code in (200, 202) else 1


if __name__ == "__main__":
    sys.exit(main())
