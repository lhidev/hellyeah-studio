---
name: Hell Yeah Studio
description: AI product video that gets a hell yeah.
colors:
  ink: "#0b0b0b"
  ink-2: "#141414"
  ink-3: "#1c1c1c"
  bone: "#f2ede4"
  mute: "#b7b1a6"
  red: "#ff3b1f"
  gold: "#c8a96a"
  line: "rgba(242, 237, 228, 0.16)"
typography:
  display:
    fontFamily: "\"Archivo\", \"Arial Narrow\", Impact, sans-serif"
    fontSize: "clamp(40px, 11vw, 148px)"
    fontWeight: 900
    lineHeight: 0.88
    letterSpacing: "-0.015em"
    fontVariation: "\"wdth\" 62"
  headline:
    fontFamily: "\"Archivo\", \"Arial Narrow\", Impact, sans-serif"
    fontSize: "clamp(40px, 8.6vw, 124px)"
    fontWeight: 900
    lineHeight: 0.88
    letterSpacing: "-0.015em"
    fontVariation: "\"wdth\" 62"
  title:
    fontFamily: "\"Archivo\", \"Arial Narrow\", Impact, sans-serif"
    fontSize: "clamp(26px, 2vw, 32px)"
    fontWeight: 900
    lineHeight: 0.95
    fontVariation: "\"wdth\" 62"
  body:
    fontFamily: "\"Archivo\", \"Arial Narrow\", Impact, sans-serif"
    fontSize: "clamp(16px, 1.25vw, 19px)"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "\"JetBrains Mono\", ui-monospace, Menlo, monospace"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "0.14em"
  italic:
    fontFamily: "\"Instrument Serif\", Georgia, serif"
    fontSize: "1em"
    fontWeight: 400
    letterSpacing: "-0.02em"
rounded:
  card: "20px"
  card-desk: "24px"
  trading-card: "22px"
  pill: "999px"
  circle: "50%"
spacing:
  pad: "clamp(20px, 4vw, 64px)"
  section: "clamp(72px, 10vw, 140px)"
  measure: "38rem"
  nav-h: "76px"
components:
  button-primary:
    backgroundColor: "{colors.red}"
    textColor: "{colors.ink}"
    rounded: "0"
    padding: "14px 18px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    rounded: "0"
    padding: "14px 18px"
    height: "48px"
  button-ghost-hover:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
  button-plan:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    rounded: "0"
    padding: "12px 16px"
    height: "48px"
  button-plan-premium:
    backgroundColor: "{colors.red}"
    textColor: "{colors.ink}"
    rounded: "0"
    padding: "12px 16px"
    height: "56px"
  plan-card:
    backgroundColor: "#101010"
    textColor: "{colors.bone}"
    rounded: "{rounded.trading-card}"
    padding: "22px 20px 18px"
  plan-card-premium:
    backgroundColor: "#0d0c0a"
    textColor: "{colors.bone}"
    rounded: "{rounded.trading-card}"
    padding: "26px 22px 22px"
  button-sm:
    backgroundColor: "{colors.red}"
    textColor: "{colors.ink}"
    rounded: "0"
    padding: "10px 14px"
    height: "44px"
---

# Design System: Hell Yeah Studio

## Overview

**Creative North Star: "The Director's Cut / Hell Yeah or Hell No"**

Every surface is composed like a film frame: intentional, pre-planned, no wasted real estate. The base palette is Studio Black and Printer's Bone — a near-dark stage and a warm proof — with a single red accent that fires like a stage light on exactly the thing that matters. The studio discipline is real: type is measured, the process is numbered, the grid has purpose. But underneath the craft is a punk refusal to hedge. Every layout choice is a hell yeah or it's cut. No corporate grey zones. No decorative softness. Restraint in the layout, attitude in the words.

