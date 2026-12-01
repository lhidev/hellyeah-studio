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

Every surface is composed like a film frame: intentional, pre-planned, no wasted real estate. The base palette is Studio Black and Printer's Bone — a near-dark stage and a warm proof — with a single red accent that fires like a stage light on exactly the thing that matters. The studio discipline is real: type is measured, sections are numbered, the grid has purpose. But underneath the craft is a punk refusal to hedge. Every layout choice is a hell yeah or it's cut. No corporate grey zones. No decorative softness. Restraint in the layout, attitude in the words.

The typography instrument is Archivo's variable width axis. At 62% stretch and weight 900, it delivers compressed billboard capitals — the brand's loudest voice. At 100% stretch and weight 400, the same family becomes clean readable prose. The system does not pair two families for display and body; it stretches one family across its range. Instrument Serif italic appears as a one-word contrasting accent inside display headlines — never for body content, never for more than a phrase. JetBrains Mono handles every label, number, timestamp, and UI string.

Surfaces are flat by default and separated by a bone hairline at 16% opacity. Two elements per page earn an offset-block shadow: the founder portrait plate (12px red offset) and the brand-read form card (12px ink offset). Film surfaces — the deck cards, the reel grid, the foil pack — get cinematic depth (deep blur shadows, inner rings). A fixed film grain overlay at 22% opacity (overlay blend mode) runs across the entire site: the texture is part of the material.

**Key Characteristics:**
- Near-black stage, Printer's Bone type, one red accent
- Archivo at two extremes: 62% condensed black for every headline, 100% weight 400 for prose
- Instrument Serif italic as a rare inline contrast moment — never body copy, never more than a phrase
- Sharp corners everywhere; rounded corners only for film artifacts and circular controls
- Flat-with-hairlines by default; two focal pieces per page earn the offset-block shadow
- Site-wide film grain overlay (opacity 0.22, `mix-blend-mode: overlay`)
- Motion is intentional: scroll-locked cross-out, card-flip deck, wipe-reveal on the versus panel

## Colors

A three-tier palette: a near-black stage, a warm bone, and a single-channel red with one reserved gold for the holo Takeover offer only.

### Primary

- **Signal Red** (`#ff3b1f`): The single primary accent. CTA buttons, the versus YES panel, accent words in headlines (`.red` class), the scroll-progress bar, focus rings, hover underlines, the offset badge, and state-active controls. Used for heat and conviction, never decoration. See **The Heat Rule** below.

### Neutral

- **Studio Black** (`#0b0b0b`): The stage. Background for the entire site, the mobile menu, the brand-read form interior, the before/after label chip, and modal dialogs.
- **Deeper Black** (`#141414`): Card and tile background surfaces — one step above the stage without breaking the monochrome depth.
- **Hover Black** (`#1c1c1c`): Hover state for step cells and other interactive dark surfaces.
- **Printer's Bone** (`#f2ede4`): Primary text color, the logo, ghost button strokes, the before/after handle, and the bone marquee tape. The warmth offsets the near-black stage and prevents pure-white harshness.
- **Ash Bone** (`#b7b1a6`): Secondary text — prose, captions, metadata, form labels, FAQ answers. The muted layer between bone and the stage.
- **Hairline** (`rgba(242, 237, 228, 0.16)`): The only border weight used throughout the site. All internal dividers, tile borders, versus grid gaps, and section separators are this value. No other border opacity.

### Tertiary

- **Holo Gold** (`#c8a96a`): Reserved exclusively for The Takeover / holo offer context (the foil pack, the ultra-rare card). Never appears in standard UI.

### Named Rules

**The Heat Rule.** Red marks a claim or an action — not a pattern. It is correct on a primary CTA, the conviction moment in an animation, an accent word in a headline, and an active/focus state. It is wrong as a background wash, a decorative stroke, or a pattern fill on a neutral surface. When in doubt: is this element making a claim? If not, it doesn't earn red.

**The Bone-or-Mute Rule.** Body text is Printer's Bone (`#f2ede4`). Supporting text — captions, labels, prose, secondary copy — is Ash Bone (`#b7b1a6`). These are the only two text colors on dark surfaces. No intermediate value.

## Typography

**Display Font:** Archivo (variable, `"wdth" 62`, weight 900, uppercase)
**Body Font:** Archivo (variable, default stretch, weight 400) — the same family, different axis position
**Italic Accent:** Instrument Serif (italic, weight 400) — inline accent only
**Label/Mono Font:** JetBrains Mono (variable, weight 500, uppercase)

