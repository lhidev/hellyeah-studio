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
    org = {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "@id": "https://hellyeah.studio/#studio",
        "name": "Hell Yeah Studio",
        "url": "https://hellyeah.studio/",
        "logo": "https://hellyeah.studio/apple-touch-icon.png",
        "image": "https://hellyeah.studio/og-image.png",
        "email": "hello@hellyeah.studio",
        "founder": {"@type": "Person", "name": "Dustin Bauman"},
        "description": "AI product video and video ads for DTC brands: larger-than-life hero films and cutdowns for organic social, Meta and TikTok, made in Higgsfield.",
        "areaServed": "Worldwide",
        "knowsAbout": [
            "AI product video",
            "AI video ads",
            "AI commercial production",
            "Product video for DTC brands",
        ],
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Hell Yeah Studio offers",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "name": "The Drop",
                    "description": "One 15–30 second AI hero product film plus cutdowns",
                    "price": str(drop_price["amount"]),
                    "priceCurrency": "USD",
                },
                {
                    "@type": "Offer",
                    "name": "The Run",
                    "description": "Three AI hero product films per month plus cutdowns, planned as a content calendar",
                    "priceSpecification": {
                        "@type": "UnitPriceSpecification",
                        "price": str(run_price["amount"]),
                        "priceCurrency": "USD",
                        "unitText": "MONTH",
                    },
                },
                {
                    "@type": "Offer",
                    "name": "The Season",
                    "description": "A 3-month AI video campaign around one concept: launch film, rollout and cutdowns",
                    "price": str(season_price["amount"]),
                    "priceCurrency": "USD",
                },
            ],
        },
    }
    fq = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": q,
                "acceptedAnswer": {"@type": "Answer", "text": a},
            }
            for q, a in faq
        ],
    }
    ld = "".join(
        f'<script type="application/ld+json">{json.dumps(obj, ensure_ascii=False)}</script>\n'
        for obj in (org, fq)
    )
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
