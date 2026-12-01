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
    heck_price = prices["heck"]
    hell_price = prices["hell"]
    # offerEnds is the only date. Change it in src/prices.json, then rebuild.
    offer_ends_iso = prices["offerEnds"]
    offer_year, offer_month, offer_day = (int(part) for part in offer_ends_iso.split("-"))
    offer_ends_display = (
        "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()[offer_month - 1]
        + f" {offer_day}, {offer_year}"
    )
    def _faq_item(q, a):
        return (
            "<details>"
            f'<summary><h3 class="q">{html.escape(q)}</h3>'
            '<span class="pm" aria-hidden="true">+</span></summary>'
            f'<div class="ans"><p>{html.escape(a)}</p></div></details>'
        )
    faq = [
        [q, a.replace("{{OFFER_ENDS}}", offer_ends_display)]
        for q, a in faq
    ]
    _half = (len(faq) + 1) // 2
    _col1 = "\n".join(_faq_item(q, a) for q, a in faq[:_half])
    _col2 = "\n".join(_faq_item(q, a) for q, a in faq[_half:])
    items = f'<div class="faq-col">{_col1}</div><div class="faq-col">{_col2}</div>'
    def money_offer(name, description, url, price_obj):
        return {
            "@type": "Offer",
            "name": name,
            "description": description,
            "url": url,
            "price": str(price_obj["amount"]),
            "priceCurrency": "USD",
        }

    studio_id = "https://hellyeah.studio/#studio"
    person_id = "https://hellyeah.studio/#dustin-bauman"
    website_id = "https://hellyeah.studio/#website"
    page_id = "https://hellyeah.studio/#webpage"
    video_id = "https://hellyeah.studio/#one-scoop"
    light_id = "https://hellyeah.studio/#last-light"
    coffee_id = "https://hellyeah.studio/#hell-yeah-coffee"
    sauce_id = "https://hellyeah.studio/#hot-sauce"
    # Hell Yeah Coffee master, probed from media/hell-yeah-coffee-1080x1920.mp4:
    # 1080×1920, 34.005s, 24fps, AAC. Published duration stays PT34S.
    # uploadDate is 2026-11-26. This is the v14.7 final cut, with the
    # final voiceover. Keep the filenames. Do not version them.
    # One Scoop master, probed from media/one-scoop-1080x1920.mp4:
    # 1080×1918, 26.9s, no audio track. uploadDate is the commit that
    # landed the flagship file in this repo (2026-11-23), not a guess.
    # Last Light master, probed from media/last-light-1080x1920.mp4:
    # 1080×1920, 37.418s, 24fps, AAC audio. Duration is published as
    # PT37S. uploadDate is the day the file landed (2026-11-25).
    # Hell Yeah Hot Sauce master, probed from media/hot-sauce-1080x1920.mp4:
    # 1080×1920, 7.291667s, 24fps, no audio. Duration is one decimal,
    # same as One Scoop. uploadDate is the day the file landed (2026-11-24).
    graph = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebSite",
                "@id": website_id,
                "url": "https://hellyeah.studio/",
                "name": "Hell Yeah Studio",
                "description": "Creative department for product brands, video first. Hero videos, cutdowns and stills every month, from $1,500/mo. Free brand read. No call.",
                "inLanguage": "en",
                "publisher": {"@id": studio_id},
            },
            {
                "@type": "WebPage",
                "@id": page_id,
                "url": "https://hellyeah.studio/",
                "name": "Creative department for product brands | Hell Yeah Studio",
                "description": "Creative department for product brands, video first. Hero videos, cutdowns and stills every month, from $1,500/mo. Free brand read. No call.",
                "isPartOf": {"@id": website_id},
                "about": {"@id": studio_id},
                "primaryImageOfPage": {
                    "@type": "ImageObject",
                    "url": "https://hellyeah.studio/og-image.png",
                    "width": 1200,
                    "height": 630,
                },
                "video": [{"@id": coffee_id}, {"@id": video_id}, {"@id": light_id}],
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
                "slogan": "Your creative department. Video first.",
                "foundingDate": "2026",
                "founder": {"@id": person_id},
                "description": "Hell Yeah Studio is Dustin Bauman’s creative department for product brands, in Tulsa. Video first: hero videos, cutdowns and stills every month. Social posts and email on HELL YEAH. No crew. No shoot.",
                "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "Tulsa",
                    "addressRegion": "OK",
                    "addressCountry": "US",
                },
                "areaServed": "Worldwide",
                "knowsAbout": [
                    "Product hero videos",
                    "Video ad cutdowns",
                    "Ecommerce product stills",
                    "Shopify product page creative",
                    "Social content for product brands",
                    "Email campaign creative",
                    "DTC and ecommerce product commercials",
                    "No-shoot product film",
                ],
                "hasOfferCatalog": {
                    "@type": "OfferCatalog",
                    "name": "Monthly creative plans for product brands",
                    "itemListElement": [
                        money_offer(
                            "Heck Yeah",
                            "Standard $1,500 a month, 3-month minimum. Through "
                            + offer_ends_display
                            + ", $2,250 for 3 months paid upfront (was $4,500). 1 hero video up to 30 seconds, 4 cutdowns (9:16, 1:1, 16:9, 6-second bumper), and 6 ecommerce stills.",
                            "https://hellyeah.studio/#offer-heck",
                            {"amount": heck_price["upfront"]},
                        ),
                        money_offer(
                            "Hell Yeah",
                            "Standard $3,500 a month, 3-month minimum. Through "
                            + offer_ends_display
                            + ", $5,250 for 3 months paid upfront (was $10,500). 2 hero videos up to 60 seconds each with 3 opening hooks per video, 8 cutdowns including a 6-second bumper, 12 premium stills, 8 premium social posts, and 2 email campaigns.",
                            "https://hellyeah.studio/#offer-hell",
                            {"amount": hell_price["upfront"]},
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
                "@id": coffee_id,
                "name": "Hell Yeah Coffee: But Wait, There's More",
                "description": "Hell Yeah Coffee infomercial, But Wait, There's More. A soaked man in a wrecked kitchen, a pitchman in a teal suit with the black Hell Yeah mug, a house with a hole in the roof, then the coffee bag and the 1-800 end card. With sound.",
                "thumbnailUrl": "https://hellyeah.studio/media/hell-yeah-coffee-poster.jpg",
                "contentUrl": "https://hellyeah.studio/media/hell-yeah-coffee-1080x1920.mp4",
                "uploadDate": "2026-11-26",
                "duration": "PT34S",
                "width": 1080,
                "height": 1920,
                "encodingFormat": "video/mp4",
                "inLanguage": "en",
                "publisher": {"@id": studio_id},
                "creator": {"@id": person_id},
            },
            {
                "@type": "VideoObject",
                "@id": video_id,
                "name": "One Scoop",
                "description": "Studio film for Hell Yeah Protein, Chocolate Fury. A dark gym, a black tub and shaker, a scoop caught in the air. Spec, not a client job. No dialogue.",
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
                "@type": "VideoObject",
                "@id": light_id,
                "name": "Hell Yeah Hot Sauce: Last Light",
                "description": "Studio spec for Hell Yeah Hot Sauce, not a client job. People look up at a dying red sun, Earth hangs in orbit, astronauts open a containment case on the glowing bottle, the sun flares, a face smiles, and the film ends on the packshot and the Hell Yeah wordmark. With sound.",
                "thumbnailUrl": "https://hellyeah.studio/media/last-light-poster.jpg",
                "contentUrl": "https://hellyeah.studio/media/last-light-1080x1920.mp4",
                "uploadDate": "2026-11-25",
                "duration": "PT37S",
                "width": 1080,
                "height": 1920,
                "encodingFormat": "video/mp4",
                "inLanguage": "en",
                "publisher": {"@id": studio_id},
                "creator": {"@id": person_id},
            },
            {
                "@type": "VideoObject",
                "@id": sauce_id,
                "name": "Hell Yeah Hot Sauce",
                "description": "Studio spec product film. A glass hot sauce bottle in a black void while a red sauce ribbon spirals with garlic cloves, red chilies, and red onion slices, then a glowing packshot of the bottle. Not a client job. No dialogue.",
                "thumbnailUrl": "https://hellyeah.studio/media/hot-sauce-poster.jpg",
                "contentUrl": "https://hellyeah.studio/media/hot-sauce-1080x1920.mp4",
                "uploadDate": "2026-11-24",
                "duration": "PT7.3S",
                "width": 1080,
                "height": 1920,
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
    css_text = (ROOT / "css" / "site.css").read_text()
    critical_match = re.search(r"/\* @critical \*/\s*(.*?)\s*/\* @endcritical \*/", css_text, re.S)
    if not critical_match:
        raise SystemExit("critical css markers missing in css/site.css")
    # Inlined CSS resolves against the document, not css/site.css.
    critical_css = critical_match.group(1).replace('url("../', 'url("')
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
        .replace("{{CRITICAL}}", critical_css)
    )
    offer_tokens = {
        "OFFER_ENDS": offer_ends_display,
        "HECK_UPFRONT": heck_price["display"],
        "HECK_WAS": heck_price["fullDisplay"],
        "HECK_MONTHLY": heck_price["monthlyDisplay"],
        "HECK_CADENCE": heck_price["cadence"],
        "HECK_CTA": heck_price["cta"],
        "HELL_UPFRONT": hell_price["display"],
        "HELL_WAS": hell_price["fullDisplay"],
        "HELL_MONTHLY": hell_price["monthlyDisplay"],
        "HELL_CADENCE": hell_price["cadence"],
        "HELL_CTA": hell_price["cta"],
    }
    for key, value in offer_tokens.items():
        page = page.replace("{{" + key + "}}", html.escape(value, quote=True))
    public_prices = {
        "offerEnds": offer_ends_iso,
        "offerEndsDisplay": offer_ends_display,
        "heck": heck_price,
        "hell": hell_price,
    }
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
