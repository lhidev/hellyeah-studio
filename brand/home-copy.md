# Hell Yeah Studio: home page copy proposal

**Version:** FINAL v3, Dec 3, 2026, CST. v2 is archived at `/workspace/hys/copy/home-copy-proposal-v2.md`. v1 is at `/workspace/hys/copy/home-copy-proposal-v1.md`.
**Status:** Final copy proposal. Nothing here is in the repo, a commit, or a PR until Dustin says to typeset or push.
**Author:** Heather. v3 applies Dustin's five locks from Dec 3, CST. The v2 review history stays in the changelog below.
**For:** The multi-page home (`/`). Claude Code should typeset these words, not the live creative-only copy, when testing font pairings.
**Sources:** v2 plan Page (Dec 2); `BRAND.md` v1.3; `/workspace/hys/brand/offer-swap-proposal.md`; live site at https://hellyeah-studio.vercel.app/ and `/workspace/hys/repo-ref/src/page.html`; Hellion review; Cody review; Dustin's locks in chat (Dec 3, CST).

**Locked in this draft:** Hell Nah spelling. Red is the editor's pen (`BRAND.md` v1.4): only the CTA button is solid red, only one solid red button per viewport, and at most one other red mark on the screen. We / our team voice, Dustin as the face, no one-man language. Hype in the hero and section openers; pricing, scope, process, and FAQ stay clean and specific. No real memes or real-person likeness on the site. No invented clients, testimonials, stats, or results. No creative-only plans on this page; films live in a teaser that points to `/creative`. The free teardown is the site-wide front door; the free brand read is retired. Founder heading: "Led by Dustin. Built by the studio." Full Send hand-treated heroes: up to 10; the rest get the optimized template. Public reply line: "Dustin replies himself." No reply timeframe. Hero visual: the storefront flip.

Italic guests are marked *like this*. They are not red. They belong in headlines only, not body, lists, or labels.

---

## Changelog (v2 → v3)

Dustin locked the five open questions on Dec 3, 2026, CST. Applied here, and in `BRAND.md` v1.3:

1. The free teardown is the main CTA everywhere. The free brand read is retired site-wide. No fallback to "brand read."
2. Founder heading is **Led by Dustin. Built by the *studio.***
3. Full Send gives up to 10 hand-treated hero products; the rest get the optimized template, rolled out store-wide. The Overhaul stays at up to 5 hero product pages and up to 10 category pages.
4. No reply timeframe anywhere. The line is "Dustin replies himself." Every "within 2 business days" revert is gone.
5. The hero visual is the storefront flip: a dead, grey store becoming a lit, live one, in a phone frame, with search visible in the chrome. The PDP-only frame is not used.

No copy questions remain in this file.

---

## Changelog (v1 → v2)

Historical. Items marked undecided here were locked in v3.

**From Hellion, applied:**
1. Pricing opener is now "The Overhaul. Or Full *Send.*"
2. How it works 03 now includes the whole-store rollout, then the monthly list.
3. FAQ 1 now names the monthly film, emails, sprint, and report.
4. Creative teaser headline is now "The films that fill the *page.*"
5. Founder bio: italics come off "Little bit redneck, little bit high tech." The words stay.
6–7. Full Send card rows: "the rest get a template rolled out store-wide" and "past 10, the same template rollout."
8. Pillars label: "Conversion and email" becomes "Offers and email."
9–11. Day-count held out of the OG description, How it works 01, and the closer. Interim line: "Dustin replies himself." This is a hold, not a locked SLA. See open question 4.

**From Cody, applied:**
- Hero subhead drops "Fifteen years behind the counter" (it already lives in Founder). The locked line sits as its own kicker.
- Primary CTA is "Get a free teardown →" everywhere a primary button repeats.
- Phase 1 nav hides Demo and links only live targets. Until `/teardown` ships in the same release, an on-page form stays on Home and CTAs scroll to it.
- Demo proof does not ship a second Lunar Burn slider in Phase 1. The Markup is the one compare. The still pair moves to `/creative`. The section returns when `/demo` has two real stores.
- Pillars subhead and Films body are shortened. The "spicy" gag stays only in the compare. The pillars CTA is a ghost, "See the store →," hidden until `/store` ships.
- Problem body is cut to a two-sentence closer, so it doesn't pre-tell the compare.
- Overhaul outcome shortens to "Your best pages, fixed." Full Send's outcome stays the BRAND.md line.
- Creative teaser CTA is explicitly a ghost or text link, never red.
- How it works 02 adds "48 hours to approve."
- Pause motion is scoped to the Markup's 5s loop, not a leftover film-deck control.
- Footer drops "No crew. No shoot." from Home (it can stay on `/creative`).
- Build notes: replace `prices.json` in the same build that typesets this copy; Home's 5+5 compare supersedes the offer-swap compare; Holo Gold the *token* stays [OPEN] in `BRAND.md` — only the old plan-card gold frame and the foil-pack pricing UI retire.

