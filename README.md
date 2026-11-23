# Hell Yeah Studio

Marketing site for [hellyeah.studio](https://hellyeah.studio). One static page, no framework, no server. Vercel serves the repo root as-is. `vercel.json` only sets cache and security headers.

Do not attach a domain, an analytics tag, or a payment account from this repo. Those get connected later, on purpose.

Hell Yeah Studio makes premium AI product video for DTC brands (beverage, fragrance and candles, streetwear, supplements, spirits), for organic social and for Meta and TikTok ads. Every frame is made in Higgsfield.

## Preview

From the repo root:

```bash
python3 -m http.server 8787
```

Open http://127.0.0.1:8787/

After any edit to `src/page.html` or `src/faq.json`, rebuild the page Vercel actually serves:

```bash
python3 src/build.py
```

`css/site.css` and `js/` are linked, not inlined. Editing those does not need a rebuild.

## Layout

| Path | Edit this when |
| --- | --- |
| `src/page.html` | Copy, section structure, image and video paths |
| `src/faq.json` | FAQ answers. The build writes the same words into the FAQ and the FAQPage JSON-LD |
| `src/build.py` | How the logo SVGs and structured data are inlined |
| `css/site.css` | Layout, type, motion |
| `js/main.js` | Interaction |
| `js/config.js` | Form endpoint, Stripe Payment Links, social URLs |
| `index.html` | Generated. Don’t edit by hand |
| `fonts/` | Self-hosted OFL fonts. Archivo (condensed black display), Instrument Serif italic, JetBrains Mono |
| `media/` | Hero, portfolio, before/after. All of it is temporary |
| `brand/` | Marks inlined into the page |
| `logo/round3/` | Final logo system, for reference |
| `archive/` | Earlier logo rounds and copy drafts. Not used by the page |

## Swap in the real pieces

Each of these is one place. Leave it alone until the real file or URL exists.

| What | Where | Replace |
| --- | --- | --- |
| Hero poster | `src/page.html` preload + `.poster` `src` | `media/hero-temp-poster.jpg` |
| Hero, desktop 16:9 | comment above the hero `<video>` | `media/flagship-16x9.mp4` |
| Hero, mobile 9:16 | same comment | `media/flagship-9x16.mp4` |
| Portfolio tile | that tile’s `<video>` or `<img>` | the temp file on that line |
| Before / after | `#ba` in `src/page.html` | the flat still and `media/after-temp.jpg` |
| OG image | replace the file `og-image.png` | 1200×630 |
| Test-shot form | `js/config.js` → `formEndpoint` | a POST URL. Fields: `name`, `email`, `brand`, `product_url` |
| The Drop, $1,800 | `js/config.js` → `stripe.drop` | Stripe Payment Link |
| The Run, $5,000/mo | `js/config.js` → `stripe.run` | Stripe Payment Link |
| The Season, $15,000 | `js/config.js` → `stripe.season` | Stripe Payment Link |
| Instagram / TikTok | `js/config.js` → `social` | full profile URLs |

Empty strings are the preview. The form then confirms on the page and sends nothing. A card button explains that checkout isn’t connected and charges nothing. Social names stay plain text until a URL is set.

Hero delivery, when it exists: 16:9 at least 1920 wide for desktop, 9:16 at 1080×1920 for mobile, 8–15 seconds, seamless loop, H.264, about 3–6 MB, plus a poster JPG. While both cuts are the same temp file, the page uses one `<source>` so the browser doesn’t download it twice.

## Brand

- Ink `#0B0B0B`, bone `#F2EDE4`, red `#FF3B1F`.
- Gold `#C8A96A` is only on the holo card (The Season).
- Wordmark: **HELL YE▲H**. The A is the notched delta from round 3, V2.
- Favicon is the I2 solid mark. Card backs use the I2b outline. The test-shot seal is the I4a stamp. Tiny corners use I4 small.
- Voice: film-studio restraint, rock-band attitude. Meta-ad-safe. No f-bombs in the title, description, or headline.

## Still placeholder

Do not invent client names, quotes, or results.

- The hero and tiles 01–02 are an FT pack-drop test (`media/hero-temp.mp4`, 720×1280). Tiles 03–05 are empty category slots.
- The before side of the slider is an illustration. The after side is the same temp vending still.
- `og-image.png` is a stand-in until a frame from the flagship reel exists.
- Terms and Privacy are labeled placeholders, not legal documents.
- No domain, analytics, or payments are connected.

## Deploy

Push the repo. In Vercel, import it as a static project with no build command and the output at the repository root. Don’t add a custom domain until the flagship reel and the form are real.
