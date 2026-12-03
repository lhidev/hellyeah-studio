# Font re-evaluation brief — Hell Yeah Studio

Paste this entire file into Claude Code as the brief. Work in the `lhidev/hellyeah-studio` repo.

**From:** Dustin Bauman, via Heather (business director), Dec 2, 2026, CST.
**Why:** The current pairing — Archivo, JetBrains Mono, and Instrument Serif — is starting to read like a default “AI-generated studio site.” We want a second pass with your design plugins and skills, not a typographic remix of the same three faces.
**Status of this brief:** The “starting-point directions” at the end are Heather’s suggestions only. Re-evaluate from the constraints, not from a duty to use those three. You may reject all of them. **Superseded on red and on the pairing:** `BRAND.md` v1.4 (Dec 3, 2026) makes red the editor's pen, and locks Direction A + A2. The CTA-only lines below were the constraint on Dec 2.

---

## How to work

1. **Branch only. Do not merge, do not open a PR unless asked, do not push to main.** Create a branch (suggested: `font-pass`) and do all type experiments there.
2. Read `BRAND.md` (voice, offers, the red rule, the drama dial) and `DESIGN.md` / `css/site.css` (tokens and type roles). Offers and copy are in flux (see `BRAND.md` section 2). Do not invent clients, results, or prices. Do not change offer copy in this pass.
3. Keep Studio Black (`#0B0B0B`) and Printer’s Bone (`#F2EDE4`) as the stage and the type color. Signal Red (`#FF3B1F`) follows `BRAND.md` v1.4: red is the editor's pen, and only the CTA button is solid red. Decorative red inside films, stills, and the logo’s notched delta may stay. Do not introduce a new brand color to “help” the type.
4. Keep the logo (HELL YE▲H, notched delta A, round 3 V2) as-is. You are replacing the *pairing*, not the mark.
5. Self-host any font you recommend, the way we do today (`fonts/` + `@font-face`). No runtime Google Fonts CSS import on the live page.
6. Honor `prefers-reduced-motion`, 44px touch targets, and existing layout breakpoints (900px primary). Type can reflow; don’t rebuild the site around a specimen.

---

## Current fonts, from the repo

All three are self-hosted OFL files:

| Family | Files | Axes | CSS variables |
| --- | --- | --- | --- |
| **Archivo** (variable) | `fonts/Archivo-var.woff2` (`src/Archivo.ttf` is the source) | Weight 100–900, width (`wdth` / `font-stretch`) 62%–125% | `--disp: "Archivo", "Arial Narrow", Impact, sans-serif` |
| **Instrument Serif** | `fonts/InstrumentSerif-Italic.woff2`, `fonts/InstrumentSerif-Regular.woff2` | Weight 400 only. Regular is loaded; the live role is italic. | `--serif: "Instrument Serif", Georgia, serif` |
| **JetBrains Mono** (variable) | `fonts/JetBrainsMono-var.woff2` | Weight 100–800 | `--mono: "JetBrains Mono", ui-monospace, Menlo, monospace` |

Declared in `css/site.css` `@font-face` and `:root`. Design-system commentary is in `DESIGN.md` and `.impeccable/design-full.md`.

### Where each role is used (`css/site.css` and `css/pack.css`)

**Display — Archivo at `font-stretch: 62%`, weight 900, uppercase, tracking about −0.015em** (class `.disp`):
- Hero `h1`, including the stacked “Your creative / department.”
- Section `h2`, the `.big` full-bleed titles (`#h-why`, work, FAQ), compare headings (Hell Nah / HELL YEAH), the cross-out punchline, the tape/marquee, founder `h2`, pricing `.deal-title`
- Plan-card outcome lines and row counts use a sanctioned opening to **68%** stretch (`.outcome`, `.rows b` in `css/pack.css`)
- FAQ questions open to **78%** stretch so long lines fit (`font-stretch: 78%` in `css/site.css`)
- Display sizes: hero around `min(108px, 12.4cqi)` (larger on desktop), section titles `clamp(40px, 8.6vw, 124px)`, `.big` up to `min(148px, 11vw)`, compare `h3` `clamp(48px, 6vw, 96px)`

