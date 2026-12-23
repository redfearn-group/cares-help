import { openIndex, search, GUIDES } from "./search.js";
import { render } from "./markdown.js";

const $ = id => document.getElementById(id);
const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const LABEL = { guide: "Quick Guide", workaround: "Workaround", practice: "Practice guide", faq: "State FAQ", "training-qa": "Training Q&A",
  "known-issue": "Known issue", term: "Terms", video: "Video" };
const ANSWERS = new Set(["faq", "training-qa", "known-issue", "term"]);
const EXAMPLES = ["How do I put in the date for a court hearing?", "Where do I write up a monthly visit?", "Got a new phone and can't log in",
  "Where did the client notebook go?", "How do I move a case to another worker?"];

let ix, ready;
const load = () => ready ||= fetch("data/index.json").then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(raw => {
  ix = openIndex(raw);
  if (raw.checked) $("checked").textContent = ` Last checked for updates: ${date(raw.checked)}.`;
  return ix;
}).catch(e => { ready = null; throw e; });

function date(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1]} ${d}, ${y}`;
}

async function card(doc, level) {
  const box = make("article", { className: "guide" });
  if (level) box.append(make("h" + level, { textContent: doc.title }));
  const meta = make("p", { className: "meta" }, make("span", { className: "label " + doc.kind, textContent: LABEL[doc.kind] }));
  if (doc.topics[0]) meta.append(doc.topics[0].split(" > ")[0] + ". ");
  if (doc.updated) meta.append(`Updated ${date(doc.updated)}`);
  if (doc.updated && doc.updated < "2026-01-01") meta.append(". Written before the 2026 launch, so it may be out of date.");
  box.append(meta);
  const office = /\.(docx|xlsx)$/i.test(doc.url.split("?")[0]);
  const href = office ? "https://view.officeapps.live.com/op/view.aspx?src=" + encodeURIComponent(doc.url) : doc.url;
  if (doc.kind !== "video") {
    try {
      const r = await fetch(`data/docs/${doc.id}.md`);
      if (!r.ok) throw new Error(r.status);
      const body = render(await r.text(), (level || 3) + 1);
      const first = body.firstElementChild;
      const same = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (first && /^H\d$/.test(first.tagName) && same(doc.title).endsWith(same(first.textContent))) first.remove();
      box.append(body);
    } catch { box.append(make("p", { textContent: "The steps did not load. Open the official version below." })); }
  }
  const open = { video: "Watch on the state's site", guide: "Open the official guide with pictures", workaround: "Open the official guide with pictures",
    practice: "Open the official guide with pictures", faq: "Open on the state's site" }[doc.kind] || "Open the state's spreadsheet";
  const copy = make("button", { type: "button", className: "copy", textContent: "Copy link" });
  copy.onclick = async () => {
    const link = location.origin + location.pathname + "#guide=" + doc.id;
    try { await navigator.clipboard.writeText(link); copy.textContent = "Link copied"; } catch { prompt("Copy this link:", link); }
  };
  box.append(make("div", { className: "actions" }, make("a", { className: "official", href, textContent: open, target: "_blank", rel: "noopener" }), copy));
  return box;
}

let rowId = 0;
function row(doc) {
  const id = "row" + ++rowId, wrap = make("div", { className: "row" });
  const b = make("button", { type: "button" }, make("span", { textContent: doc.title }));
  const topic = (doc.topics[0] || "").split(" > ")[0];
  if (topic && GUIDES.has(doc.kind) && !doc.title.toLowerCase().startsWith(topic.toLowerCase())) b.append(make("small", { textContent: topic }));
  b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-controls", id);
  const panel = make("div", { id, hidden: true });
  b.onclick = async () => {
    const show = panel.hidden;
    panel.hidden = !show; b.setAttribute("aria-expanded", String(show));
    if (show && !panel.childElementCount) panel.append(await card(doc, 0));
  };
  wrap.append(make("h3", {}, b), panel);
  return wrap;
}
const section = (title, docs) => docs.length ? [make("h2", { textContent: title }), ...docs.map(row)] : [];

let turn = 0;
async function show(status, build) {
  const mine = ++turn;
  const kids = await build();
  if (mine !== turn) return;
  $("status").textContent = status; $("view").replaceChildren(...kids);
}

async function ask(q) {
  $("q").value = q;
  if (!q.trim()) return home();
  $("status").textContent = "Searching...";
  try { await load(); } catch { $("status").textContent = "The guide list did not load. Check your connection and search again."; return; }
  const guides = search(ix, q, { limit: 6, kinds: GUIDES }), answers = search(ix, q, { limit: 5, kinds: ANSWERS });
  const videos = search(ix, q, { limit: 2, kinds: new Set(["video"]) });
  const lead = [guides, answers].filter(r => r.results.length && !r.weak).sort((a, b) => b.results[0].score - a.results[0].score)[0];
  const best = lead?.results[0].doc;
  const rest = r => r.results.map(x => x.doc).filter(d => d !== best);
  const fixed = guides.corrected.length ? ` Also searched for a corrected spelling.` : "";
  document.title = "Results: CARES Guide Search (unofficial)";
  await show(best ? `Best match: ${best.title.length > 90 ? "an answer from the " + LABEL[best.kind] : best.title.replace(/[.?!]$/, "")}.${fixed}` : "", async () => [
    ...(best ? [await card(best, 2)] : [make("div", { className: "weak" },
      make("p", {}, make("strong", { textContent: "Nothing here clearly answers that." })),
      make("p", { textContent: "Try the name of the screen, form or task. If you are stuck, ask your supervisor or super user, or call the Help Desk at (800) 830-1868." }))]),
    ...section(best ? "Other guides" : "Closest guides", rest(guides)),
    ...section("Answers from the state's FAQ, training and known issues", rest(answers)),
    ...section("Videos", videos.weak ? [] : rest(videos)),
  ]);
}

function home() {
  document.title = "CARES Guide Search (unofficial)";
  return show("", () => [make("h2", { textContent: "Examples" }), make("ul", { className: "plain try" }, ...EXAMPLES.map(t => {
    const b = make("button", { type: "button", textContent: t }); b.onclick = () => go(t); return make("li", {}, b);
  }))]);
}

async function browse(topic) {
  await load();
  const by = new Map();
  for (const d of ix.docs) if (GUIDES.has(d.kind)) for (const t of new Set((d.topics.length ? d.topics : ["Practice guides"]).map(t => t.split(" > ")[0]))) by.set(t, [...(by.get(t) || []), d]);
  if (topic && by.has(topic)) {
    document.title = `${topic}: CARES Guide Search (unofficial)`;
    const docs = by.get(topic).sort((a, b) => a.title.localeCompare(b.title));
    return show("", () => [make("p", {}, make("a", { href: "#browse", textContent: "All topics" })), ...section(`${topic} (${docs.length})`, docs)]);
  }
  document.title = "Topics: CARES Guide Search (unofficial)";
  return show("", () => [make("h2", { textContent: "Topics" }), make("ul", { className: "plain topics" }, ...[...by].sort((a, b) => a[0].localeCompare(b[0]))
    .map(([t, d]) => make("li", {}, make("a", { href: "#topic=" + encodeURIComponent(t), textContent: t }), ` (${d.length})`)))]);
}

const about = () => show("", () => {
  document.title = "About: CARES Guide Search (unofficial)";
  const p = t => make("p", { textContent: t });
  return [make("h2", { textContent: "About" }),
    p("This is a free search over the public help documents for CWS-CARES, California's child welfare case system. It covers the Quick Guides, workaround desk guides, FAQ, training questions, known issues, old-to-new terms and video titles."),
    p("It shows the state's own words. It does not write answers, and it cannot advise on a particular child or family. Take those questions to your supervisor or county policy."),
    p("Searches run inside your browser. What you type is not sent to this site or anyone else, and nothing is recorded."),
    p("The guides change often. Each one shows its date and links to the original, which has the screenshots. If the two differ, follow the original."),
    make("p", {}, "The files behind this site are on ", make("a", { href: "https://github.com/redfearn-group/cares-help", textContent: "GitHub" }), "."),
  ];
});

// A search is kept in the browser's own history so Back works. It is never put in the web address.
function go(q) { history.pushState({ q }, "", location.pathname); ask(q); }

async function route() {
  const hash = location.hash.slice(1), [key, value] = [hash.split("=")[0], decodeURIComponent(hash.split("=")[1] || "")];
  if (history.state?.q) return ask(history.state.q);
  $("q").value = "";
  try {
    if (key === "browse") return await browse();
    if (key === "topic") return await browse(value);
    if (key === "about") return about();
    if (key === "guide") {
      await load();
      const doc = ix.docs.find(d => d.id === value);
      document.title = `${doc ? doc.title : "Not found"}: CARES Guide Search (unofficial)`;
      return show(doc ? "" : "That guide is no longer listed. Search for it above.", async () => doc ? [await card(doc, 2)] : []);
    }
  } catch { $("status").textContent = "The guide list did not load. Check your connection and reload the page."; return; }
  home();
}

$("form").onsubmit = e => { e.preventDefault(); if ($("q").value.trim()) go($("q").value); };
$("q").addEventListener("focus", () => load().catch(() => {}), { once: true });
addEventListener("popstate", route);
route();