**Character:** Archivo's variable width axis is the system's primary instrument, not a secondary one. The compressed black end (62% stretch) is the brand's loudest voice: aggressive, tall, condensed. The full-width end (100% stretch, weight 400) is the neutral canvas for prose and lede copy. This is not a traditional display-plus-body pairing — it is one family playing two roles. Instrument Serif italic slips in as a warm contrast inflection, a single italic phrase inside a wall of condensed black. JetBrains Mono is the data layer: timestamps, numbers, section markers, UI labels.

### Hierarchy

- **Display** (Archivo, `"wdth" 62`, weight 900, `clamp(40px, 11vw, 148px)`, line-height 0.88, letter-spacing −0.015em, uppercase): Hero headings and the largest marquee text. Text-stroke variant (transparent fill, 1.5px red stroke) used for counter-state numbers like step cells.
- **Headline** (Archivo, `"wdth" 62`, weight 900, `clamp(40px, 8.6vw, 124px)`, line-height 0.88, uppercase): Section h2 headings. The `.big` modifier pushes to `min(148px, 11vw)` for full-bleed section titles.
- **Title** (Archivo, `"wdth" 62`, weight 900, `clamp(26px, 2vw, 32px)`, line-height 0.95, uppercase): Card h3 and step headings. Same condensed black voice at smaller scale.
- **Body** (Archivo, default stretch, weight 400, `clamp(16px, 1.25vw, 19px)`, line-height 1.5): Lede copy and founder bio. Max line length 34–38rem (`--measure`). Prose and `.prose` secondary copy uses Ash Bone at this same size with slightly reduced opacity.
- **Label** (JetBrains Mono, weight 500, 12px, letter-spacing 0.14em, uppercase): All metadata — section numbers, tile captions, button text, nav links, form labels, timestamps, chips. The numbering system (01, 02, 03…) is a site-wide navigation signal.
- **Italic Accent** (Instrument Serif italic, weight 400, `1em` relative, letter-spacing −0.02em): The `.it` class. Used to inflect a single word or short phrase within a display headline — typically the brand's declarative moment ("hell yeah.", "Bauman."). Never used for body text, never for more than a phrase.

### Named Rules

**The Single-Stretch Rule.** Archivo at `"wdth" 62` (or `font-stretch: 62%`) is the brand voice. At 100% it is the neutral canvas. Never approximate 62% with a heavier weight or a different condensed family; the specific stretch value is the identity. All display, headline, and title text must have this variation applied.

**The Italic Guest Rule.** Instrument Serif italic is a one-word guest, not a resident. One italic phrase per headline, maximum. It is never used for lists, body paragraphs, or any text at label scale.

## Layout

The site is a single scrolling page, full-width, dark-stage base. Horizontal padding is `--pad: clamp(20px, 4vw, 64px)` applied via `.wrap`. Content is centered within `min(1440px, 100%)` on desktop.

**Primary breakpoint: 900px.** Below 900px: single-column layouts, mobile menu (hamburger), film deck fills the full viewport height, tile captions and play marks hide on small tiles. Above 900px: two-column hero (copy + film deck), desktop nav, the work grid expands to 5 columns with the first tile spanning 2×2.

**Secondary breakpoints:** 420px (nav CTA text switch from long to short), 1000px (wider two-column layouts for founder, FAQ, before/after, and the brand-read section).

**Section rhythm:** `clamp(72px, 10vw, 140px)` top and bottom padding on main `.block` sections. The `flush` modifier reduces top padding for sections that follow the work grid.

**Grid system:** No utility grid. Each section uses a bespoke grid. The work reel uses a 2-column mobile / 5-column desktop CSS grid. The versus comparison, step cells, and the footer nav use grids with `2px` gaps filled by the `--line` color — cells separated by hairline gaps rather than individual borders.

**Numbering:** Every section has an eyebrow label with a 2-digit index (01–07) and a category slug, both in JetBrains Mono. This is a navigational signal, not decoration.

## Elevation & Depth

The system is flat by default. Surfaces sit on the Studio Black stage, separated by the Hairline border. No ambient drop shadows on UI elements. Depth is created by the stage color itself, by the hairline, and by the two permitted shadow types.

**Offset-block shadow** (`--shadow-block`): `12px 12px 0 #0b0b0b`. A hard, zero-blur offset in Studio Black. Applied to at most two focal UI pieces per page — the founder portrait plate (which uses a red variant: `12px 12px 0 #ff3b1f`) and the brand-read form card. Shrinks to approximately `8px 8px 0 #0b0b0b` below 600px to prevent horizontal scroll overflow. No hover-triggered shadow; use a border or color change instead.

**Cinematic blur shadow**: `0 24px 60px rgba(0, 0, 0, 0.5)` with an inner ring `inset 0 0 0 1px rgba(255, 255, 255, 0.12)`. Reserved exclusively for film-surface components: the deck cards, the foil pack, and similar moving-image reveals. The inner ring differentiates film artifacts from flat UI surfaces.