**Body — the same Archivo family at default stretch 100%, weight 400**:
- `body` is 17px / line-height 1.5
- Lede, prose, founder bio, compare bullets: `clamp(16px, 1.25vw, 19px)`, measure `--measure: 38rem`
- Form `<select>` also uses `--disp` (Archivo), not mono

**Utility / mono — JetBrains Mono, typically weight 500 (buttons 700), 11–12px, uppercase, tracking 0.12–0.14em** (class `.mono`):
- Nav links, the motion toggle, film-deck chips and slate labels (“REC 001”)
- Primary and ghost **buttons** (`.btn`: 12px, weight 700, tracking 0.12em, uppercase)
- Offer names, cadence lines, form labels, FAQ chrome, footer, dialogs, error text
- Caption metadata on work tiles

**Italic accent — Instrument Serif italic, weight 400, tracking −0.02em, `text-transform: none`** (class `.it`):
- One guest phrase per headline, by rule (“Video first.”, “Every frame.”, “else’s.”, “questions.”)
- Never body, never lists, never labels
- Today some `.it` guests are also colored Signal Red (e.g. `.hero h1 .it`). That red-on-headline is **to-be-removed**. `BRAND.md` v1.4 never uses red on headline words. Don’t build a pairing that depends on a red italic to land.

The logo wordmark is a drawn mark, not these fonts. Don’t try to typeset HELL YE▲H in the new display face as a logo replacement.

---

## Why this pairing reads generic

This is a taste problem, not a craft problem. The current stack is competent and consistent. It also looks like a lot of 2024–2026 “AI studio / brutalist SaaS / Framer template” pages:

- **Archivo at wdth 62 / weight 900** is a very common “loud condensed grotesque” move. The width-axis trick is distinctive in theory and, in practice, over-copied.
- **Instrument Serif as a one-word italic guest** inside a compressed black headline is one of the most repeated AI-site clichés (alongside Playfair and Cormorant used the same way).
- **JetBrains Mono** reads as a default developer-tool face. Fine for a docs site; a little off for a film-studio / store-department brand that wants to feel expensive.

The goal is a pairing that still feels like Hell Yeah — dramatic, movie-caliber, premium, with a Gen Z edge — and does **not** feel like a mid template.

---

## Brand constraints (from `BRAND.md`)

Hold these while you explore. If a direction breaks them, drop the direction.

- **Positioning:** we take a founder-led Shopify store from Hell Nah to HELL YEAH. Store and creative department in one. Video-capable, not an “AI video studio.”
- **Tone:** cocky, specific, cinematic, honest. Hype in the hero and section openers; pricing, scope, and results stay clean.
- **Visual:** overly dramatic but polished. Movie-caliber. A frame should earn a HELL YEAH. Nothing cheap, nothing template-y, nothing “AI-generic.”
- **Stage:** Studio Black `#0B0B0B` and Printer’s Bone `#F2EDE4`. Ash Bone `#B7B1A6` for secondary text. Hairline `rgba(242, 237, 228, 0.16)`.
- **Red:** `#FF3B1F` is the editor's pen (`BRAND.md` v1.4). Only the CTA button is solid red. Logo delta and in-frame creative may stay red. Never use red on headline words, prices, or offer cards.
- **Gold:** `#C8A96A` is a rarity token, not a type color, and may retire with the old plan card. Don’t lean on gold to make a heading work.
- **Layout habits to respect, not necessarily keep verbatim:** sharp corners on UI; flat surfaces; film grain; Archivo’s *role* as a width-axis instrument may be replaced, but whatever you pick must still shout at display size and read at body size, or you split those roles cleanly across two families.
- **Voice in type:** short, decisive, often uppercase display. The italic guest is optional in a new pairing — keep the idea of one accent moment if it helps, but don’t recreate Instrument Serif’s exact trick just to have a trick.
- **Founder / team:** we/our team voice. Dustin is the face, founder and lead. No one-man language in any specimen copy you set.