The typography instrument is Archivo's variable width axis. At 62% stretch and weight 900, it delivers compressed billboard capitals — the brand's loudest voice. At 100% stretch and weight 400, the same family becomes clean readable prose. The system does not pair two families for display and body; it stretches one family across its range. Instrument Serif italic appears as a one-word contrasting accent inside display headlines — never for body content, never for more than a phrase. JetBrains Mono handles every label, number, timestamp, and UI string.

Surfaces are flat by default and separated by a bone hairline at 16% opacity. Two elements per page earn an offset-block shadow: the founder portrait plate (red offset) and the brand-read form card (translucent ink offset on the red section). Film artifacts — the hero deck cards, the foil pack and the plan cards pulled from it — get cinematic depth: deep blur shadows, inner rings, rounded screen corners. A fixed film grain overlay at 22% opacity (overlay blend mode) runs across the entire site: the texture is part of the material. The page has two set pieces that carry the brand's punchline: the scroll-locked **Hell no / Hell yeah** cross-out, and the **foil pack** that rips open to deal the plans.

**Key Characteristics:**
- Near-black stage, Printer's Bone type, one red accent; gold only on the pack and the HELL YEAH plan
- Archivo at two extremes: 62% condensed black for every headline, 100% weight 400 for prose
- Instrument Serif italic as a rare inline contrast moment — never body copy, never more than a phrase
- Sharp corners on UI; rounded corners only for film artifacts (deck cards, plan cards) and circular controls
- Flat-with-hairlines by default; two focal pieces per page earn the offset-block shadow
- Site-wide film grain overlay (opacity 0.22, `mix-blend-mode: overlay`)
- Motion is intentional: scroll-locked cross-out, card-flip hero deck, foil-pack rip, wipe-reveal on the versus panel

## Colors

A three-tier palette: a near-black stage, a warm bone, a single-channel red, and one reserved gold that belongs to the foil pack and the premium plan.

### Primary

- **Signal Red** (`#ff3b1f`): The single primary accent. Primary CTA buttons, the versus YES panel, the brand-read section ground, accent words in headlines (`.red` class), the cross-out strike, the scroll-progress bar, focus rings, hover underlines, the HELL YEAH price, and state-active controls. Used for heat and conviction, never decoration. See **The Heat Rule** below.

### Neutral

- **Studio Black** (`#0b0b0b`): The stage. Background for the entire site, the mobile menu, the brand-read form interior, the before/after label chip, and modal dialogs.
- **Deeper Black** (`#141414`): Tile and hero deck card surfaces — one step above the stage without breaking the monochrome depth.
- **Hover Black** (`#1c1c1c`): Hover state for step cells and other interactive dark surfaces.
- **Printer's Bone** (`#f2ede4`): Primary text color, the logo, ghost button strokes, the before/after handle, and the bone marquee tape. The warmth offsets the near-black stage and prevents pure-white harshness.
- **Ash Bone** (`#b7b1a6`): Secondary text — captions, metadata, form labels, placeholders, FAQ answers, plan cadence lines. The muted layer between bone and the stage.
- **Hairline** (`rgba(242, 237, 228, 0.16)`): The border weight for UI throughout the site. Internal dividers, tile borders, versus grid gaps, and section separators use this value. Film artifacts carry their own inner ring instead (see Elevation & Depth).

### Tertiary

- **Holo Gold** (`#c8a96a`): The rarity colour. It lives on the foil pack, the holo call-out during the rip, and the HELL YEAH plan card: its foil frame, plan name, rarity tag, offer line, and row counts. Never on standard UI, never on the Heck Yeah card.

### Named Rules

**The Heat Rule.** Red marks a claim or an action — not a pattern. It is correct on a primary CTA, the conviction moment in an animation, an accent word in a headline, a price being claimed, and an active/focus state. It is wrong as a background wash, a decorative stroke, or a pattern fill on a neutral surface. When in doubt: is this element making a claim? If not, it doesn't earn red. (The brand-read section's full red ground is the one deliberate exception: the whole section is the action.)

