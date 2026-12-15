// Refresh index.html after editing data.js or the renderers in app.js.
// Run with Node and Playwright installed: node scripts/prerender.cjs
const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

async function render() {
  const file = path.resolve(__dirname, "../index.html");
  const original = fs.readFileSync(file, "utf8");
  const browser = await chromium.launch(process.env.CHROME_CHANNEL
    ? { channel: process.env.CHROME_CHANNEL } : {});
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.route(/^https?:/, route => route.abort());
    await page.goto(pathToFileURL(file).href);

    const blocks = await page.evaluate(() => {
      const site = window.SITE_DATA;
      if (!site || document.querySelectorAll(".pub-card").length !== site.publications.length ||
          document.querySelectorAll("[data-paper-details]").length !== site.publications.filter(p => p.tldr).length) {
        throw new Error("The publication list did not render.");
      }
      const main = document.querySelector("main").cloneNode(true);
      // Keep email and the QR popover in the original interactive version.
      main.querySelectorAll('#profile-links > :not(a[href^="https://"])').forEach(el => el.remove());
      main.querySelectorAll(".bibtex-box, [data-bib-toggle]").forEach(el => el.remove());
      for (const button of main.querySelectorAll("[data-lightbox-src]")) {
        const link = document.createElement("a");
        link.className = button.className;
        link.href = button.dataset.lightboxSrc;
        link.innerHTML = button.innerHTML;
        button.replaceWith(link);
      }
      for (const title of main.querySelectorAll("[data-paper-details]")) {
        title.replaceWith(title.textContent);
      }
      // Expose summaries even when the interactive toggle is unavailable.
      main.querySelectorAll(".pub-tldr").forEach(el => el.hidden = false);
      return {main: main.innerHTML, footer: document.querySelector("footer").innerHTML};
    });
    if (errors.length) throw new Error(errors.join("\n"));
    const updated = original
      .replace(/(<main>)[\s\S]*?(<\/main>)/, (_, open, close) => open + blocks.main + close)
      .replace(/(<footer class="site-footer">)[\s\S]*?(<\/footer>)/, (_, open, close) => open + blocks.footer + close)
      .replace(/[ \t]+$/gm, "");
    if (updated !== original) fs.writeFileSync(file, updated);
  } finally {
    await browser.close();
  }
}
render().catch(error => { console.error(error); process.exitCode = 1; });
