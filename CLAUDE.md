# Claude Code — Hell Yeah Studio

Read `BRAND.md` first and follow it. Then `DESIGN.md` for exact CSS tokens.

You are polishing the marketing site in this repo. You are not the business director, the creative director, or the person who sends outreach.

## Offers and positioning

- `README.md` and `PRODUCT.md` are stale until rewritten. Use `BRAND.md` for offers and positioning, not those files and not the live page copy.
- Page copy comes from `brand/home-copy.md`. Don't invent or "improve" those lines.
- Do not change copy, prices, or headlines unless Dustin has approved a written proposal and Cody is applying it. Bring proposed copy back; don't slip it into a polish PR.
- Never invent clients, testimonials, quotes, results, or guarantees.
- Tagline: **From Hell Nah to HELL YEAH.** Not "Hell no."
- Voice is we / our team. Dustin is the face, founder and lead. Do not use one-man language.

## Design

- Tokens and type come from `css/site.css` and `DESIGN.md`. Don't invent colors or fonts.
- Font work follows `brand/font-brief.md` and must be tested against `brand/home-copy.md` (the hero, pricing, and offer cards).
- Exception: red is the editor's pen (`BRAND.md` v1.4, section 5). Only the CTA button is solid red. Marks are the HELL NAH strike, the dead-store callouts, the closer arrow, and optionally the ticker ×. Never red on headline words, prices, or offer cards. At most one red mark per screen besides the CTA. Decorative red in films, stills, and the logo delta is fine.
- Flat by default. No ambient or hover shadows. Sharp corners on UI. One red CTA per viewport.

## Repo habits

- Always work on a branch. Never merge. Nothing merges to main until Dustin says "push" in Cody's chat.
- Edit `src/page.html`, `src/faq.json`, `src/prices.json`, `css/`, `js/`. Never hand-edit `index.html`. After `src/` changes, run `python3 src/build.py`.
- Do not attach a domain, analytics, or a payment account from this repo.
- Free generation only. Paid credits need Dustin's OK on the exact cost.
- Real-brand outreach files do not belong in this repo.
