// Shoot font-pass specimens: hero + pricing, desktop and phone, per direction.
//
//   node brand/font-pass/shoot.mjs [baseline a b c ...]
//
// Serves the repo root on a local port, loads the built index.html, injects
// brand/font-pass/roles.css + dir-<x>.css after the site CSS (nothing in css/ changes),
// shoots specimen.html (stress strip) and home-v3.html (home-copy.md v3), and writes PNGs to brand/font-pass/specimens/.
import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { extname, join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "../..");
const OUT = join(HERE, "specimens");
// Variants that layer on another direction's sheet.
const SHEETS = { a2: ["dir-a.css", "dir-a2.css"] };
const VIEWS = { desk: [1440, 900], phone: [390, 844] };
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2",
  ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".webp": "image/webp", ".mp4": "video/mp4", ".json": "application/json" };

const server = createServer(async (req, res) => {
  const p = join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!p.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  try { const b = await readFile(p); res.writeHead(200, { "content-type": TYPES[extname(p)] || "application/octet-stream" }); res.end(b); }
  catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

const names = process.argv.slice(2).length ? process.argv.slice(2) : ["baseline", "a", "b", "c"];
await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
for (const name of names) {
  for (const [view, [w, h]] of Object.entries(VIEWS)) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: view === "phone" ? 2 : 1, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto(`${base}/index.html`, { waitUntil: "networkidle" });
    if (name !== "baseline") {
      await page.addStyleTag({ url: `${base}/brand/font-pass/roles.css` });
      for (const sheet of SHEETS[name] || [`dir-${name}.css`])
        await page.addStyleTag({ url: `${base}/brand/font-pass/${sheet}` });
    }
    await page.addStyleTag({ content: ".reveal{opacity:1!important;transform:none!important}.grain{display:none}" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
    await page.locator("section.hero").screenshot({ path: join(OUT, `${name}-hero-${view}.jpg`), type: "jpeg", quality: 88 });
    const cards = page.locator("#cards");
    await page.addStyleTag({ content: ".nav{visibility:hidden}" });
    await cards.scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await cards.screenshot({ path: join(OUT, `${name}-pricing-${view}.jpg`), type: "jpeg", quality: 88 });
    if (view === "desk") {
      // Stress pieces the brief names: the cross-out, the tape, FAQ questions.
      for (const [sel, tag] of [[".tape-clip", "tape"], ["#faq", "faq"]]) {
        const el = page.locator(sel).first();
        await el.scrollIntoViewIfNeeded();
        await page.waitForTimeout(500);
        await el.screenshot({ path: join(OUT, `${name}-${tag}-${view}.jpg`), type: "jpeg", quality: 88 });
      }
    }
    // Stress strip: cross-out at live size, body at 16/14px, utility at 10-12px.
    const strip = await ctx.newPage();
    await strip.goto(`${base}/brand/font-pass/specimen.html${name === "baseline" ? "" : "?d=" + name}`, { waitUntil: "load" });
    await strip.evaluate(() => document.fonts.ready);
    await strip.waitForTimeout(300);
    await strip.screenshot({ path: join(OUT, `${name}-stress-${view}.jpg`), type: "jpeg", quality: 88, fullPage: true });
    // Home copy v3 (brand/home-copy.md): hero, ticker, cross-out, pricing, closer.
    await strip.goto(`${base}/brand/font-pass/home-v3.html${name === "baseline" ? "" : "?d=" + name}`, { waitUntil: "load" });
    await strip.evaluate(() => document.fonts.ready);
    await strip.waitForTimeout(400);
    // A full-page capture resizes the viewport; detach the refit so the shot
    // keeps the fit for the real viewport width.
    await strip.evaluate(async () => {
      await Promise.all([...document.fonts].map((f) => f.load().catch(() => {})));
      removeEventListener("resize", window.fit);
      window.fit();
    });
    await strip.screenshot({ path: join(OUT, `${name}-v3-${view}.jpg`), type: "jpeg", quality: 88, fullPage: true });
    await ctx.close();
    console.log("shot", name, view);
  }
}
await browser.close();
server.close();
