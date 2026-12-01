// Render GoldMap posters to PNG (1080x1350, 4:5 feed).
// Usage: node channels/goldmap/render.js [variant-id ...]
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");
const vm = require("vm");

const dir = __dirname;
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(dir, "variants.js"), "utf8"), ctx);
const all = ctx.window.GOLDMAP_VARIANTS.map(v => v.id);
const ids = process.argv.slice(2).length ? process.argv.slice(2) : all;
const scale = Number(process.env.SCALE || 1);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: scale });
  fs.mkdirSync(path.join(dir, "exports"), { recursive: true });
  for (const id of ids) {
    if (!all.includes(id)) { console.error(`unknown variant: ${id}`); continue; }
    const url = "file://" + path.join(dir, "template.html") + "?v=" + encodeURIComponent(id);
    await page.goto(url, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const out = path.join(dir, "exports", `goldmap-${id}.png`);
    await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 1080, height: 1350 } });
    console.log("wrote", path.relative(process.cwd(), out));
  }
  await browser.close();
})();