Drama dial, for type: hero and section openers can go to 4–5; pricing cards stay at 0–1 (clean, exact, no theatrical faces on dollar amounts).

---

## Roles a new pairing must cover

| Role | Job | Must pass |
| --- | --- | --- |
| **Display** | Hero and section titles, compare headings, punchlines | Reads at ~40–148px, often uppercase. Has to feel like a title card, not a newsletter. Tight leading is part of the current look; you may keep or rethink it. |
| **Body** | Lede, prose, founder bio, FAQ answers, compare bullets | Comfortable at 14–19px, 38rem measure, on near-black. Printer’s Bone on Studio Black, no thinning or shimmer. |
| **Utility / mono** | Nav, buttons, chips, labels, prices’ supporting lines, form chrome, slate labels | Legible at 10–12px, uppercase-friendly, tabular-ish numbers a plus. Must work on the CTA button. |
| **Optional accent** | One guest phrase in a headline | Only if it earns its place. Not required. Never for body. |

A single variable family that honestly covers display *and* body (the way Archivo does via width) is welcome if it doesn’t look like Archivo. A two- or three-family pairing is also welcome. Four families is too many.

---

## Requirements for any font you recommend

- **Web licensing you can actually ship.** Prefer **free and open** (OFL, SIL, or an equivalent) or **Fontshare’s free license**, or a similarly clear free commercial license. **Google Fonts** and **Fontshare** are the preferred sources. If a face is paid, flag it clearly with the foundry, a current price or price range, and whether a self-hosted web license is included. Do not put an unpaid paid font into the branch as if we own it.
- **Variable font where possible**, especially for display (weight, and width if the design depends on condensation). Static files are acceptable for a small accent family.
- **Performance:** self-hosted WOFF2, latin (and latin-ext if needed) subset preferred, `font-display: swap`. Don’t add four 200KB files if one variable will do.
- **Legibility at small sizes:** utility/mono at 10–12px, body at 14–16px on a phone, all on `#0B0B0B` in `#F2EDE4`. Print a phone-width crop, not just a desktop hero.
- **Language:** English first. We don’t need a huge language set, but basic typographic niceties (real apostrophes, tabular or lining figures for prices) matter.
- **No lookalike / ripoff of a paid face** passed off as the real thing.

---

## What to deliver

**Three distinct pairing directions**, not three cousins. If two directions share a family, that’s fine; the *voices* should not.

For **each** direction:

1. Family names, exact styles/axes, source (URL), license, and whether it’s variable.
2. Which family takes display, body, utility/mono, and (if any) accent.
3. A short rationale: why this is Hell Yeah, and why it doesn’t feel like a template.
4. **A type specimen rendered on the actual hero and pricing sections** of the site (the current `src/page.html` / built `index.html` is fine — don’t wait for the offer-swap). Replace the faces, keep the layout. Capture:
   - the hero (headline, italic guest if any, lede, primary + ghost CTA, a bit of the film deck chrome)
   - the pricing section (section title, both plan cards, prices, row counts, card CTAs)
   - a phone-width crop of both
5. Notes on anything that breaks (FAQ at 78% stretch, pack-card 68% stretch, button labels, the cross-out). If a width axis goes away, say how you replaced those sanctioned openings.

Then:

6. **One recommendation**, with a clear why — including tradeoffs (license, file size, how it feels next to the existing logo).
7. A short “what I rejected and why” so we don’t relitigate obvious no’s (Inter, Geist, Satoshi-as-default, another Instrument Serif clone, etc.).

Leave the work on the branch. Do not merge. If you need a paid font to make the *best* direction, recommend it with the price and also name a free fallback so we can look at both.

