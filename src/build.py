#!/usr/bin/env python3
"""Inline brand SVGs, the FAQ, and JSON-LD into index.html.

Run from anywhere:  python3 src/build.py
"""
from __future__ import annotations

import hashlib
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = Path(__file__).resolve().parent


def frag(name: str, cls: str | None = None) -> str:
    raw = (ROOT / "brand" / name).read_text()
    raw = re.sub(r'\s(?:width|height)="[\d.]+"', "", raw, count=2)
    attrs = ' aria-hidden="true" focusable="false"'
    if cls:
        attrs += f' class="{cls}"'
    return raw.replace("<svg ", "<svg" + attrs + " ", 1)


def main() -> None:
    page = (SRC / "page.html").read_text()
    faq = json.loads((SRC / "faq.json").read_text())
    prices = json.loads((SRC / "prices.json").read_text())
    drop_price = prices["drop"]
    run_price = prices["run"]
    season_price = prices["season"]
    items = "\n".join(
        "      <details>"
        f'<summary><h3 class="q">{html.escape(q)}</h3>'
        '<span class="pm" aria-hidden="true">+</span></summary>'
        f'<div class="ans"><p>{html.escape(a)}</p></div></details>'
        for q, a in faq
    )
    def money_offer(name, description, url, price_obj, monthly=False):
        node = {
            "@type": "Offer",
            "name": name,
            "description": description,
            "url": url,
        }
        if monthly:
            node["priceSpecification"] = {
                "@type": "UnitPriceSpecification",
                "price": str(price_obj["amount"]),
                "priceCurrency": "USD",
                "unitText": "MONTH",
            }
        else:
            node["price"] = str(price_obj["amount"])
            node["priceCurrency"] = "USD"
        return node

    studio_id = "https://hellyeah.studio/#studio"
    person_id = "https://hellyeah.studio/#dustin-bauman"
    website_id = "https://hellyeah.studio/#website"
    page_id = "https://hellyeah.studio/#webpage"
    video_id = "https://hellyeah.studio/#one-scoop"
    # One Scoop master, probed from media/one-scoop-1080x1920.mp4:
    # 1080×1918, 26.9s, no audio track. uploadDate is the commit that
    # landed the flagship file in this repo (2026-11-23), not a guess.
    graph = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebSite",
                "@id": website_id,
                "url": "https://hellyeah.studio/",
                "name": "Hell Yeah Studio",
                "description": "AI product video and video ads for DTC and ecommerce brands.",
                "inLanguage": "en",
                "publisher": {"@id": studio_id},
            },
            {
                "@type": "WebPage",
                "@id": page_id,
                "url": "https://hellyeah.studio/",
                "name": "AI Product Video & Ads for DTC Brands | Hell Yeah Studio",
                "description": "Hell Yeah Studio makes AI product video and video ads for DTC and ecommerce brands. No-shoot commercials for Meta, TikTok, and Reels.",
                "isPartOf": {"@id": website_id},
                "about": {"@id": studio_id},
                "primaryImageOfPage": {
                    "@type": "ImageObject",
                    "url": "https://hellyeah.studio/og-image.png",
                    "width": 1200,
                    "height": 630,
                },
                "video": {"@id": video_id},
                "inLanguage": "en",
            },
            {
                "@type": ["ProfessionalService", "Organization"],
                "@id": studio_id,
                "name": "Hell Yeah Studio",
                "url": "https://hellyeah.studio/",
                "logo": "https://hellyeah.studio/apple-touch-icon.png",
                "image": "https://hellyeah.studio/og-image.png",
                "email": "hello@hellyeah.studio",
                "slogan": "AI product video that gets a hell yeah.",
                "foundingDate": "2026",
                "founder": {"@id": person_id},
                "description": "Hell Yeah Studio is Dustin Bauman’s AI product video studio in Tulsa, Oklahoma. Hero films and cutdowns for DTC and ecommerce brands, for organic, Meta, TikTok, and Reels. No crew. No shoot.",
                "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "Tulsa",
                    "addressRegion": "OK",
                    "addressCountry": "US",
                },
                "areaServed": "Worldwide",
                "knowsAbout": [
                    "AI product video",
                    "AI video ads",
                    "AI commercial production",
                    "DTC and ecommerce product commercials",
                    "Meta, TikTok, and Reels video ads",
                    "No-shoot product film",
                ],
                "hasOfferCatalog": {
                    "@type": "OfferCatalog",
                    "name": "AI product video and video ads",
                    "itemListElement": [
                        money_offer(
                            "The Drop",
                            "One 15–30 second AI product film, plus cutdowns in 9:16, 4:5, and 1:1 and a 6-second cut.",
                            "https://hellyeah.studio/#offer-drop",
                            drop_price,
                        ),
                        money_offer(
                            "The Run",
                            "Three AI product films a month, plus cutdowns for organic and paid, planned as a content calendar.",
                            "https://hellyeah.studio/#offer-run",
                            run_price,
                            monthly=True,
                        ),
                        money_offer(
                            "The Season",
                            "A 3-month AI video campaign around one idea: a launch film, a planned rollout, and cutdowns for every placement.",
                            "https://hellyeah.studio/#offer-season",
                            season_price,
                        ),
                    ],
                },
            },
            {
                "@type": "Person",
                "@id": person_id,
                "name": "Dustin Bauman",
                "jobTitle": "Founder",
                "url": "https://hellyeah.studio/#founder",
                "image": {
                    "@type": "ImageObject",
                    "url": "https://hellyeah.studio/media/founder.jpg",
                    "width": 1003,
                    "height": 1254,
                },
                "worksFor": {"@id": studio_id},
                "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "Tulsa",
                    "addressRegion": "OK",
                    "addressCountry": "US",
                },
                "description": "Florida-born founder of Hell Yeah Studio, Tulsa-made since 2026. Fifteen years in ecommerce, six in brand and web design, three wiring AI into how small teams work.",
            },
            {
                "@type": "VideoObject",
                "@id": video_id,
                "name": "One Scoop",
                "description": "Flagship AI product film for Hell Yeah Protein, Chocolate Fury. A dark gym, a black tub and shaker, a scoop caught in the air. No dialogue.",
                "thumbnailUrl": "https://hellyeah.studio/media/one-scoop-poster.jpg",
                "contentUrl": "https://hellyeah.studio/media/one-scoop-1080x1920.mp4",
                "uploadDate": "2026-11-23",
                "duration": "PT26.9S",
                "width": 1080,
                "height": 1918,
                "encodingFormat": "video/mp4",
                "inLanguage": "en",
                "publisher": {"@id": studio_id},
                "creator": {"@id": person_id},
            },
            {
                "@type": "FAQPage",
                "@id": "https://hellyeah.studio/#faq",
                "url": "https://hellyeah.studio/#faq",
                "isPartOf": {"@id": page_id},
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": q,
                        "acceptedAnswer": {"@type": "Answer", "text": a},
                    }
                    for q, a in faq
                ],
            },
        ],
    }
    payload = json.dumps(graph, ensure_ascii=False).replace("<", "\\u003c")
    json.loads(payload)
    ld = f'<script type="application/ld+json">{payload}</script>\n'
    page = (
        page.replace("{{LOGO}}", frag("_nav.svgfrag"))
        .replace("{{FOOT}}", frag("_foot.svgfrag"))
        .replace("{{I2B}}", frag("_i2b.svgfrag"))
        .replace("{{STAMP}}", frag("_stamp.svgfrag", "badge"))
        .replace("{{STAMPSM}}", frag("_stampsm.svgfrag"))
        .replace("{{FAQ}}", items)
        .replace("{{JSONLD}}", ld)
    )
    offer_tokens = {
        "DROP_PRICE": drop_price["display"],
        "DROP_CADENCE": drop_price["cadence"],
        "DROP_SPOKEN": drop_price["spoken"],
        "DROP_BUY": drop_price["buy"],
        "DROP_CTA": drop_price["cta"],
        "RUN_PRICE": run_price["display"],
        "RUN_CADENCE": run_price["cadence"],
        "RUN_SPOKEN": run_price["spoken"],
        "RUN_BUY": run_price["buy"],
        "RUN_CTA": run_price["cta"],
        "SEASON_PRICE": season_price["display"],
        "SEASON_CADENCE": season_price["cadence"],
        "SEASON_SPOKEN": season_price["spoken"],
        "SEASON_BUY": season_price["buy"],
        "SEASON_CTA": season_price["cta"],
    }
    for key, value in offer_tokens.items():
        page = page.replace("{{" + key + "}}", html.escape(value, quote=True))
    public_prices = {key: prices[key] for key in ("drop", "run", "season")}
    page = page.replace("{{PRICES}}", json.dumps(public_prices, ensure_ascii=False).replace("<", "\\u003c"))
    digest = hashlib.sha256()
    for rel in ("css/site.css", "css/pack.css", "js/config.js", "js/pack.js", "js/main.js"):
        digest.update((ROOT / rel).read_bytes())
    page = page.replace("{{ASSET_V}}", digest.hexdigest()[:12])
    leftover = re.findall(r"\{\{\w+\}\}", page)
    if leftover:
        raise SystemExit(f"unreplaced tokens: {leftover}")
    out = ROOT / "index.html"
    out.write_text(page)
    print(f"wrote {out.relative_to(ROOT)} ({len(page)} bytes)")


if __name__ == "__main__":
    main()
