// Tries search settings on questions held out of the index: one per guide. Never reads tests/eval.json, the launch test.
import { buildIndex, openIndex, search, P, GUIDES } from "../site/search.js";
import { loadAll } from "./build.mjs";
import fs from "node:fs";
const practice = JSON.parse(fs.readFileSync("tests/practice.json", "utf8"));
const { docs } = loadAll();
const only = docs.filter(d => GUIDES.has(d.kind)), base = { ...P };
const pick = only.map((d, i) => ({ id: d.id, q: d.questions[i % d.questions.length] }));
const held = only.map((d, i) => ({ ...d, questions: d.questions.filter((_, k) => k !== i % d.questions.length) }));
function score(change) {
  Object.assign(P, base, change);
  const ix = openIndex(JSON.parse(JSON.stringify(buildIndex(held))));
  let one = 0, three = 0;
  for (const c of pick) { const at = search(ix, c.q, { limit: 3 }).results.findIndex(r => r.doc.id === c.id); one += at === 0; three += at >= 0; }
  const full = openIndex(JSON.parse(JSON.stringify(buildIndex(docs))));
  const extra = practice.filter(c => search(full, c.q, { limit: 3, kinds: GUIDES }).results.some(r => c.ids.includes(r.doc.id))).length + "/" + practice.length;
  return [three, one, extra];
}
const tries = [{}, { questions: 5 }, { questions: 2 }, { title: 8 }, { title: 3 }, { syn: 0.3 }, { syn: 0.6 }, { line: 1 }, { line: 3.5 }, { len: 0.4 }, { len: 0.8 },
  { cover: 0.7 }, { cover: 0.1 }, { near: 0.5 }, { near: 1 }, { body: 0.6 }, { topic: 3 }];
for (const t of process.argv[2] ? JSON.parse(process.argv[2]) : tries) { const [three, one, extra] = score(t); console.log(`held-out top3 ${three}/${pick.length} first ${one}; practice ${extra}`, JSON.stringify(t)); }
