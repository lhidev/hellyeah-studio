# Hell Yeah Studio

Marketing site for [hellyeah.studio](https://hellyeah.studio). Static HTML, CSS, and JS. No framework, no server, no analytics, no payments.

Hell Yeah Studio makes premium AI product video for DTC brands (beverage, fragrance and candles, streetwear, supplements, spirits), for organic social and Meta/TikTok ads. Every frame is made in Higgsfield.

## Preview locally

From the repo root:

```bash
python3 -m http.server 8787
```

Open [http://127.0.0.1:8787/](http://127.0.0.1:8787/). Vercel serves this repo as a static site. `vercel.json` only sets cache and security headers. Do not attach a domain, analytics, or a payment account from this repo.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | The page Vercel serves. Generated. Do not edit by hand. |
| `src/page.html` | Page source. Copy, structure, and styles live here. |
| `src/faq.json` | FAQ copy. Also becomes FAQPage JSON-LD. |
| `src/build.py` | Inlines the logo SVGs and writes `index.html`. |
| `fonts/` | Archivo (condensed black display), Instrument Serif italic, JetBrains Mono. OFL. |
| `media/` | Temporary hero video, posters, and the before/after still. |
| `brand/` | Final marks used on the page, exported from the round 3 system. |
| `logo/round3/` | Chosen logo system. V2 notched-delta wordmark, I2 favicon, I2b outline icon, I4a stamp, I4 small. |
| `archive/` | Earlier logo rounds and copy drafts. Not used by the page. |

Rebuild the page after editing `src/page.html`, `src/faq.json`, or anything in `brand/`:

```bash
cd src && python3 build.py
```

Logo pieces are outlined paths, so the marks do not need the webfonts. Favicons: `favicon.svg`, `favicon-32.png`, `favicon-16.png`, `apple-touch-icon.png`.

## Brand

- Ink `#0B0B0B`, bone `#F2EDE4`, hellfire red `#FF3B1F`.
- Gold `#C8A96A` is only for the holo card.
- Wordmark: **HELL YE▲H** (V2, the A is a notched delta).
- Voice: film-studio restraint with rock-band attitude. Meta-ad-safe. No f-bombs in the title, description, or headline.

## Still placeholder

Nothing here is a client deliverable yet. Do not invent names, quotes, or results.

- Hero and portfolio tiles 01–02 use `media/hero-temp.mp4` (an FT pack-drop test, 720×1280). Tiles 03–05 are empty category slots.
- The before/after pair is an illustrated packshot against `media/after-temp.jpg`.
- The test-shot form posts nowhere.
- Checkout buttons explain that Stripe is not connected. Nothing is charged.
- Footer social, Terms, and Privacy links are not live destinations.
- `og-image.png` is a stand-in until a frame from the flagship reel exists.

Swap notes for the flagship reel, portfolio clips, the form endpoint, and Stripe Payment Links are marked in `src/page.html`.
