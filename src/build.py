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
    pack_price = prices["pack"]
    takeover_price = prices["takeover"]
    items = "\n".join(
        "      <details>"
        f'<summary><h3 class="q">{html.escape(q)}</h3>'
        '<span class="pm" aria-hidden="true">+</span></summary>'
        f'<div class="ans"><p>{html.escape(a)}</p></div></details>'
        for q, a in faq
    )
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
    # 1080×1920, 33.514s, 24fps, AAC. Published duration is PT34S.
    # uploadDate is 2026-11-26. This cut is a v14.4 placeholder. A v14.5
    # voiceover with the same timing replaces the mp4 bytes in place.
    # Keep the filenames. Do not version them.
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
                            "One 10–15 second AI product spot in 9:16 or 16:9, with storyboard and key-frame sign-off, cleared music and sound design, one still tweak and one edit tweak. About 5–7 business days.",
                            "https://hellyeah.studio/#offer-drop",
                            drop_price,
                        ),
                        money_offer(
                            "The Pack",
                            "One 15–20 second hero plus three hook cutdowns in a shared world, cut 9:16 for Meta, TikTok, and Reels testing. Storyboard and key-frame sign-off, cleared music and sound design. About 10–14 days.",
                            "https://hellyeah.studio/#offer-pack",
                            pack_price,
                        ),
                        money_offer(
                            "The Takeover",
                            "A 2–3 week launch sprint: one 15–30 second flagship film, two to three 6–10 second ad cutdowns, and five to eight campaign stills. Storyboard, key-frame sign-off, full audio and SFX.",
                            "https://hellyeah.studio/#offer-takeover",
                            takeover_price,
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
        "DROP_PRICE": drop_price["display"],
        "DROP_CADENCE": drop_price["cadence"],
        "DROP_SPOKEN": drop_price["spoken"],
        "DROP_BUY": drop_price["buy"],
        "DROP_CTA": drop_price["cta"],
        "PACK_PRICE": pack_price["display"],
        "PACK_CADENCE": pack_price["cadence"],
        "PACK_SPOKEN": pack_price["spoken"],
        "PACK_BUY": pack_price["buy"],
        "PACK_CTA": pack_price["cta"],
        "TAKEOVER_PRICE": takeover_price["display"],
        "TAKEOVER_CADENCE": takeover_price["cadence"],
        "TAKEOVER_SPOKEN": takeover_price["spoken"],
        "TAKEOVER_BUY": takeover_price["buy"],
        "TAKEOVER_CTA": takeover_price["cta"],
    }
    for key, value in offer_tokens.items():
        page = page.replace("{{" + key + "}}", html.escape(value, quote=True))
    public_prices = {key: prices[key] for key in ("drop", "pack", "takeover")}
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
