# Hell Yeah Studio

Marketing site for [hellyeah.studio](https://hellyeah.studio). One static page, no framework, no server. Vercel serves the repo root as-is. `vercel.json` only sets cache and security headers.

Do not attach a domain, an analytics tag, or a payment account from this repo. Those get connected later, on purpose.

Hell Yeah Studio makes done-for-you AI campaigns for DTC product brands. Free brand read. The Campaign is $500 founding / $1,000. Always On is $1,000/mo founding / $2,000, 3-month minimum. The Takeover is $3,500, ask for it. The first five brands lock the founding price for three months.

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
| Hero poster | `src/page.html` preload + `#heroPoster` | `media/hell-yeah-coffee-poster.jpg` plus the `-480` and `-720` AVIF/WebP. v14.7 final cut. Keep the filenames. |
| Hero, desktop | `data-src-desktop` on `#cardCoffee` / `#heroVid` | `media/hell-yeah-coffee-1080x1920.mp4` |
| Hero, mobile | `data-src-mobile` on `#cardCoffee` | `media/hell-yeah-coffee-720x1280.mp4` |
| Hero ambient fill | desktop background only, from 900px | `media/hell-yeah-coffee-ambient.jpg` |
| Hero, second card | `#cardScoop` | `media/one-scoop-1080x1920.mp4`, `media/one-scoop-720x1280.mp4`, `media/one-scoop-poster.jpg` |
| Hero, third card | `#cardLight` | `media/last-light-1080x1920.mp4`, `media/last-light-720x1280.mp4`, `media/last-light-poster.jpg` (plus WebP and AVIF). The card back is CSS and SVG. |
| Founder photo | `#founder` picture | `media/founder.jpg` and `media/founder.webp` |
| Founder city and bio | `#founder` in `src/page.html` | Set. Tulsa, OK, and Dustin’s bio. |
| Portfolio tile | that tile’s `<video>` or `<img>` | the temp file on that line |
| Before / after | `#ba` in `src/page.html` | the flat still and `media/after-temp.jpg` |
| OG image | replace the file `og-image.png` | 1200×630 |
| Brand-read form | `js/config.js` → `formEndpoint` | a POST URL. Fields: `name`, `email`, `brand`, `product_url` |
| The Campaign, $500 founding / $1,000 | `src/prices.json` → `campaign` | Checkout stays unwired. `stripe.drop` is the unused key name |
| Always On, $1,000/mo founding / $2,000, 3-mo min | `src/prices.json` → `always` | Checkout stays unwired. `stripe.pack` is the unused key name |
| The Takeover, $3,500, ask for it | `src/prices.json` → `takeover` | Checkout stays unwired. `stripe.takeover` is the unused key name |
| Founding five | first five brands | 3-month lock, for a case study, a testimonial, and read access |

Empty strings are the preview. The form then confirms on the page and sends nothing. A card button explains that checkout isn’t connected and charges nothing. The form endpoint is any POST url. It is not a MailerLite form.

Hero films are vertical only (no 16:9 master). The deck is Hell Yeah Coffee, then One Scoop, then Last Light. Coffee is face-up and is the only hero video requested on load: a small AVIF/WebP poster is the LCP image, and the video starts after load, on idle, inside the 9:16 gate. Under 900px the 720 file plays. Do not stretch it. One Scoop and Last Light start face-down. Their posters and videos are fetched only when that card is dealt, then paused offscreen. Coffee and Last Light stay muted until the sound control on that card is used. Reduced motion swaps with no flip and loads no video. The Coffee cut is the v14.7 final, with the final voiceover. Keep the filenames. The tiny blurred desktop fill is `media/hell-yeah-coffee-ambient.jpg`; regenerate it with the ffmpeg lines in the hero comment if the poster changes.

## Brand

- Ink `#0B0B0B`, bone `#F2EDE4`, red `#FF3B1F`.
- Gold `#C8A96A` is only on the holo card (The Takeover).
- Wordmark: **HELL YE▲H**. The A is the notched delta from round 3, V2.
- Favicon is the I2 solid mark. Card backs use the I2b outline. The brand-read seal is the I4a stamp. Tiny corners use I4 small.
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
