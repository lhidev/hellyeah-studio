# Font pass: three pairing directions and a recommendation

**Brief:** `brand/font-brief.md` (Dustin via Heather, Dec 2, 2026).
**Branch:** `font-pass`. Nothing in `css/`, `src/`, `index.html`, `BRAND.md` or `DESIGN.md` changed. The live site still ships Archivo / JetBrains Mono / Instrument Serif.
**Status:** proposal for Dustin. Not merged, no PR.

## Update, Dec 3: re-tested against `brand/home-copy.md` (FINAL v3)

`CLAUDE.md` now requires font work to be tested against `brand/home-copy.md`. `home-v3.html` sets that copy word for word: hero, ticker, cross-out, pricing with both offer cards, and the closer. Each headline is sized to the largest size that fits the same column, so the faces compete fairly. Shots: `specimens/<dir>-v3-desk.jpg` and `specimens/<dir>-v3-phone.jpg`.

**Verdict: keep Direction A's faces. Change one rule, the accent (see A2 below).**

**Red rule mock, Dec 3 (A2 only).** `home-v3.html?d=a2` plus `dir-a2.css`. Shots: `a2-red-v3-desk.jpg` (1440, full page) and `a2-red-v3-phone.jpg` (390, full page). The ✕ and ✓ are inline SVG strokes, not the × character: Big Shoulders, Literata, and Azeret have neither ✕ nor ✓, and × would still leave the check missing. The closer arrow stays the → glyph, which those files do include, colored red. Ticker separators are the same SVG and stay bone: nine red marks on one strip would break the one-mark limit, and the rule says those are the first cut. The mock copy already said Hell Nah. There was no "Hell no" string to change.

**What the new copy changed**
1. **The payoff is now the guest.** The hero is "Your store, / from Hell Nah / to *HELL YEAH.*" and the closer is "Hell Nah → *HELL YEAH.*" Under A's original rule (black lines, hairline guest), the payoff became the quietest words on the page (`specimens/a-v3-*`). Under C's width accent, HELL YEAH sets *narrower* than the line before it, so it undersells too. B's italic carries it.
2. **A2 fixes it without changing faces** (`dir-a2.css`, `specimens/a2-*`). In a headline whose guest is HELL YEAH, the lines set light (wght 300) and the guest sets black (900). Every other headline keeps A's rule: black lines, hairline guest. On the hero and closer that reads as the storefront flip in type: "HELL NAH" dead and thin, "HELL YEAH." lit and heavy. Rule for `DESIGN.md`: **HELL YEAH is never the quiet part.**
3. **Size still decides it on a phone.** Largest size that fits the same 350px column:

| | Hero | Pricing title | Closer | Cross-out |
| --- | --- | --- | --- | --- |
| A / A2 | 47px | 86px | 51px | 86px (the live 22vw cap) |
| B | 34px | 80px | 35px | 80px (shrunk to fit) |
| C | 34px | 74px | 32px | 74px (shrunk to fit) |

   The new hero no longer shares a row with the motion toggle, so B and C lose less than before, but A still sets about 40% larger.
4. **Pricing is now prose-heavy.** The cards have long headlines ("Every page fixed, then one leak a month, measured."), composite prices ("$4,500 setup + $2,500/mo") and long text rows with no number column. A condensed display face fits the long card headline in 2 lines where Bodoni and wide Mona need 3. Literata carries the long rows well at 15px. The price stays calm in Big Shoulders 800.
5. **Arrows inside display lines.** The closer and footer put → inside the headline. Big Shoulders, Literata and Azeret have → in their full Google Fonts sources, so A's WOFF2s are rebuilt from those sources with U+2190–2193 (`*-latin-arrows.woff2`, 139 KB total; still under today's 166 KB). **Bodoni Moda has no → at all**, so B's closer drops a thin system arrow between the poster caps (`specimens/b-v3-desk.jpg`, bottom). Spline Sans Mono (C's buttons) has no → either.
6. **✕ and ✓ aren't in any candidate.** The ticker and the Markup labels use ✕ (U+2715) and ✓ (U+2713). None of the candidate faces has ✕; only Fragment Mono and Mona Sans have ✓. Today's site falls back on ✕ too. Whichever direction ships, draw these as SVG icons. Or, as a copy question for Dustin, use × (U+00D7), which every face has.
7. **Casing.** The copy now leans on "Hell Nah" vs "HELL YEAH" casing. An all-caps display face sets both as caps, so A2 puts the contrast into weight instead. Of the three, only B (sentence-case italic) keeps visible case contrast.

The rest of this file is the original Dec 2 pass, updated where the re-test changed it.

---

## How the specimens were made

