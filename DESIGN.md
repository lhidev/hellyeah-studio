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

<!-- impeccable:design-map -->
Name: Hell Yeah Studio
Colors: primary: red #ff3b1f; tertiary: gold #c8a96a; neutral: ink #0b0b0b; neutral: ink-2 #141414; neutral: ink-3 #1c1c1c; neutral: bone #f2ede4; neutral: mute #b7b1a6 (+1 more in the sidecar)
Fonts: Archivo (display, headline, title, body); JetBrains Mono (label); Instrument Serif (italic)
Spacing: pad clamp(20px, 4vw, 64px), section clamp(72px, 10vw, 140px), measure 38rem, nav-h 76px
Radius: card 20px, card-desk 24px, trading-card 22px, pill 999px, circle 50%
North Star: "The Director's Cut / Hell Yeah or Hell No"
Rules:
- The Heat Rule. Red marks a claim or an action — not a pattern.
- The Bone-or-Mute Rule. Body text is Printer's Bone (`#f2ede4`).
- The Rarity Rule. Gold means "ultra rare." It belongs to the pack and to the top plan, so a visitor reads the HELL YEAH card as the pull worth having.
- The Single-Stretch Rule. Archivo at `"wdth" 62` (or `font-stretch: 62%`) is the brand voice.
- The Italic Guest Rule. Instrument Serif italic is a one-word guest, not a resident.
- The Flat-By-Default Rule. A surface is flat unless it is a focal piece (offset-block) or a film artifact (cinematic blur).
- The No-Hover-Shadow Rule. Hover states never add or grow a shadow.
- The Smooth-Thumb Rule. On touch screens, nothing repaints continuously while the visitor scrolls: no live backdrop blur, no spinning filtered SVG.
- The No-Round-UI Rule. A rounded corner on a UI surface (button, input, form card, section block) is wrong.
Don't:
- Don't add a second red CTA at the same visual weight on a single viewport.
- Don't use Holo Gold (`#c8a96a`) outside the foil pack and the HELL YEAH plan card.
- Don't use Instrument Serif italic for body text, list items, or more than a single phrase within a headline.
- Don't add ambient drop shadows (`box-shadow: 0 4px 16px rgba(...)` style) to buttons, tiles, or sections.
- Don't round UI corners.
- Don't use red as a purely decorative fill, gradient, or stroke on a surface that isn't making a claim or marking an action.
- Don't mix font families in prose.
- Don't make a plan CTA reload the page.
Do:
- Do use Archivo at `"wdth" 62` (`font-stretch: 62%`) for every display, headline, and title element.
- Do use `rgba(242, 237, 228, 0.16)` for every UI border and internal divider.
- (+7 more)
Full: .impeccable/design-full.md (read a section when you need its detail)