**Small affordances:** The before/after slider handle (`0 12px 28px rgba(0, 0, 0, 0.35)`) and similar small interaction affordances may keep their shadows. Text-shadow is permitted only for legibility over video (film chip labels, film count). No ambient drop shadows elsewhere.

### Named Rules

**The Flat-By-Default Rule.** A surface is flat unless it is a focal piece (offset-block) or a film artifact (cinematic blur). Two focal UI pieces per page maximum. Everything else uses a hairline border.

**The No-Hover-Shadow Rule.** Hover states never add or grow a shadow. Use a background color shift (`--ink-3`), a border color change to red, or the existing 2px offset-block nudge. A new shadow on hover reads as an unexpected lift — this system stays on the stage.

## Shapes

The system's form language is sharp by default and rounded only for film artifacts and circular controls.

**UI surfaces (border-radius: 0):** Buttons, inputs, tiles, section blocks, the versus grid, step cells, the before/after slider frame, form cards, modal dialogs, chips, the founding badge pill is an exception (see below). Sharp corners are the system default for all interactive and informational surfaces.

**Film artifacts (20px / 24px):** The film deck cards use `border-radius: 20px` on mobile and `24px` on desktop. This rounding signals "screen-within-the-page" — a contained film moment, not a UI card.

**Pill (999px):** The status chip on film cards, the founding offer badge, and the section-scroll chip. Used for small floating labels that need to read as badges, not blocks.

**Circle (50%):** The play button on reel tiles, the FAQ +/− toggle, the custom cursor, and the before/after slider handle. Pure geometric circles for interactive affordances.

**Inset ring:** The ghost button uses `box-shadow: inset 0 0 0 1.5px #f2ede4`. The film deck card uses `inset 0 0 0 1px rgba(255, 255, 255, 0.12)`. These inset strokes count as borders, not shadows.

### Named Rules

**The No-Round-UI Rule.** A rounded corner on a UI surface (button, input, card, section block) is wrong. Only film artifacts and geometric controls earn radius. When something looks too hard, solve it with spacing or color — not rounding.

## Components

### Buttons

Sharp, full-flood hover. The bone wipe rises from below — not a cross-fade, a physical flood.

- **Shape:** Sharp corners (border-radius: 0) on all variants
- **Primary:** Signal Red background, Studio Black text. Mono 12px, weight 700, 0.12em tracking, uppercase. 48px min-height, `14px 18px` padding. Hover: Printer's Bone flood from bottom; text stays Studio Black.
- **Small variant:** Same as primary at 44px min-height, `10px 14px` padding, 11px font-size.
- **Ghost:** Transparent background, Printer's Bone 1.5px inset stroke, Printer's Bone text. Hover: same bone flood from below.
- **Focus:** Bone outline (2px, 3px offset) on primary; red outline on ghost and nav links.
- **Active:** `scale(0.98)` — a small physical press response.
- **Arrow indicator (↗/→):** Translates `4px` right on hover. The arrow is always the last element in the button, never the only one.

### Chips

- **Style:** Square corners, `rgba(11, 11, 11, 0.78)` background, `rgba(242, 237, 228, 0.55)` border, Printer's Bone text, Mono 10px weight 500, 0.14em tracking.
- **Red dot prefix:** Every chip leads with a 6×6px Signal Red square — a recording indicator. This is a system convention: the red square means "currently active" or "this is real."
- **Variants:** Film chip (floating on card, same style with pill shape at 999px and black semi-transparent background), section badge (square), status label (square).

### Cards / Containers

- **Film deck card:** 20px radius (24px desktop), Studio Black background, cinematic blur shadow + inset ring. Front card at full position; next card offset 14% right, 6% down, 92% scale, +3.6° rotation; deep card offset 16% left, 10% down, 84% scale, −3.6° rotation. Stacked playing-card composition.
- **Film reel tile:** Sharp corners, Deeper Black background, Hairline border, `9:16` aspect-ratio. Bottom gradient caption gradient `rgba(0,0,0,0.88)`. Hover: media scales 1.05×; play circle fades in.
- **Step cell:** Sharp corners, Studio Black background, Hairline border. 2px gap between cells (the gap is the border). Hover: Hover Black background. Number in display font with red text-stroke (transparent fill). Minimum height 240px.
- **Brand-read form card:** Sharp corners, Studio Black background, offset-block shadow `14px 14px 0 rgba(0,0,0,0.28)`. Floats on the Signal Red section. Interior padding `clamp(22px, 3vw, 36px)`.

### Inputs / Fields