- `roles.css` + `dir-a.css`, `dir-b.css`, `dir-c.css` are override sheets. `shoot.mjs` serves the repo, loads the built `index.html`, injects the sheets after the site CSS, and screenshots the real hero and pricing sections. Same layout, same copy, only faces and the type tuning each face needs.
- `specimen.html` is a stress strip: the cross-out punchline at its live settings (22vw, −0.04em, leading 0.78), body copy at 16px and 14px, utility labels at 12px and 10px, both buttons, and price figures.
- Everything is shot at 1440×900 (desktop) and 390×844 @2x (phone), with reduced motion on. `node brand/font-pass/shoot.mjs baseline a b c` regenerates `specimens/`.
- Fonts are in `fonts/` with their OFL texts. They came from the Fontsource npm packages: Google Fonts' own OFL builds, latin subset, WOFF2. Nothing loads from a font CDN.
- The specimens take the red off the italic guest (`.hero h1 .it` etc.) because of the brand rule that red in UI is the CTA button only. No direction depends on red to land. The red HELL YEAH price is left as is (also slated for removal, but out of scope for type).

What each role must cover, from the brief: display at 40–148px, often uppercase; body at 14–19px on a 38rem measure; utility at 10–12px uppercase, including the CTA; an optional accent.

---

## Direction A: Title Card (recommended)

