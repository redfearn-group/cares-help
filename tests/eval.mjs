// Scores search against tests/eval.json (the launch test) or another file given on the command line.
// Usage: node tests/eval.mjs [file] [--show]
import fs from "node:fs";
import { buildIndex, openIndex, search, GUIDES } from "../site/search.js";
import { loadAll } from "../tools/build.mjs";

const file = process.argv.slice(2).find(a => !a.startsWith("--")) || "tests/eval.json";
const cases = JSON.parse(fs.readFileSync(file, "utf8"));
const ix = openIndex(JSON.parse(JSON.stringify(buildIndex(loadAll().docs))));
let one = 0, three = 0, weak = 0;
for (const c of cases) {
  const r = search(ix, c.q, { limit: 3, kinds: GUIDES });
  const at = r.results.findIndex(x => c.ids.includes(x.doc.id));
  one += at === 0; three += at >= 0; weak += at >= 0 && r.weak;
  if (at < 0 && process.argv.includes("--show")) console.log(`MISS ${c.q}\n   want ${c.ids[0]}\n   got  ${r.results.map(x => x.doc.id).join(" | ")}`);
}
console.log(`${file}: right guide first ${one}/${cases.length}, in the top three ${three}/${cases.length}, right but flagged weak ${weak}`);
if (file.endsWith("eval.json") && three < 0.9 * cases.length) process.exit(1);