**The Bone-or-Mute Rule.** Body text is Printer's Bone (`#f2ede4`). Supporting text — captions, labels, secondary copy — is Ash Bone (`#b7b1a6`). These are the only two text colors on dark surfaces. No intermediate value.

**The Rarity Rule.** Gold means "ultra rare." It belongs to the pack and to the top plan, so a visitor reads the HELL YEAH card as the pull worth having. Spending gold anywhere else devalues it.

## Typography

**Display Font:** Archivo (variable, `"wdth" 62`, weight 900, uppercase)
**Body Font:** Archivo (variable, default stretch, weight 400) — the same family, different axis position
**Italic Accent:** Instrument Serif (italic, weight 400) — inline accent only
**Label/Mono Font:** JetBrains Mono (variable, weight 500, uppercase)

**Character:** Archivo's variable width axis is the system's primary instrument, not a secondary one. The compressed black end (62% stretch) is the brand's loudest voice: aggressive, tall, condensed. The full-width end (100% stretch, weight 400) is the neutral canvas for prose and lede copy. This is not a traditional display-plus-body pairing — it is one family playing two roles. Instrument Serif italic slips in as a warm contrast inflection, a single italic phrase inside a wall of condensed black. JetBrains Mono is the data layer: timestamps, numbers, process markers, UI labels.

### Hierarchy

- **Display** (Archivo, `"wdth" 62`, weight 900, `clamp(40px, 11vw, 148px)`, line-height 0.88, letter-spacing −0.015em, uppercase): Hero headings, the cross-out words, and the largest marquee text. Text-stroke variant (transparent fill, 1.5px red stroke) used for the process step numbers.
- **Headline** (Archivo, `"wdth" 62`, weight 900, `clamp(40px, 8.6vw, 124px)`, line-height 0.88, uppercase): Section h2 headings. The `.big` modifier pushes to `min(148px, 11vw)` for full-bleed section titles.
- **Title** (Archivo, `"wdth" 62`, weight 900, `clamp(26px, 2vw, 32px)`, line-height 0.95, uppercase): Step headings, tile captions, the founder name plate. Plan-card headlines and row counts open to `"wdth" 68` so long outcome lines stay legible in a narrow card; the HELL YEAH headline runs larger than Heck Yeah's (`clamp(42px, 12vw, 56px)` on phones, 38px on desktop).
- **Body** (Archivo, default stretch, weight 400, `clamp(16px, 1.25vw, 19px)`, line-height 1.5): Lede copy and founder bio. Max line length 34–38rem (`--measure`).
- **Label** (JetBrains Mono, weight 500, 12px, letter-spacing 0.14em, uppercase): All metadata — tile numbers, tile captions, button text, nav links, form labels, timestamps, chips, the plan name and cadence lines.
- **Italic Accent** (Instrument Serif italic, weight 400, `1em` relative, letter-spacing −0.02em): The `.it` class. Used to inflect a single word or short phrase within a display headline — the brand's declarative moment ("Video first.", "Every frame.", "say hell yeah."). Never used for body text, never for more than a phrase. The founder bio's one-line beat is the single body-level exception.

### Named Rules

**The Single-Stretch Rule.** Archivo at `"wdth" 62` (or `font-stretch: 62%`) is the brand voice. At 100% it is the neutral canvas. Never approximate 62% with a heavier weight or a different condensed family; the specific stretch value is the identity. Display, headline, and title text carry this variation; the only sanctioned openings are 68% for plan-card headlines and counts and 78% for FAQ questions, where the copy runs long at small sizes.

**The Italic Guest Rule.** Instrument Serif italic is a one-word guest, not a resident. One italic phrase per headline, maximum. It is never used for lists, body paragraphs, or any text at label scale.

## Layout

The site is a single scrolling page, full-width, dark-stage base. Horizontal padding is `--pad: clamp(20px, 4vw, 64px)` applied via `.wrap`.