**Not decided (now open questions, not applied as a pick):**
- Cody's storefront-flip Markup versus the plan's product page in a phone frame. Both are in the hero as options.
- The "replies within 2 business days" promise.

**Conflicts, and the pick:**
- Founder bio italics: Hellion (off, brand rule: never in body) vs Cody (keep as a live-site typesetting exception). **Picked Hellion.**
- Overhaul outcome: Hellion passed the two-sentence line; Cody shortened it. **Picked Cody.** The offer name is the card title; the films already sit in the rows.
- Primary CTA: Hellion passed "Get a free store teardown"; Cody tightened to "Get a free teardown." **Picked Cody.** Fits the 2–4 word cap; "store" is already in the destination.
- Problem body: Hellion passed the long pre-tell; Cody cut it. **Picked Cody.** The compare is the next beat and says the same five things.
- Footer "No crew. No shoot.": Hellion passed it; Cody dropped it from Home. **Picked Cody.** It is leftover tape from the creative-only position and can read as "we never show up."

**Dropped from the open-question list:** the Phase 1 Lunar Burn stand-in on Home (applied Cody: no second slider), and nav-before-Phase-2 (applied Cody: hide dead URLs).

---

## Nav

**Purpose.** Get a founder to the proof, the offers, or the front door in one click. One red button, and only one.

**Phase 1 (until `/store`, `/demo`, and `/pricing` exist):**

| Item | Label | Goes to | Notes |
| --- | --- | --- | --- |
| Wordmark | HELL YE▲H (existing lockup) | `/` | Unchanged. Aria: "Hell Yeah Studio, home" |
| Link | Store | `#pillars` | In-page, until `/store` ships. |
| Link | Creative | `/creative` if that URL ships in the same release; otherwise `#films` | Showcase only. No plans, no prices. |
| Link | Demo | — | **Hide** until `/demo` and the two dev stores exist. |
| Link | Pricing | `#pricing` | In-page, until `/pricing` ships. |
| Red button (long) | Free teardown | `/teardown` if it ships in the same release; otherwise `#teardown` (the on-page form) | The one front door. The free brand read is retired site-wide. |
| Red button (short, under 420px) | Teardown | Same target as the long label | Test wordmark + this label + Menu at 320px. If Menu still clips, that is a header-overflow fix, not a link-count issue. |

Do not add FAQ, Studio, Work, How it works, or Plans to the desktop nav. Those are home sections or old labels.

Mobile menu, same visible items: Store, Creative, Pricing, then the teardown link as text (the red button already sits in the header). No Demo item in Phase 1.

**Phase 1 form.** Ship `/teardown` in the same release, *or* keep the form on Home (`#teardown`) with the Appendix A fields, and have every teardown CTA scroll to it with the offer prefilled (`?offer=overhaul` / `full-send`). Do not point the front door at a 404.

**Later:** Store → `/store`, Creative → `/creative`, Demo → `/demo` (unhide), Pricing → `/pricing`, red button → `/teardown`. Optional footer links wait until those pages exist.

**Reused / new.** The one-red-button pattern is reused. Every label is new. "Studio · Work · How it works · Plans · FAQ · Brand read" and "Free brand read" retire.

---

## Head (title, meta, Open Graph)

**Purpose.** Carry the new position in search and shares, without profanity in the title or description.

| Field | Proposed |
| --- | --- |
| `<title>` | Your store, from Hell Nah to HELL YEAH \| Hell Yeah Studio |
| Meta description | We take a founder-led Shopify store from Hell Nah to HELL YEAH. Product pages, search, navigation, and the films and stills that fill them. Free store teardown. |
| `og:title` / `twitter:title` | Your store, from Hell Nah to HELL YEAH. \| Hell Yeah Studio |
| `og:description` / `twitter:description` | Product pages, search, navigation, and the films and stills that fill them. Free store teardown. |
| `og:image:alt` | Hell Yeah Studio. From Hell Nah to HELL YEAH. |

