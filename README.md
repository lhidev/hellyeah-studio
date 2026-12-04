# Hell Yeah Studio

Marketing site for [hellyeah.studio](https://hellyeah.studio). One static page, no framework, no server. Vercel serves the repo root as-is. `vercel.json` only sets cache and security headers.

Do not attach a domain, an analytics tag, or a payment account from this repo. Those get connected later, on purpose.

Hell Yeah Studio takes a founder-led Shopify store from Hell Nah to HELL YEAH: product pages, category pages, search, navigation, conversion, email, and the films and stills that fill them. Free store teardown. The Overhaul is $4,500 one-time. Full Send is that Overhaul plus $2,500/mo, 3-month minimum. We don't run paid ads.

Brand, voice, offers and the pre-ship checklist live in `BRAND.md` when that file is on the branch. Page copy comes from `brand/home-copy.md`. This branch typesets that copy. It does not add the brand docs.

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
| `fonts/` | Self-hosted OFL fonts. Big Shoulders (display), Literata (text), Azeret Mono (labels) |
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
| Free store teardown form | `js/config.js` → `formEndpoint` | Already a POST URL. Fields: `name`, `email`, `brand`, `store_url`, `plan` |
| The Overhaul, $4,500 one-time | `src/prices.json` → `overhaul` | Checkout stays unwired. |
| Full Send, $4,500 setup + $2,500/mo, 3-mo min | `src/prices.json` → `fullSend` | Checkout stays unwired. |
| Gold | foil pack art, and maybe the Full Send card later | Not a system accent. Still open in the brand guide. |

Empty strings are the preview. The form then confirms on the page and sends nothing. A card button explains that checkout isn’t connected and charges nothing. The form endpoint is any POST url. It is not a MailerLite form.

The home hero is a storefront flip in a phone frame, not a film deck. The creative teaser keeps three studio films: Pack Rip, Devil Horns, and Hell Yeah Hot Sauce. They stay vertical. Reduced motion swaps the phone with a Hell Nah / HELL YEAH toggle and loads no video.

## Brand

- Ink `#0B0B0B`, bone `#F2EDE4`, red `#FF3B1F` on the primary CTA button only. The editor's pen also marks the Hell Nah strike, the dead-store callouts, and the closer arrow. Logo delta and in-frame creative may stay red.
- Tagline: From Hell Nah to HELL YEAH.
- Gold `#C8A96A` is not a system accent. Where it lives after the old plan card is still open.
- Wordmark: **HELL YE▲H**. The A is the notched delta from round 3, V2.
- Voice: we / our team, Dustin as founder and lead. No one-man language. Meta-ad-safe. No profanity in the title, description, or headline.

## Still placeholder

Do not invent client names, quotes, or results.

- The storefront phone uses the Lunar Burn poster as the live product. It is a studio spec, not a client job, and it is not badged Spec.
- The founder portrait is Dustin Bauman (`media/founder.jpg`). City is Tulsa, OK.
- `og-image.png` is still a stand-in and still carries the old line until it is replaced with the storefront-flip story.
- Terms and Privacy are labeled placeholders, not legal documents.
- No domain, analytics, or payments are connected.

## Deploy

Push the repo. In Vercel, import it as a static project with no build command and the output at the repository root. Don’t add a custom domain until the flagship reel and the form are real.