- **Style:** No visible container. Bottom stroke only: `1.5px solid rgba(242, 237, 228, 0.35)`. Border-radius: 0. Background: transparent (the form card background shows through).
- **Typography:** Archivo default stretch, weight 400, 18px. Placeholder in Ash Bone.
- **Focus:** Bottom stroke animates to `#ff3b1f` (Signal Red). No outline, no glow.
- **Error:** Same red bottom stroke with an error message in a soft error tint (`#ffb2a6`) in JetBrains Mono 12px.
- **Labels:** Ash Bone, Mono 11px, uppercase — always positioned above the input, not inside.

### Navigation

- **Style:** Fixed, full-width, `z-index: 50`. Three-column grid: logo left, centered nav links, CTA right.
- **Default:** Transparent with a vertical gradient scrim (ink 72% → 0%). Transitions to `rgba(11,11,11,0.88)` with `backdrop-filter: blur(16px)` on scroll (`.solid` class).
- **Logo:** Inline SVG wordmark (HELL YE▲H), clamp width 118–156px, Printer's Bone. The red delta (▲) lifts slightly on hover.
- **Nav links:** JetBrains Mono 12px. Hover: red 2px underline draws from right to left on enter, left to right on exit (direction-aware).
- **CTA button:** Small variant (`.btn.sm`) at top right. Signal Red with the standard bone flood hover.
- **Mobile (< 900px):** Desktop links hidden, hamburger shown. Full-screen overlay menu (Studio Black), display-weight links at `clamp(34px, 10.2vw, 84px)`, section index numbers in red Mono.

### FAQ / Details

- **Style:** Stacked rows separated by a single Hairline border. No background, no padding container.
- **Summary:** Archivo `"wdth" 78%`, weight 800 (semi-condensed), `clamp(18px, 1.7vw, 26px)`, uppercase. Hover: Signal Red. Flex row with the question left, the ± circle right.
- **Toggle (± circle):** 36×36px, Hairline border, 50% radius. Active (open): fills Signal Red, border Signal Red, icon Studio Black, rotated 45°.
- **Answer:** Ash Bone, Archivo default stretch 17px, 66ch max width, right padding 48px.

### Before/After Slider

A signature interactive component. No explicit UI chrome except the divider and handle.

- **Frame:** Sharp corners, Hairline border, `4:5` aspect ratio, `cursor: ew-resize`.
- **Divider line:** 2px Printer's Bone vertical stripe at the drag position.
- **Handle:** 56×56px circle, Printer's Bone background, `0 12px 28px rgba(0,0,0,0.35)` shadow. Chevron arrows in Studio Black (8×8px, 2px stroke).
- **Labels:** Square chips — left chip (Studio Black bg, Printer's Bone text) for BEFORE; right chip (Signal Red bg, Studio Black text) for AFTER. Fade in/out based on handle position.

## Do's and Don'ts

### Do:

- **Do** use Archivo at `"wdth" 62` (`font-stretch: 62%`) for every display, headline, and title element. The condensed stretch is the brand's visual signature.
- **Do** use `rgba(242, 237, 228, 0.16)` for every border and internal divider. No other border opacity on dark surfaces.
- **Do** include the section index number (01, 02, 03…) in every section's eyebrow label in JetBrains Mono. The numbering is a site-wide navigational contract.
- **Do** reserve the offset-block shadow for the two focal UI pieces (founder plate, brand-read form). Shrink to ~8px below 600px.
- **Do** use the film grain overlay (`opacity: 0.22`, `mix-blend-mode: overlay`, `background-size: 180px 180px`) on every full-page surface. It is part of the material.
- **Do** use sharp corners (border-radius: 0) on all buttons, inputs, tiles, and sections. Reserve rounding for film cards and circular controls.
- **Do** apply `prefers-reduced-motion` to every animation and transition. The site has a manual motion toggle; both must disable animation.

### Don't:

- **Don't** add a second red CTA at the same visual weight on a single viewport. Signal Red marks one primary action per section.
- **Don't** use Holo Gold (`#c8a96a`) outside the foil pack / Takeover offer surface. It is a one-off token, not a system accent.
- **Don't** use Instrument Serif italic for body text, list items, or more than a single phrase within a headline. It is a guest, not a resident.
- **Don't** add ambient drop shadows (`box-shadow: 0 4px 16px rgba(...)` style) to buttons, tiles, or sections. The only shadows in the system are the offset-block, the cinematic blur (film surfaces only), and the small slot exceptions (handle, text-shadow on video).
- **Don't** round UI corners. If a UI element looks too hard, adjust the spacing or color — not the border-radius.
- **Don't** use red as a purely decorative fill, gradient, or stroke on a surface that isn't making a claim or marking an action.
- **Don't** mix font families in prose. Archivo handles display and body. JetBrains Mono handles labels. No third family except Instrument Serif italic for the specific `.it` accent role.