"Built to sell the damn thing" stays on the page, not in the title or meta. Do not add a reply timeframe to the OG or Twitter description. JSON-LD offer names become The Overhaul and Full Send when the build is updated; that is a later implementation note, not copy to approve here.

**Reused / new.** Canonical, theme color, and site name stay. Title, description, and OG lines are new. The OG image file is still a stand-in and still carries old creative-department art; replacing it is a design task, not this proposal.

---

## 1. Hero — The Markup

**Purpose.** Make a founder say "that's my store" in the first viewport, and start a teardown.

**Visual (locked):** The Markup is a storefront flip in a phone frame. Header, search, and product page together. The Hell Nah layer is a dead, grey store. The HELL YEAH layer is a lit, live store, with the cinematic still turning into a 5s loop. Search is visible in the chrome, not only named in a label. Mechanic: the existing wipe-then-drag slider (one automatic wipe on load, then the visitor drags). Reduced motion: a Hell Nah / HELL YEAH toggle. Recommended catalog until the demo store ships: Lunar Burn, labeled a studio spec. Bone labels, not red, cap of four:
- ✕ dead storefront
- ✕ search that misses
- ✓ lit and alive
- ✓ search that finds it

The PDP-only phone frame (stock packshot, buried price, tight buy box) was considered and not chosen. Do not build that version.

**Headline (recommended):**
Your store,
from Hell Nah
to *HELL YEAH.*

**Subhead:**
Product pages, search, navigation, and the films and stills that fill them.

**Kicker:**
Built to **sell the damn thing.**

**Primary CTA (red):** Get a free teardown →
**Ghost CTA:** See the two offers
*(Points at `#pricing` in Phase 1. Once `/demo` ships, this can become "See the demo store.")*

**Microcopy:** Pause motion, scoped to the Markup's 5s loop — not a leftover film-deck control. Keep the reduced-motion toggle.

**Alt headlines:**
1. From Hell Nah to *HELL YEAH.* — Shorter. Relies on the subhead to name the work. If this wins, force a two-line break after "Nah"; do not set it as a single 27-character display line.
2. Your product is better than your *store.* — Sharp, founder-shaped. Loses the tagline in the H1; the closer can still carry Hell Nah → HELL YEAH.

**Optional tighter setting of the recommended line (Hellion):** Your store. From Hell Nah to *HELL YEAH.* Same lockup, a period after "store." Use only if the comma feels soft.

Do not use "One Shopify operator" or "We direct the whole store" as the lead. The first is banned one-man language. The second is Hero C, and it sells the studio more than the founder's store.

**Reused / new.** The drag-slider mechanic, the Lunar Burn stills, "Built to sell the damn thing," and the two-button CTA pattern are reused. The H1, lede, CTAs, phone-frame labels, and the position itself are new. The hero film deck (Coffee, One Scoop, Last Light) moves off Home and onto `/creative`.

---

## 2. Ticker

**Purpose.** Name the whole job in a single passing line, with one slang accent.

**Line:**
Product pages ✕ Categories ✕ Search ✕ Hero films ✕ Email ✕ Every month ✕ FULL SEND ✕ Made in Tulsa ✕ Hell yeah ✕

**Reused / new.** The marquee component and "Made in Tulsa / Hell yeah" payoff are reused. The words are new. Retire: "No crew ✕ No shoot ✕ No ring lights ✕ Hero spots ✕ Cutdowns ✕ Stills."

---

## 3. Problem

**Purpose.** Name a page problem, not a traffic problem, and set up the compare block. Pairs with the bleeding-money visual when it exists. No invented bounce rates or dollar figures.

**Headline (recommended):**
Your store is
bleeding *money.*

**Subhead:**
Not the ads. The pages they land on.

**Body:**
That's the leak. We fix the store that already has the traffic.

The compare block is the next beat and carries the five concrete lines. Do not pre-tell them here.

**CTA:** none.

**Alt headline:** Your product page is *cooked.* — One approved slang beat, very on-brand, a little narrower than the whole store. Keep as a `/store` opener if it doesn't win here.

**Reused / new.** All new. Replaces "Your packshot looks like everybody else's," which moves to `/creative` unchanged in spirit, or is retired from Home.

---

## 4. Hell Nah / HELL YEAH

**Purpose.** Make the North Star concrete. Same compare component as today, rewritten for the whole store.

