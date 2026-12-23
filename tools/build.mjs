// Builds site/data/index.json and copies the markdown the page shows.
// Usage: node tools/build.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildIndex } from "../site/search.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT = path.join(ROOT, "content"), DATA = path.join(ROOT, "site", "data");

export function readDoc(file) {
  const [head, ...rest] = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n").split("\n---\n");
  const meta = {};
  for (const line of head.split("\n").slice(1)) {
    const i = line.indexOf(": ");
    meta[line.slice(0, i)] = JSON.parse(line.slice(i + 2));
  }
  return { ...meta, body: rest.join("\n---\n").trim() };
}

export function loadAll() {
  const questions = {};
  const qdir = path.join(CONTENT, "questions");
  for (const f of fs.readdirSync(qdir).sort()) {
    for (const [id, qs] of Object.entries(JSON.parse(fs.readFileSync(path.join(qdir, f), "utf8")))) questions[id] = [...(questions[id] || []), ...qs];
  }
  const docs = [];
  for (const kind of fs.readdirSync(CONTENT)) {
    const dir = path.join(CONTENT, kind);
    if (kind === "questions" || !fs.statSync(dir).isDirectory()) continue;
    for (const f of fs.readdirSync(dir).sort()) {
      const d = readDoc(path.join(dir, f));
      docs.push({ id: d.id, kind: d.kind, title: d.title, updated: d.updated, topics: d.categories, url: d.url, body: d.body,
        questions: questions[d.id] || [] });
    }
  }
  return { docs, questions };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { docs, questions } = loadAll();
  const ids = new Set(docs.map(d => d.id));
  const orphans = Object.keys(questions).filter(id => !ids.has(id));
  const bare = docs.filter(d => ["guide", "workaround", "practice"].includes(d.kind) && !d.questions.length).map(d => d.id);
  fs.rmSync(DATA, { recursive: true, force: true });
  fs.mkdirSync(path.join(DATA, "docs"), { recursive: true });
  for (const d of docs) fs.writeFileSync(path.join(DATA, "docs", d.id + ".md"), d.body + "\n");
  const checked = fs.existsSync(path.join(ROOT, "sources/checked.txt")) ? fs.readFileSync(path.join(ROOT, "sources/checked.txt"), "utf8").trim() : "";
  const out = JSON.stringify({ checked, ...buildIndex(docs) });
  fs.writeFileSync(path.join(DATA, "index.json"), out);
  console.log(`${docs.length} documents, index ${(out.length / 1e6).toFixed(1)} MB, guides without questions: ${bare.length}, questions without a guide: ${orphans.length}`);
  if (orphans.length) console.log(orphans.slice(0, 10));
}
