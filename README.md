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
| `js/config.js` | Form endpoint and Stripe Payment Links |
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
| Hero poster | `src/page.html` preload + `#heroPoster` `src` | `media/one-scoop-poster.jpg` |
| Hero, desktop | `data-src-desktop` on `#heroVid` | `media/one-scoop-1080x1920.mp4` |
| Hero, mobile | `data-src-mobile` on `#heroVid` | `media/one-scoop-720x1280.mp4` |
| Hero ambient fill | desktop background only | `media/one-scoop-ambient.jpg` |
| Hero, second card | `#cardLight` | `media/last-light-1080x1920.mp4`, `media/last-light-720x1280.mp4`, `media/last-light-poster.jpg` (plus WebP and AVIF). The card back is CSS and SVG. |
| Founder photo | `#founder` picture | `media/founder.jpg` and `media/founder.webp` |
| Founder city and bio | `#founder` in `src/page.html` | Set. Tulsa, OK, and Dustin’s bio. |
| Portfolio tile | that tile’s `<video>` or `<img>` | the temp file on that line |
| Before / after | `#ba` in `src/page.html` | the flat still and `media/after-temp.jpg` |
| OG image | replace the file `og-image.png` | 1200×630 |
| Test-shot form | `js/config.js` → `formEndpoint` | a POST URL. Fields: `name`, `email`, `brand`, `product_url` |
| The Drop, $750 | `js/config.js` → `stripe.drop` | Stripe Payment Link |
| The Pack, $1,750 | `js/config.js` → `stripe.pack` | Stripe Payment Link |
| The Takeover, $3,500 | `js/config.js` → `stripe.takeover` | Stripe Payment Link |

Empty strings are the preview. The form then confirms on the page and sends nothing. A card button explains that checkout isn’t connected and charges nothing. The form endpoint is any POST url. It is not a MailerLite form.

Hero films are vertical only (no 16:9 master). One Scoop is the face-up card and the only hero video requested on load: desktop plays the 1080 file inside a 9:16 window after first paint, and under 900px the 720 file. Do not stretch it. Poster is `media/one-scoop-poster.jpg`. Last Light is the face-down card (a Hell Yeah Hot Sauce spec). Its back is CSS and SVG. The poster and video are fetched only when that card is dealt to the front, then paused offscreen. It stays muted until the sound control on its face is used. Reduced motion swaps with no flip and loads neither video. The tiny blurred desktop fill is `media/one-scoop-ambient.jpg`; regenerate it with the ffmpeg line in the hero comment if the poster changes. Founder photo, city, and bio are marked placeholders.

## Brand

- Ink `#0B0B0B`, bone `#F2EDE4`, red `#FF3B1F`.
- Gold `#C8A96A` is only on the holo card (The Takeover).
- Wordmark: **HELL YE▲H**. The A is the notched delta from round 3, V2.
- Favicon is the I2 solid mark. Card backs use the I2b outline. The test-shot seal is the I4a stamp. Tiny corners use I4 small.
- Voice: film-studio restraint, rock-band attitude. Meta-ad-safe. No f-bombs in the title, description, or headline.

## Still placeholder

Do not invent client names, quotes, or results.

- The hero lead is the One Scoop film (Hell Yeah Protein), vertical 9:16 only, face-up in a playing card. Last Light is the face-down card, a Hell Yeah Hot Sauce studio spec: `media/last-light-1080x1920.mp4`, `media/last-light-720x1280.mp4`, and `media/last-light-poster.jpg` (plus WebP and AVIF). Tile 01 is Hell Yeah Hot Sauce, reel 002, also a studio spec (not a client job): `media/hot-sauce-1080x1920.mp4`, `media/hot-sauce-720x1280.mp4`, and `media/hot-sauce-poster.jpg` (plus WebP and AVIF). Tile 02 is still the FT pack-drop still. Tiles 03–05 are empty category slots.
- The founder portrait is Dustin Bauman (`media/founder.jpg`). City is Tulsa, OK.
- The before side of the slider is an illustration. The after side is the same temp vending still.
- `og-image.png` is a stand-in until a frame from the flagship reel exists.
- Terms and Privacy are labeled placeholders, not legal documents.
- No domain, analytics, or payments are connected.

## Deploy

Push the repo. In Vercel, import it as a static project with no build command and the output at the repository root. Don’t add a custom domain until the flagship reel and the form are real.