| Role | Face | Setting | Source / license |
| --- | --- | --- | --- |
| Display | **Big Shoulders** (variable: wght 100–900, opsz 10–72) | wght 900, uppercase, +0.005em, leading 0.86 | [Google Fonts](https://fonts.google.com/specimen/Big+Shoulders), Patric King, OFL 1.1 |
| Body | **Literata** (variable: wght 200–900) | 400 regular, 650 for `<b>`, 16.5px / 1.55 | [Google Fonts](https://fonts.google.com/specimen/Literata), TypeTogether for Google, OFL 1.1 |
| Utility | **Azeret Mono** (variable: wght 100–900) | 500 for labels, 700 for buttons, tracking 0.10em (0.08 on buttons) | [Google Fonts](https://fonts.google.com/specimen/Azeret+Mono), Displaay, OFL 1.1 |
| Accent | none: the guest line is **Big Shoulders at wght 200**, still uppercase. **A2 (Dec 3):** when the guest is HELL YEAH, invert it: lines at 300, guest at 900. | heavy line over hairline line, or hairline over heavy for the payoff | — |

**Weight on the wire:** 139 KB for three files, vs 166 KB for today's four. That's with the arrow range, rebuilt from the Google Fonts sources (Fontsource's latin subset was 137 KB without arrows).

**Why it's Hell Yeah:** it reads like a film title card and end credits. The face comes from Chicago signage, tall and squared, with a splayed M and a straight-sided O. The hero gets a credit-roll rhythm: heavy, heavy, then hairline ("YOUR CREATIVE / DEPARTMENT. / VIDEO FIRST."). That is a typographic idea, not a guest-font trick.

**Why it isn't a template:** template sites set body in a grotesk. A sturdy book serif under a condensed title face is the old movie-poster / press-kit pairing, and Literata has the heft not to shimmer on `#0B0B0B` at 16px. Azeret is a geometric mono that reads as a slate or timecode, not a code editor.

**Shots:** `specimens/a-hero-desk.jpg`, `a-hero-phone.jpg`, `a-pricing-desk.jpg`, `a-pricing-phone.jpg`, `a-stress-*.jpg`, `a-faq-desk.jpg`, `a-tape-desk.jpg`.

**What breaks / what changed:**
- **No width axis.** Big Shoulders is already about as narrow at 900 as Archivo at 62. The sanctioned openings become weight steps in the same face: plan-card lines keep 900; FAQ questions (was 78% stretch) drop to 700 at a slightly larger size; prices and row counts drop to 800. Long FAQ lines fit with room to spare.
- **Phone hero keeps full size** (48px, like today). This is the only direction where that's true; see B and C.
- **Cross-out and tape** hold at 22vw and at tape size. Counters stay open.
- **Cadence line under the price** wrapped at the default tracking because Azeret is wider than JetBrains Mono. Fixed with tracking 0.06em on `.cadence` and `.offer-deal`.
- **Arrow glyph:** done. A's WOFF2s now include U+2190–2193, rebuilt with `pyftsubset` from the Google Fonts sources (Literata pinned at opsz 12). B and C still use Fontsource's latin files, which have no arrow.
- **Literata italic isn't loaded** (no body italics on the page today). Add `literata-latin-wght-italic.woff2` (52 KB) only if prose ever needs `<em>`.
- **Watch-out from the brief:** Big Shoulders reads sports-y if the light weights spread. Keep 200 to the one accent line per headline (the Italic Guest Rule, re-cast as the Hairline Guest Rule) and keep everything else at 800–900.

---

## Direction B: Prestige Poster

| Role | Face | Setting | Source / license |
| --- | --- | --- | --- |
| Display | **Bodoni Moda** (variable: wght 400–900, opsz 6–96) | wght 700, optical sizing auto, −0.02em, leading 0.9 | [Google Fonts](https://fonts.google.com/specimen/Bodoni+Moda), Owen Earl (indestructible type*), OFL 1.1 |
| Accent | **Bodoni Moda Italic**, same family | 500, sentence case | same |
| Body + prices | **Schibsted Grotesk** (variable: wght 400–900) | 400 body; 800 prices and row counts | [Google Fonts](https://fonts.google.com/specimen/Schibsted+Grotesk), Bakken & Bæck for Schibsted, OFL 1.1 |
| Utility | **Fragment Mono** (static, 400 only) | 400, 0.12em | [Google Fonts](https://fonts.google.com/specimen/Fragment+Mono), Wei Huang, OFL 1.1 |

**Weight on the wire:** 172 KB (about +6 KB over today).

**This is a free stand-in for Heather's Melodrama.** Fontshare was blocked from this session, so I couldn't download Melodrama or Synonym and couldn't check Fontshare's current license terms. Someone needs to check both by hand before Melodrama goes further.

**Why it's Hell Yeah:** it looks like a fashion or prestige-drama one-sheet. It is the most "expensive" of the three on a desktop hero, and the italic is the family's own, so it reads as emphasis, not a guest.

**Why it might still be wrong:** high-contrast caps are a fashion-house cliché too, and they are the most fragile of the three:
- **Phone hero drops to 32px** (from 48). "YOUR CREATIVE" is 8.1em wide in Bodoni, and the motion toggle leaves 265px. Keeping it bigger means moving the toggle, which is a layout change.
- **Mid-size caps** (plan-card lines at 20–30px) lose their hairlines at auto optical size. Pinned to `opsz 11` and set one size smaller, they hold, but the Heck card's line still wraps to four lines on desktop.
- **Cross-out at −0.04em:** serifs collide. It would need its own tracking (about 0em) and a thicker strike.
- **The pack's red rule under the plan-card line** is placed for a two-line headline. On a phone, Bodoni wraps the Heck line to three lines and the rule strikes through the middle one.
- **Fragment Mono has one weight.** Button labels drop from 700 to 400, and the red CTA reads thinner and less like a button. Swapping in a mono with weights (Azeret, Spline Sans Mono) fixes that, but then B shares a family with A or C.
- **Prices are kept out of Bodoni on purpose** (the drama dial says 0–1 on pricing), so dollar amounts are in Schibsted at 800. Schibsted's tabular figures give the comma a figure width (`$2 , 250`), so the big price uses proportional figures and only the stacked row counts use tabular ones.
- FAQ questions move to Schibsted, sentence case. Didone caps in a 13-item list at 20px read fussy.

**Shots:** `specimens/b-*.jpg`.

---

## Direction C: Wide Angle

| Role | Face | Setting | Source / license |
| --- | --- | --- | --- |
| Display | **Mona Sans** (variable: wdth 75–125, wght 200–900) | **wdth 125**, wght 900, −0.03em | [Google Fonts](https://fonts.google.com/specimen/Mona+Sans), GitHub (Mona Sans Project), OFL 1.1 with Reserved Font Name "Mona" |
| Body | Mona Sans, same file | wdth 100, wght 400 | same |
| Accent | Mona Sans at **wdth 75**, same weight | a width shift inside one family | same |
| Utility | **Spline Sans Mono** (variable: wght 300–700) | 500 labels, 700 buttons | [Google Fonts](https://fonts.google.com/specimen/Spline+Sans+Mono), Eben Sorkin / SorkinType, OFL 1.1 |

**Weight on the wire:** 135 KB.

**Why consider it:** it keeps the "one family, two voices" width instrument, but flips it: wide and heavy where Archivo is narrow and heavy. The width-shift accent ("VIDEO FIRST." at 75%) uses the same idea as the old italic guest without a second face.

**Why it ranks third:**
- **Phone hero drops to 30px.** "YOUR CREATIVE" is 8.8em wide at 125%.
- Desktop titles step down about 40% to keep their line breaks. Wide caps read like streetwear or sportswear before they read like cinema.
- Mona Sans is GitHub's typeface. That association is strong with exactly the tech-literate founders we sell to, and Impeccable's detector flags it as an overused font.
- **What changed:** sanctioned openings are inverted. Plan-card lines, prices and FAQ questions narrow to 100% (was opening 62 → 68 / 78). Prices hold up well at 100% / 800.

**Shots:** `specimens/c-*.jpg`.

---

## Recommendation: A, Title Card (with the A2 accent rule from Dec 3)

- **It's the only direction that survives the phone.** Hero stays at 48px, plan cards don't re-wrap, the cross-out holds at 22vw. B and C both shrink the hero by more than a third on a 390px screen.
- **It changes the voice where it counts.** The serif body and the heavy/hairline title-card move are what stop it reading as an "AI studio" page. A new condensed sans alone wouldn't (see the Anybody and Pathway probes below).
- **License and cost:** all OFL from Google Fonts, self-hosted, no paid font needed. 27 KB lighter than today, arrows included.
- **Next to the logo:** HELL YE▲H is a drawn condensed grotesque. Big Shoulders sits near it in spirit without copying it: taller, squarer, lighter shoulders. Bodoni would fight the mark; Mona Sans at 125% would dwarf it.
- **Tradeoffs:**
  - It's still a condensed display face, so the difference from Archivo has to come from the serif body and the hairline accent. Keep both, or it slides back toward default.
  - Literata adds a third voice where Archivo did body and display alone.
  - Big Shoulders' light weights turn sporty if overused.

If Dustin wants more poster drama for the hero only, B's Bodoni Moda is the one to keep in a drawer for campaign art (OG image, launch stills). That's inside film or still frames, not UI type.

**If A is approved, the follow-up work (not done here):**
1. Move the three WOFF2s to `fonts/` and rebuild Azeret with the arrow range.
2. Swap the `@font-face` blocks and `:root` vars in `css/site.css`, and add the explicit display family to the selectors listed in `roles.css`.
3. Update the preload links in `src/page.html` and run `python3 src/build.py`.
4. Update `DESIGN.md` and `BRAND.md` section 5 (Single-Stretch Rule → weight steps; Italic Guest Rule → Hairline Guest Rule, with the A2 inversion: HELL YEAH is never the quiet part). Draw ✕ / ✓ as SVG.

---

## What I rejected and why

| Face | Why not |
| --- | --- |
| Inter, Geist, Satoshi, General Sans, Clash Display | The default "startup / AI SaaS" stack. Exactly the read we're escaping. |
| Instrument Serif clones as one-word guests: Playfair, Cormorant, DM Serif, Gloock-as-guest | Same trick, new face. The brief rules this out. |
| **Fraunces** (Heather's optional C accent) | The "soft wonky serif" is the 2025–26 swap-in for Instrument Serif, and it's on Impeccable's list of overused defaults. |
| **Newsreader** (Heather's A body) | Good text face, but also on that list. Literata does the same job with more heft on near-black. |
| **Pathway Extreme** (Heather's C) | Probed on the real hero (`specimens/reject-pathway-hero-desk.jpg`). Its narrowest width is 75%, so at 900 it reads as a generic heavy grotesque, closer to a Franklin than to anything new. It doesn't prove the "can't look like Archivo" test. |
| **Anybody** (wdth 50–150) | Probed (`specimens/reject-anybody-hero-desk.jpg`). At wdth 60 / 900 it is nearly indistinguishable from Archivo 62. Same fingerprint, different name. |
| Bebas Neue, Anton, Oswald, League Gothic | Meme-poster and YouTube-thumbnail defaults. Cheap at our sizes. |
| Space Grotesk / Space Mono, IBM Plex, Syne, JetBrains Mono, Geist Mono | Developer-tool or template signals. |
| Melodrama, Synonym (Fontshare) | Not rejected on taste. They're untested, because Fontshare was blocked from this session. B uses Bodoni Moda as the free stand-in. |

## Notes for Cody / Dustin (not acted on)

- `brand/home-copy.md` and the Dec 3 `BRAND.md` / `CLAUDE.md` live on `brand-guide`. This branch was cut before them. I read them from `origin/brand-guide` and didn't merge them in.
- ✕ vs ×: the ticker and Markup labels use ✕, which no candidate face has. Switching to × is a copy change, so it's Dustin's call. Drawing the marks as SVG icons avoids the question.

- The live cross-out section reads **"Hell no / Hell yeah."** (`src/page.html`, `#cross`, and its `.sr` heading). `CLAUDE.md` says the tagline is "Hell Nah", not "Hell no". The specimen strip uses "nah". The live copy is unchanged because copy edits need Dustin's approval.
- Harness gotchas for anyone extending `shoot.mjs`:
  - `src/page.html` re-appends `css/pack.css` after load, so injected overrides at equal specificity lose to it. Wait for network idle (done here).
  - `#cards` *is* the `.pull` section, so write `#cards .price b`, not `#cards .pull .price b`.
  - In the shots the deck runs in `html.pack-static` mode, whose `#cards` size rules outrank plain class selectors.