**Primary breakpoint: 900px.** Below 900px: single-column layouts, the mobile menu, the hero deck stacks under the headline, the foil pack is interactive (rip to deal the plans), and the plan cards stack with HELL YEAH second as the climax of the deal. From 900px: two-column hero (copy + film deck), desktop nav, and the plans show straight away in a two-column layout — heading left, both cards right, HELL YEAH lifted slightly above Heck Yeah.

**Secondary breakpoints:** 420px (nav CTA switches from "Free brand read" to "Brand read"), 600px (offset-block shadows shrink, the form stamp tucks onto the corner), 1000px (two-column founder-adjacent layouts: before/after, the brand-read section, the FAQ's two answer columns).

**Section rhythm:** `clamp(72px, 10vw, 140px)` top and bottom padding on main `.block` sections. The `flush` modifier reduces top padding for sections that follow the work grid.

**Grid system:** No utility grid. Each section uses a bespoke grid. The work reel is a 2-column grid on phones (the first tile spans both columns at 4:5) and a horizontal scroll-snap filmstrip of 9:16 tiles on desktop. The versus comparison and step cells use grids with `2px` gaps filled by the `--line` color — cells separated by hairline gaps rather than individual borders.

**Numbering:** Numbers carry sequence, not decoration. The process steps are numbered 01–04 and the reel tiles 01–07, in outlined display type and JetBrains Mono respectively. Sections do not carry eyebrow labels; the headline speaks for itself.

**Touch:** Every control is at least 44px tall. Form fields keep a scroll margin under the fixed nav, and controls use `touch-action: manipulation`.

## Elevation & Depth

The system is flat by default. Surfaces sit on the Studio Black stage, separated by the Hairline border. No ambient drop shadows on UI elements. Depth is created by the stage color itself, by the hairline, and by the two permitted shadow types.

**Offset-block shadow:** a hard, zero-blur offset. Applied to exactly two focal UI pieces per page — the founder portrait plate (`12px 12px 0 #ff3b1f`, `10px` below 900px) and the brand-read form card (`14px 14px 0 rgba(0, 0, 0, 0.28)` on the red section, `8px` below 600px). No hover-triggered shadow; use a border or color change instead.

**Cinematic blur shadow:** deep, soft, layered shadows with an inner ring. Reserved for film artifacts. Hero deck cards: `0 24px 60px rgba(0, 0, 0, 0.5)` plus `inset 0 0 0 1px rgba(255, 255, 255, 0.12)`. Plan cards: `0 18px 40px rgba(0, 0, 0, 0.42), 0 40px 80px rgba(0, 0, 0, 0.28)` with a 1px inner ring. The HELL YEAH card swaps the inner ring for a 1.5px gold foil frame and adds a faint red under-glow (`0 28px 70px rgba(255, 59, 31, 0.18)`).

**Small affordances:** The before/after slider handle (`0 12px 28px rgba(0, 0, 0, 0.35)`) and the form stamp's drop shadow (desktop only) may keep their shadows. Text-shadow is permitted only for legibility over video. No ambient drop shadows elsewhere.

**Material layers:** the fixed film grain (overlay blend) sits above everything. The nav goes solid on scroll: `rgba(11, 11, 11, 0.88)` with a 16px backdrop blur on pointer devices, and a near-solid `rgba(11, 11, 11, 0.95)` without blur on touch screens, where a live blur costs scroll smoothness.

### Named Rules

**The Flat-By-Default Rule.** A surface is flat unless it is a focal piece (offset-block) or a film artifact (cinematic blur). Two focal UI pieces per page maximum. Everything else uses a hairline border.

**The No-Hover-Shadow Rule.** Hover states never add or grow a shadow. Use a background color shift (`--ink-3`), a border color change to red, or a small tilt on film artifacts. A new shadow on hover reads as an unexpected lift — this system stays on the stage.

**The Smooth-Thumb Rule.** On touch screens, nothing repaints continuously while the visitor scrolls: no live backdrop blur, no spinning filtered SVG. The look survives; the per-frame cost does not.

## Shapes

The system's form language is sharp by default and rounded only for film artifacts and circular controls.

**UI surfaces (border-radius: 0):** Buttons, inputs, tiles, section blocks, the versus grid, step cells, the before/after slider frame, the form card, modal dialogs, and square chips. Sharp corners are the system default for all interactive and informational surfaces.

**Film artifacts (20–24px):** The hero deck cards use `20px` on phones and `24px` on desktop. The plan cards are trading cards pulled from the foil pack and use `22px`. This rounding signals "object from the film" — a contained artifact, not a UI card. Buttons inside a plan card stay sharp.

**Pill (999px):** The status chip on hero deck cards and the "★ Ultra rare" tag on the HELL YEAH card. Small floating labels that read as badges, not blocks.

**Circle (50%):** The play mark on reel tiles, the FAQ +/− toggle, the custom cursor, the before/after slider handle, and the brand-read stamp. Pure geometric circles for affordances and seals.

**Inset ring:** The ghost button uses `box-shadow: inset 0 0 0 1.5px #f2ede4`; the outlined plan button uses the same stroke at 50% bone. The deck card uses `inset 0 0 0 1px rgba(255, 255, 255, 0.12)`. These inset strokes count as borders, not shadows.

### Named Rules

**The No-Round-UI Rule.** A rounded corner on a UI surface (button, input, form card, section block) is wrong. Only film artifacts — deck cards and plan cards — and geometric controls earn radius. When something looks too hard, solve it with spacing or color — not rounding.

## Components

### Buttons

Sharp, full-flood hover. The bone wipe rises from below — not a cross-fade, a physical flood.

- **Shape:** Sharp corners (border-radius: 0) on all variants
- **Primary:** Signal Red background, Studio Black text. Mono 12px, weight 700, 0.12em tracking, uppercase. 48px min-height, `14px 18px` padding. Hover: Printer's Bone flood from bottom; text stays Studio Black.
- **Small variant:** Same as primary at 44px min-height, `10px 14px` padding, 11px font-size. Used for the nav CTA.
- **Ghost:** Transparent background, Printer's Bone 1.5px inset stroke, Printer's Bone text. Hover: same bone flood from below.
- **Focus:** Bone outline (2px, 3px offset) on primary; red outline on ghost and nav links.
- **Active:** `scale(0.98)` — a small physical press response.
- **Arrow indicator (↗/→):** Translates `4px` right on hover. The arrow is always the last element in the button, never the only one.

### Chips

- **Square chip:** Square corners, `rgba(11, 11, 11, 0.78)` background, `rgba(242, 237, 228, 0.55)` border, Printer's Bone text, Mono 10px weight 500, 0.14em tracking. Leads with a 6×6px Signal Red square — a recording indicator meaning "this is real."
- **Film chip:** Pill on the hero deck cards, black at 62%, with a round dot in each film's own colour.

### Cards / Containers

- **Hero deck card:** 20px radius (24px desktop), Deeper Black background, cinematic blur shadow + inset ring. Three cards stacked like a hand of playing cards; the front card plays, the others fan behind it. Swipe or arrow keys move through the deck.
- **Film reel tile:** Sharp corners, Deeper Black background, Hairline border, `9:16` aspect-ratio. Mono tile number top-left, bottom caption on a dark gradient. Video loads near the viewport and plays only while visible. Hover: media scales 1.05×; play circle fades in.
- **Step cell:** Sharp corners, Studio Black background, Hairline border. 2px gap between cells (the gap is the border). Hover: Hover Black background. Number in display font with red text-stroke (transparent fill). Minimum height 240px.
- **Founder plate:** Sharp corners, an 8px Studio Black mat around the portrait, red offset-block shadow, name in condensed display and location in Mono over a bottom gradient. Fills the column on phones (max 420px).
- **Brand-read form card:** Sharp corners, Studio Black background, translucent ink offset-block shadow, floating on the Signal Red section. Interior padding `clamp(22px, 3vw, 36px)`. A Mono sheet head ("Brand read 00 / Free · 2 business days") over a hairline, which stacks into two lines on phones.

### Plan cards

Trading cards dealt from the foil pack. Two tiers, and the difference between them is the point.

- **Shared:** 22px radius, cinematic blur shadow, Mono plan name, condensed headline, a "50% off through [date]" offer line, a large condensed price with the standard price struck through, a Mono cadence line, and numbered deliverable rows split by hairlines.
- **Heck Yeah:** Dark sheet (`#101010`) with a 1px white inner ring. Bone price. The CTA is the outlined plan button — never solid red.
- **HELL YEAH (premium):** A 1.5px gold foil frame (a diagonal gold gradient), a warmer sheet (`#0d0c0a`) with a gold glow in the top-right corner, the plan name and offer line in Holo Gold, a "★ Ultra rare" gold pill, gold row counts, a Signal Red price, and the page's only solid red plan CTA (56px tall on phones). A single sweep of light crosses the foil once when the card lands (transform only; off with reduced motion or the motion toggle). Larger headline and price than Heck Yeah on phones; lifted 14px above it on desktop.
- **CTA behaviour:** Choosing a plan selects it in the brand-read form, briefly marks the plan field red, and scrolls to the form in place. No page reload.

### Inputs / Fields

- **Style:** No visible container. Bottom stroke only: `1.5px solid rgba(242, 237, 228, 0.35)`. Border-radius: 0. Background: transparent (the form card background shows through). Select is at least 48px tall.
- **Typography:** Archivo default stretch, weight 400, 18px (large enough that iOS does not zoom on focus). Placeholder in Ash Bone.
- **Focus:** Bottom stroke turns Signal Red. No outline, no glow.
- **Error:** Same red bottom stroke with an error message in a soft error tint (`#ffb2a6`) in JetBrains Mono 12px.
- **Labels:** Ash Bone, Mono 11px, uppercase — always above the input, not inside.

### Navigation

- **Style:** Fixed, full-width, `z-index: 50`. Three-column grid: logo left, centered nav links, CTA right.
- **Default:** Transparent with a vertical gradient scrim (ink 72% → 0%). Goes solid on scroll (`.solid`): blurred on pointer devices, near-solid without blur on touch.
- **Logo:** Inline SVG wordmark (HELL YE▲H), clamp width 118–156px (104px below 420px), Printer's Bone. The red delta (▲) lifts slightly on hover.
- **Nav links:** JetBrains Mono 12px. Hover: red 2px underline draws in from the left and retracts to the right.
- **CTA button:** Small variant (`.btn.sm`) at top right. Signal Red with the standard bone flood hover.
- **Mobile (< 900px):** Desktop links hidden, a Mono "Menu" button shown. Full-screen Studio Black overlay with display-weight links at `clamp(34px, 10.2vw, 84px)`.

### FAQ / Details

- **Style:** Stacked rows separated by a single Hairline border. No background, no padding container. Two answer columns from 1000px.
- **Summary:** Archivo `"wdth" 78`, weight 800, `clamp(18px, 1.7vw, 26px)`, uppercase. Hover: Signal Red. Flex row with the question left, the ± circle right.
- **Toggle (± circle):** 36×36px, Hairline border, 50% radius. Open: fills Signal Red, border Signal Red, icon Studio Black, rotated 45°.
- **Answer:** Ash Bone, Archivo default stretch 17px, 66ch max width, right padding 48px.

### Before/After Slider

A signature interactive component. No explicit UI chrome except the divider and handle.

- **Frame:** Sharp corners, Hairline border, `4:5` aspect ratio, `cursor: ew-resize`, vertical page scroll passes through on touch.
- **Divider line:** 2px Printer's Bone vertical stripe at the drag position.
- **Handle:** 56×56px circle, Printer's Bone background, `0 12px 28px rgba(0,0,0,0.35)` shadow. Chevron arrows in Studio Black.
- **Labels:** Square chips — left chip (Studio Black bg, Printer's Bone text) for BEFORE; right chip (Signal Red bg, Studio Black text) for AFTER.

### Hell No / Hell Yeah cross-out

The brand's punchline as a scroll piece. A pinned black stage holds "HELL NO" in giant bone display type; scrolling drives a thick red strike across it, a shake and flash on impact, then "HELL YEAH." slams in with a brief glitch. Progress is scroll-locked (about 2.4 viewport heights of travel). Without JavaScript or with reduced motion it renders as the finished state.

### Foil pack

The plans arrive sealed. On phones, a red foil pack with the HELL YEAH mark sits under the plan headline; dragging the notch down, tapping the pack, or "Rip the foil" tears it open and deals both plan cards. "Skip" goes straight to the cards, and the choice is remembered for the session. Desktop and reduced motion skip the pack and show the cards directly.

### Brand-read stamp

A circular seal ("Shots that shouldn't exist") clipped to the form card's top-right corner. On pointer devices its outer ring turns slowly (28s per revolution) with a soft drop shadow; on touch screens it holds still and flat.

## Do's and Don'ts

### Do:

- **Do** use Archivo at `"wdth" 62` (`font-stretch: 62%`) for every display, headline, and title element. The condensed stretch is the brand's visual signature.
- **Do** use `rgba(242, 237, 228, 0.16)` for every UI border and internal divider. No other border opacity on dark UI surfaces.
- **Do** number only what is a sequence: the process steps and the reel tiles. Let section headlines stand without eyebrow labels.
- **Do** reserve the offset-block shadow for the two focal UI pieces (founder plate, brand-read form). Shrink it on phones.
- **Do** use the film grain overlay (`opacity: 0.22`, `mix-blend-mode: overlay`, `background-size: 180px 180px`) on every full-page surface. It is part of the material.
- **Do** use sharp corners (border-radius: 0) on all buttons, inputs, tiles, and sections. Reserve rounding for film artifacts and circular controls.
- **Do** make the HELL YEAH plan the visual peak of the plans: gold foil, red price, the only solid red plan CTA.
- **Do** keep scroll smooth on touch: no live backdrop blur and no spinning filtered SVG on touch screens.
- **Do** apply `prefers-reduced-motion` to every animation and transition. The site has a manual motion toggle; both must disable animation.

### Don't:

- **Don't** add a second red CTA at the same visual weight on a single viewport. Signal Red marks one primary action per section; on the plans, Heck Yeah's CTA is outlined.
- **Don't** use Holo Gold (`#c8a96a`) outside the foil pack and the HELL YEAH plan card. It is the rarity token, not a system accent.
- **Don't** use Instrument Serif italic for body text, list items, or more than a single phrase within a headline. It is a guest, not a resident.
- **Don't** add ambient drop shadows (`box-shadow: 0 4px 16px rgba(...)` style) to buttons, tiles, or sections. The only shadows in the system are the offset-block, the cinematic blur (film artifacts only), and the small affordance exceptions (handle, desktop stamp, text-shadow on video).
- **Don't** round UI corners. If a UI element looks too hard, adjust the spacing or color — not the border-radius.
- **Don't** use red as a purely decorative fill, gradient, or stroke on a surface that isn't making a claim or marking an action.
- **Don't** mix font families in prose. Archivo handles display and body. JetBrains Mono handles labels. No third family except Instrument Serif italic for the specific `.it` accent role.
- **Don't** make a plan CTA reload the page. Selecting a plan fills the form and scrolls to it in place.
