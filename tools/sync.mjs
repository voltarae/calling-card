// Puts calling-card.js into index.html (inside <script id="cc-lib">), so the maker page and the
// cards it downloads always carry the same script. Run: node tools/sync.mjs
// With --check it changes nothing and fails if index.html is out of date (the Checks workflow runs this).
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const lib = readFileSync(root + "calling-card.js", "utf8");
const page = readFileSync(root + "index.html", "utf8");
const open = '<script id="cc-lib">\n';
const start = page.indexOf(open);
const end = page.indexOf("</script>", start);
if (start < 0 || end < 0) { console.error('index.html has no <script id="cc-lib">'); process.exit(1); }
const body = lib.endsWith("\n") ? lib : lib + "\n";
const next = page.slice(0, start + open.length) + body + page.slice(end);
if (process.argv.includes("--check")) {
  if (next !== page) { console.error("index.html is out of date: run node tools/sync.mjs"); process.exit(1); }
  console.log("index.html carries the current calling-card.js");
} else if (next !== page) {
  writeFileSync(root + "index.html", next);
  console.log("index.html updated");
} else {
  console.log("index.html already up to date");
}
