// Post-build step (runs after `react-scripts build`, see package.json).
// Replaces the <link rel="stylesheet"> to the bundled CSS in build/index.html
// with an inline <style> holding the same CSS.
//
// Why: this is a client-rendered app, so the first paint needs both main.js
// and the CSS. As a separate file the CSS costs its own round trip on the
// critical path, which PageSpeed reports as a render-blocking request. Inline,
// it arrives with the HTML. It's ~29 KB gzipped, so the HTML grows by about
// that much. style-src 'unsafe-inline' in vercel.json already allows it.
const fs = require("fs");
const path = require("path");

const BUILD = path.join(__dirname, "..", "build");
const htmlPath = path.join(BUILD, "index.html");
let html = fs.readFileSync(htmlPath, "utf8");

const re = /<link href="\/static\/css\/(main\.[0-9a-f]+\.css)" rel="stylesheet">/g;
const links = [...html.matchAll(re)];
if (links.length !== 1) {
  console.error(`inline-css: expected 1 main CSS <link> in build/index.html, found ${links.length}`);
  process.exit(1);
}
const file = links[0][1];
const css = fs
  .readFileSync(path.join(BUILD, "static", "css", file), "utf8")
  .replace(/\/\*# sourceMappingURL=.*?\*\/\s*$/, "");
if (/<\/style/i.test(css)) {
  console.error("inline-css: CSS contains '</style', refusing to inline");
  process.exit(1);
}
html = html.replace(links[0][0], () => `<style>${css}</style>`);
fs.writeFileSync(htmlPath, html);
console.log(`inline-css: inlined ${file} (${(css.length / 1024).toFixed(1)} KB) into build/index.html`);