**Section heading / aria:** Hell Nah versus HELL YEAH
**Cross-out / punchline:** Hell Nah. HELL YEAH.
(The strike itself is not red. Bone or a hairline treatment; that's a design call, not a copy call.)

**Hell Nah**
- A packshot on white, same as everyone.
- A description written for the supplier.
- Search "spicy" and get nothing.
- A category page that's just a grid.
- A film that lives in a folder.

**HELL YEAH**
- Your bottle in a frame that stops the thumb.
- A buy box that answers the question first.
- Search that knows what spicy means.
- Category pages that sell the category.
- The film playing on the page that sells.

This 5+5 is the source of truth for Home. Do not also apply the offer-swap's four-plus-four compare, which sold deliverables in the HELL YEAH column. Those deliverables belong on the pricing cards.

**Reused / new.** The compare component and the five-plus-five rhythm are reused. Every line is new, and every "Hell no" becomes Hell Nah. Locked creative lines ("Your can splitting a tidal wave…", "The impossible frame in two seconds. The thumb stops.") move to the creative teaser and `/creative`, where they still earn it. The "spicy" gag lives only here, not again in the pillars.

---

## 5. Pillars

**Purpose.** Show the four places a store wins or loses, and preview the offers without dumping scope.

**Headline (recommended):**
Every place a store
wins or *loses.*

**Subhead:**
We fix the pages that sell, the search and menus that route, and the films and stills that fill them.

**Product pages**
The page the shopper actually buys on. A tight buy box, a frame that stops the thumb, and a short film already playing.

**Category pages and search**
Search that finds the word they actually type. Menus that route. Category pages that sell the category, not just a grid.

**Offers and email**
Cross-sells, bundles, and offer placements on the page. Email that follows. We place the work. We don't run your ads.

**Films and stills**
Premium stills and 5 to 8 second loops on the pages that sell.

**CTA / microcopy:** See the store → `/store` — ghost or text, never red. Hide until `/store` ships. (Do not point this at `#pillars`; that is this section.)

**Alt headline:** The pages, the routing, the *films.* — More concrete, a little less cinematic.

**Reused / new.** All new. No equivalent section on the live site. Monthly film length, cutdowns, and hooks stay on the Full Send card, not in this preview.

---

## 6. Demo proof

**Purpose.** Show, don't claim. We have no paying-client results, so this section is either our own demo store or it waits. Never a testimonial. Never a second before/after of the same candle already in the hero.

**Phase 1:** This section does not ship on Home. The Markup is the only compare. The Lunar Burn still pair moves to `/creative`, where it can keep "Same product. Different *planet.*" and the "studio spec, not a client job" label.

**Once `/demo` and the two dev stores exist:**

**Headline:** We did it to our own store *first.*
**Subhead:** Two stores, same catalog. One left stock. One done properly.
**Microcopy:** Drag the line. Then walk the live demo. The demo store is password-protected; the password lives on `/demo`.
**CTA (ghost):** See the demo store → `/demo`

**[NEEDS DEMO STORE]** for this version. Do not preview fake product-page chrome as if it were a live Shopify store until it is.

**Reused / new.** The drag slider and Lunar Burn pair are reused, but not on Home in Phase 1. The "own store first" frame is new and waits on the demo.

---

## 7. How it works

**Purpose.** Make the path obvious: teardown, then a one-time Overhaul, then Full Send as the monthly. Process stays clean and specific.

**Headline (recommended):**
Tear it down.
Overhaul it.
*Full Send* it.

**Subhead:** none. The three steps do the work.

**01 — The teardown**
Drop the store URL. You get a 5 to 8 minute recorded walkthrough, 3 leaks ranked, one product page mocked up fixed, and one hero still. No call. Dustin replies himself.

**02 — The Overhaul**
About 3 to 4 weeks. Up to 5 hero product pages, up to 10 category pages, search and navigation, plus the stills and 5 to 8 second films that fill them. One revision round. 48 hours to approve. Sold on its own, and the start of every Full Send.

**03 — Full Send**
The Overhaul is the setup, then we roll the work out across every product and category page. Heroes get the full hand treatment, up to 10; the rest get the optimized template. Every month: one conversion sprint on the biggest leak, 2 email campaigns, one 30 to 45 second film with cutdowns and hooks, and a report that shows what we fixed and what it made.

**CTA:** Get a free teardown → `#teardown` or `/teardown` (see Nav). Solid red only if it is the sole solid primary in that viewport.

**Alt headline:** Read the store. Fix the pages. *Keep going.* — Clearer for a skimmer who doesn't know the offer names yet. The recommended line teaches the names, which the pricing section then prices.

**Reused / new.** The numbered-step pattern is reused. The four creative-plan steps (The read / The pitch / The make / The month) move to `/creative` as a "how a film gets made" story, with no plan language. All three Home steps are new.

---

## 8. Founder

**Purpose.** Put Dustin on camera as the face, with a studio behind him. Facts stay exact. No one-man language.

**Name plate (keep):** Dustin Bauman / Founder · Tulsa, OK
**Photo:** existing founder portrait. Alt: "Dustin Bauman, founder of Hell Yeah Studio, in Tulsa, Oklahoma."

**Headline (locked):**
Led by Dustin.
Built by the *studio.*

The other headings that were in play — "The founder up front. A studio behind every frame." and "Dustin Bauman. Founder and lead." — are not used. Do not put them back.

**Body:**
Florida-born. Tulsa-made since 2026. Fifteen years in ecommerce, six in brand and web design, three wiring AI into how small teams actually work. Little bit redneck, little bit high tech. We work with small and growing brands, because one sharp move changes the whole game. Off the clock Dustin plays guitar and sings proudly out of key.

No italic guest in the bio. The "little bit redneck" line is set in roman, same words as the live site.

**Reused / new.** Photo, name plate, and almost every founder fact are reused word for word. The heading is new (the live "One director. Every frame." is retired and banned). "I work with" becomes "We work with." "how a small team actually works" becomes "how small teams actually work," already in the brand guide. The live-site italic on the redneck line comes off, per the headline-only italic rule.

---

## 9. Creative teaser

**Purpose.** Prove the film bar without selling a creative-only plan. Three films, then off to `/creative`.

**Headline (recommended):**
The films that fill
the *page.*

**Body:**
Hell Yeah's own products, made the way we'd make yours. The impossible frame in two seconds. The thumb stops. Studio specs, not client jobs.

**Strip, in this order:**
1. Hell Yeah Energy — Pack rip · foil spot
2. Devil Horns — Energy drink · silent spot
3. Hell Yeah Hot Sauce — Reel 003 · ribbon, then the bottle

Each tile keeps its current caption and "studio spec, not a client job" in the accessible label, not as a on-page badge. Tiles link to `/creative` (or `#films` only if that URL has not shipped), not to a plan or a form.

**CTA (ghost or text, never red):** See the work → `/creative`

**Alt headline:** And yes, the *films.* — The v1 line. Shorter, more of a shrug. Use only if the recommended line feels stiff.

**Reused / new.** The three films, captions, and locked line "The impossible frame in two seconds. The thumb stops." are reused. The heading, the body, the three-tile limit, and the link to `/creative` are new. The live six-plus tile reel and "The hero spot. Larger than life." move to `/creative` as the full showcase. Lifestyle films (Coffee, One Scoop, Last Light) are range, shown there, not here. The Lunar Burn still pair, held off Home in Phase 1, can live on `/creative` under "Same product. Different planet."

---

## 10. Pricing

**Purpose.** Price the two offers in the open, with full enough scope to say yes or no without a call. Clean and specific. No slang, no offer clock, no second red button.

**Headline (recommended):**
The Overhaul.
Or Full *Send.*

**Subhead:**
The Overhaul is $4,500, one time. Full Send is that Overhaul plus $2,500 a month, with a 3-month minimum.

**Lead-in, above the cards (not a third paid offer):**
**Free store teardown.** A 5 to 8 minute recorded walkthrough, 3 leaks ranked, one product page mocked up fixed, one hero still. No call.
CTA (ghost or text link): Get a free teardown → `#teardown` or `/teardown`

### Card: The Overhaul

- **Name (card title):** The Overhaul
- **Headline (recommended):** Your best pages, fixed.
- **Price:** $4,500 one-time
- **Cadence:** About 3 to 4 weeks. One revision round.
- **Rows:**
  - Up to 5 hero product pages
  - Up to 10 category pages
  - Search and navigation
  - Premium stills, plus 5 to 8 second videos or animations, for those hero products and category pages
- **CTA (ghost):** Start with The Overhaul → form prefilled `offer=overhaul`

**Alt card headline:** The first win, visible on the store.

### Card: Full Send

- **Name (card title):** Full Send
- **Headline (recommended):** Every page fixed, then one leak a month, measured.
- **Price:** $4,500 setup + $2,500/mo
- **Cadence:** Setup is The Overhaul. 3-month minimum on the monthly.
- **Rows:**
  - Everything in The Overhaul, as the setup
  - Every product page (heroes get the full hand treatment, up to 10; the rest get the optimized template, rolled out store-wide)
  - Every category page (past 10, the same template rollout)
  - Meta and SEO, from Google Search Console and GA4
  - Cross-sells, bundles, offer placements
  - 2 email campaigns a month
  - 1 HELL YEAH video a month, 30 to 45 seconds, with cutdowns and hooks. We don't run the ads. We send suggested copy and parameters.
  - A monthly report, and a conversion sprint on the biggest leak
- **CTA (ghost):** Start with Full Send → form prefilled `offer=full-send`

**Alt card headline:** The whole store, then one sprint a month.

**Under the cards (one clean line, not fine print):**
To start Full Send we need collaborator access, plus Google Search Console, GA4, and an email provider connected to Shopify.

**Under that:**
Not sure? Start with a free teardown.

Out of scope stays out of the cards and in the FAQ. The $3,000–$3,500 renewal step-up is contract language only, never on this page.

**Build notes, not copy to approve:** Replace `prices.json` (and retire "Claim 50% off", `offerEnds`, and the old plan names) in the same build that typesets this section. A mixed build would put new copy on old prices, or new prices on the old cards. Retire the foil-pack *pricing* interaction, the 50% clock, "Ultra rare," and the gold frame on the old HELL YEAH *plan* card. Keep Pack Rip the *film* in the creative teaser. Do not treat the Holo Gold *token* as retired here; `BRAND.md` still marks it [OPEN] (move to Full Send, or retire). The pack's Skip control goes with the rip UI.

**Alt section headline:** Two ways to *send it.* — The v1 line. Shorter, but it puts slang on a dollar-sign screen and stacks with the Full Send card name. Do not use it.

**Reused / new.** "A price shouldn't take a meeting" is reused in spirit as open pricing (and stays word-for-word in the longer FAQ appendix, not required on Home). Everything else is new. The Heck Yeah / HELL YEAH plan cards, the 50% clock, and the pack-rip pricing UI retire.

---

## 11. FAQ

**Purpose.** Answer the real objections in clean language. Seven questions on Home. The longer set can live on `/pricing` later.

**Headline (keep):** Fair *questions.*

1. **What's the difference between The Overhaul and Full Send?**
   The Overhaul fixes your top pages once: up to 5 hero product pages, up to 10 category pages, search and navigation, plus stills and 5 to 8 second videos for those pages. Full Send starts with that Overhaul, covers the whole store (heroes hand-treated up to 10, the rest get the optimized template), and every month adds a conversion sprint, 2 email campaigns, one 30 to 45 second film with cutdowns and hooks, and a report on what we fixed and what it made.

2. **What do you need from me?**
   Collaborator access to the Shopify store. For Full Send, Google Search Console, GA4, and an email provider already connected to Shopify.

3. **Will you break my live store?**
   We work on a duplicate theme and publish only what you've approved. We keep a change log.

4. **Do you run ads?**
   No. We make the film, the cutdowns and hooks, and we send suggested copy and parameters. You or your media buyer run them. We never touch the ad account or the spend.

5. **Do you guarantee a lift?**
   No. Every month we show what we fixed and what it made against your baseline. We don't promise a number.

6. **Is the creative AI-made?**
   Yes. We make it from your real product photos, and a human decides what ships. If a platform wants an AI label, we'll flag it before you post.

7. **Who is this for?**
   Founder-led brands on Shopify, selling a physical product. Full Send is a fit around $1M to $5M a year. Smaller brands are often an Overhaul on its own.

**Reused / new.** The "Fair questions." heading, the accordion pattern, and the honest AI / no-guarantee / we-don't-run-ads answers are reused and rewritten for the new offers. Creative-plan FAQs (ship the product, AI UGC, traditional shoots, 50% offer) leave Home. Product-look and shipping questions belong on `/creative`. Revisions, ownership, and "a price shouldn't take a meeting" can join `/pricing` when that page ships.

---

## 12. Closer

**Purpose.** One last beat, one red button, out.

**Headline (recommended):**
Hell Nah → *HELL YEAH.*

**Subhead:**
Drop the store URL. We send back the leaks.

**Primary CTA (red):** Get a free teardown → `#teardown` or `/teardown`
**Microcopy:** Dustin replies himself. No call.

**Alt headline:** Your store, from Hell Nah to *HELL YEAH.* — A full-circle echo of the hero. Use if the short punchline feels too abrupt under the FAQ.

**Reused / new.** The closer pattern and the "Hell no → hell yeah" spine are reused, respelled. The subhead and CTA are new. The live closer had no subhead of its own. In Phase 1, if `/teardown` has not shipped, this CTA scrolls to the on-page form.

---

## Footer

**Punchline:** Hell Nah → HELL YEAH.
(The arrow and the second phrase are not red.)

**About:**
Hell Yeah Studio is the store and creative department for founder-led Shopify brands, in Tulsa, led by Dustin Bauman. Product pages, search, navigation, and the films and stills that fill them.

**Mark:** existing small stamp. © 2026 Hell Yeah Studio · hellyeah.studio

**Links:** hello@hellyeah.studio · Terms · Privacy

No second red button (the closer already has the primary). No Instagram or TikTok. Optional Store · Creative · Demo · Pricing text links wait until those pages exist. "No crew. No shoot." stays off the Home footer; it can still earn its keep on `/creative`.

**Reused / new.** Email, Terms, Privacy, and stamp are reused. The about blurb and punchline spelling are new. Retire: "Hell Yeah Studio is Dustin Bauman's creative department for product brands" (reads as a solo shop), "Social posts and email on HELL YEAH" (old plan language), and "No crew. No shoot." on this page.

---

## Appendix A — Subpage one-liners

Written later. These are the jobs, not the copy.

| Page | One job |
| --- | --- |
| **Overhaul** | Sell the $4,500 one-time on its own: scope, the 3 to 4 week timeline, one revision, and what "up to 5 / up to 10" does and does not include. CTA to the teardown form, offer prefilled. Can ship as a `/pricing` section if a standalone URL is too much. |
| **Full Send** | Sell the flagship: the Overhaul as setup, every product page (heroes hand-treated up to 10, the rest get the optimized template), the monthly scope, the sprint, onboarding requirements, and what we do not do (ads, theme rebuilds, guarantees). CTA to the teardown form, offer prefilled. |
| **Creative** | Prove the film and stills bar. Today's work reel, compare, and process, with every plan, price, and pack-rip checkout removed. All CTAs go to the teardown. Studio specs labeled as specs. The Lunar Burn still pair ("Same product. Different planet.") lives here in Phase 1. |
| **Demo** | Walk the Hell Nah vs HELL YEAH dev stores, with the password shown openly. Proof we did the work to our own catalog first. No fake reviews. CTA to the teardown. Does not ship in Phase 1. |
| **Teardown** | Collect name, email, store URL, revenue band, the biggest headache, and which offer (The Overhaul / Full Send / not sure). Set the expectation: a recorded walkthrough, 3 leaks, 1 product page mock, 1 hero still. Dustin replies himself. No call. One form, site-wide — on Home in Phase 1 if this URL is not in the same release. |
| **About** | The founder story with the studio around him. Same facts, more room, still no one-man pitch. The plan does not require `/about` in Phase 1; the Home founder block can carry it until it does. |

---

## Appendix B — Locked decisions (Dec 3, 2026, CST)

These were the open questions in v2. Dustin locked all five. They are no longer questions.

1. **Front door.** The free teardown is the site-wide primary CTA. The free brand read is retired everywhere: nav, hero, closer, meta, forms, and outreach.
2. **Founder heading.** Led by Dustin. Built by the studio.
3. **Full Send hero cap.** Up to 10 hand-treated hero products. The rest get the optimized template, rolled out store-wide. The Overhaul is unchanged: up to 5 hero product pages, up to 10 category pages.
4. **Teardown turnaround.** No reply timeframe in any public copy. The line is "Dustin replies himself."
5. **Hero visual.** The storefront flip: a dead, grey store becoming a lit, live one, in a phone frame, with search visible in the chrome.

No copy questions remain in this file. Spec stills stay off Home. The renewal step-up stays out of public copy. Fonts are a later pass, against these words. Design and ops items that are still open live in `BRAND.md` section 10 (Holo Gold, slang extras, public spec stills, GRAVECARD confirmation, and the internal quit-bar / renewal price). They do not change this copy.