---

## Starting-point directions (Heather — optional, not assigned)

These are a starting point only. Verify licenses and pages yourself; don’t take the URLs below as a substitute for checking. Reject any that feel generic once you see them on our hero.

### A. Title card (all Google Fonts, OFL, variable)

- **Display:** [Big Shoulders Display](https://fonts.google.com/specimen/Big+Shoulders+Display) — tall, condensed, billboard / film-credit, less of a template default than Archivo.
- **Body:** [Newsreader](https://fonts.google.com/specimen/Newsreader) — editorial serif, built to read at text sizes, Production Type.
- **Utility:** [Azeret Mono](https://fonts.google.com/specimen/Azeret+Mono) — geometric mono (Displaay). Less “VS Code default” than JetBrains Mono.
- **Accent:** none; Newsreader italic can guest if needed.
- **Why consider it:** prestige title card plus magazine body. Pricing stays calm in Newsreader or Azeret, not in the display face.
- **Watch-outs:** Big Shoulders can feel sports/NBA if you over-use the light weights; keep display black and tight. Newsreader on a near-black stage needs a real stress test at 16px.

### B. Prestige poster (Fontshare + Google)

- **Display:** [Melodrama](https://www.fontshare.com/fonts/melodrama) — Fontshare free license, high-contrast display serif, very “poster / title.”
- **Body:** [Synonym](https://www.fontshare.com/fonts/synonym) — Fontshare free license, a grotesk with a slightly technical cut; less baked-in than Satoshi or Clash as the default “startup” body.
- **Utility:** [Fragment Mono](https://fonts.google.com/specimen/Fragment+Mono) — Google Fonts, OFL.
- **Accent:** optional; Melodrama already is the drama, so don’t add a fourth.
- **Why consider it:** the display does the HELL YEAH; body and UI stay modern and sharp. Strong Gen Z/fashion-poster energy without Comic-Sans-of-the-2020s typography.
- **Watch-outs:** high-contrast serifs fall apart in all-caps at mid sizes and in tight motion titles (the cross-out, the tape). If Melodrama fails those, say so and don’t force it. Confirm Fontshare’s current license (free for commercial use, no resale of the files) before recommending we ship it.

### C. Keep a width axis, leave Archivo (Google Fonts, OFL, variable)

- **Display (and possibly body):** [Pathway Extreme](https://fonts.google.com/specimen/Pathway+Extreme) — a real width + weight variable, so we can keep the “one family, two voices” idea without Archivo’s fingerprint.
- **Body (if Pathway’s text optical isn’t enough):** [Onest](https://fonts.google.com/specimen/Onest) — a clean grotesque that isn’t Inter or Geist.
- **Utility:** [Spline Sans Mono](https://fonts.google.com/specimen/Spline+Sans+Mono) — variable, OFL.
- **Optional accent:** [Fraunces](https://fonts.google.com/specimen/Fraunces) italic — variable, Undercase Type, a soft “wonky” serif that is *not* the Instrument Serif guest trick.
- **Why consider it:** closest to our current system (width as the instrument) without looking like every other AI studio. Fraunces, if used, should be rarer and warmer than Instrument Serif, or dropped.
- **Watch-outs:** Pathway Extreme is still a condensed grotesque; if the whole point is “this can’t look like Archivo,” this direction has to prove the difference on the actual hero, not on a font site. Don’t use both Onest and Pathway if one family will do.

Again: these are prompts, not a shortlist you must pick from. Your recommendation can be a fourth direction.

---

## Out of scope

- New logo, new colors, new offers, or copy changes beyond what’s needed to set a specimen (you may set “Your store, from Hell Nah to HELL YEAH.” on the hero if you want the specimen on-strategy; don’t rewrite the pricing offers).
- Paid Higgsfield or any paid image/video generation.
- Merging, opening a PR, or deploying.
