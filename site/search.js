// Search over the guides. Runs entirely in the visitor's browser.
// buildIndex() is used by tools/build.mjs; openIndex() and search() by the page and the tests.

const STOP = new Set(("a an the to of in on for is are am do does did done how i im ive my me we our you your he she they them their it its and or but " +
  "can could should would will what when where which who why with be been being if this that these those was were as at by from not no have has had having " +
  "need want get got put go goes going so then than there here into out up about just please help know tell show thing something someone im cant dont doesnt wont isnt " +
  "cws cares system screen way make using use let us any some all one new").split(" "));

// Everyday words on the left of each group, the guides' words on the right. Every word in a group finds the others.
const GROUPS = [
  "kid kiddo child youth minor", "baby infant newborn", "teen teenager youth nmd", "mom mother parent", "dad father parent",
  "write document record log enter note", "add create new enter input", "fix correct edit update change", "wrong mistake error erroneous incorrect",
  "delete remove erase", "close closure end finish", "reopen reactivate", "print generate export", "send submit route",
  "boss supervisor manager", "approve approval signoff", "find search locate lookup", "visit visitation meeting contact", "facetoface contact visit",
  "case caseload", "worker staff user socialworker", "transfer reassign move assign assignment", "court hearing judge", "attorney lawyer counsel",
  "login signin logon password mfa authentication okta authenticator", "phone mobile cell device", "upload attach attachment", "form document packet",
  "doctor medical physician health", "medicine medication prescription psychotropic drug", "shot immunization vaccine vaccination", "dentist dental",
  "school education", "caregiver resource foster placement", "relative kin kinship nrefm family", "runaway awol abducted missing uap absence",
  "tribe tribal icwa native indian", "hotline screening intake call", "referral investigation report", "abuse neglect allegation maltreatment",
  "police cop lawenforcement enforcement", "payment pay money rate funding", "aap adoption adoptive", "scar 8572 bcia", "tilp transitional",
  "cft team", "hep passport", "rfa resourcefamily approval", "duplicate merge merged", "locked sealed sensitive restricted hidden", "address home residence",
  "homeless unhoused", "interpreter language translator", "signature sign esign", "remind reminder notification alert notice", "dashboard report tableau",
  "sibling brother sister", "notebook profile person", "client person participant", "detention removal", "warrant", "petition", "minute order finding",
  "goal objective accomplish", "sex gender male female", "born birth", "prescribe prescription medication", "consent permission okay", "spouse partner applicant", "trip travel", "unsafe safety danger", "place placement location", "bio biological", "org organization agency provider", "app application", "plan goal", "traffick csec cse exploitation", "er emergency response investigation", "violent dangerous weapon safety alert", "transition tilp independent", "counsel attorney", "episode removal", "duty responsibility", "id identification identifier", "combine merge", "open create start", "photo picture image", "email mail", "schedule calendar date", "history past prior previous", "assessment sdm cans", "contact note log", "chart graph dashboard", "money cost payment", "office unit", "permission access role rights", "freeze frozen stuck error", "eighteen nmd 18", "kinship guardian kingap", "phone call", "check verify review", "cancel withdraw void", "undo reverse", "start begin open initiate", "expire expiration", "list view see display",
];
const SYN = new Map();

const PHRASES = [
  [/\bclosures?\b/g, "close"], [/\bapprovals?\b/g, "approve"],
  [/\bface[- ]to[- ]face\b/g, "facetoface"], [/\bsocial workers?\b/g, "worker"], [/\blaw enforcement\b/g, "enforcement"],
  [/\bsign(ing)? ?in\b|\blog(ging)? ?in\b|\blog(ging)? on\b/g, "login"], [/\blook(ing)? up\b/g, "search"],
  [/\btwo[- ]factor\b|\bmulti[- ]factor\b|\b2fa\b/g, "mfa authentication"], [/\bresource famil(y|ies)\b/g, "resource family"],
  [/\bsign(ing|ed)?[- ]?offs?\b/g, "approve"], [/\bsups?\b/g, "supervisor"], [/\bdocs\b/g, "documents"], [/\bwrit(e|ing) ?up\b|\bwrote up\b/g, "document"], [/\bgroup homes?\b/g, "strtp"], [/\b(18|19|20)[- ]years?[- ]olds?\b|\bover 18\b/g, "nmd"], [/\bnon[- ]?minor dependents?\b/g, "nmd"], [/\bmoved? (in|into|to) (a )?(new )?(foster )?(home|placement)\b/g, "placement location"], [/\baging out\b|\bage out\b/g, "transition"], [/\bminors counsel\b/g, "attorney"], [/\bstructured decision making\b/g, "sdm"], [/\bchild and family team\b/g, "cft"], [/\bemergency response\b/g, "er"], [/\bcommercial(ly)? sexual(ly)? exploit(ation|ed)\b/g, "csec exploitation"], [/\bget rid of\b/g, "delete"], [/\bset ?up\b/g, "create"], [/\bhand(ing)? off\b/g, "transfer"], [/\bran away\b|\brun away\b/g, "runaway"],
  [/\bjv[- ]?(\d+)/g, "jv$1 $1"], [/\bsoc[- ]?(\d+)/g, "soc$1 $1"], [/\bfc[- ]?(\d+)\b/g, "fc$1"], [/\baap[- ]?(\d+)\b/g, "aap$1 aap"],
];

export function stem(w) {
  if (w.length < 4 || /\d/.test(w)) return w;
  w = w.replace(/ies$/, "y").replace(/(ss|sh|ch|x)es$/, "$1").replace(/([^s])s$/, "$1");
  if (w.length > 5) w = w.replace(/ations?$/, "ate").replace(/ing$|ed$|ment$/, "");
  return w.replace(/([^aeiouls])\1$/, "$1").replace(/e$/, "");
}

function rawWords(text) {
  let t = String(text).toLowerCase().replace(/['\u2019]/g, "");
  for (const [re, to] of PHRASES) t = t.replace(re, to);
  return (t.match(/[a-z0-9]+(?:\.[0-9]+)?/g) || []).filter(w => !STOP.has(w) && (w.length > 1 || /\d/.test(w)));
}
export const tokens = text => rawWords(text).map(stem);

for (const g of GROUPS) {
  const words = g.split(" ").map(stem);
  for (const a of words) for (const b of words) if (a !== b) SYN.set(a, (SYN.get(a) || new Set()).add(b));
}

// Set by tools/tune.mjs, never against the launch test.
export const P = { title: 5, questions: 2, topic: 2.5, body: 1.5, syn: 0.45, line: 0.5, len: 0.7, cover: 0.7, near: 0.5, weak: 0.5 };

// docs: [{id, kind, title, updated, topics, url, questions, body}]
export function buildIndex(docs) {
  const post = new Map(), len = [];
  docs.forEach((d, i) => {
    const tf = new Map();
    let n = 0;
    const take = (text, w) => { for (const t of tokens(text)) { tf.set(t, (tf.get(t) || 0) + w); n += w; } };
    take(d.title, P.title);
    // Averaged so a guide with nine questions does not outrank one with six.
    const qs = d.questions || [];
    for (const q of qs) take(q, P.questions * 3 / Math.max(3, qs.length));
    take((d.topics || []).join(" "), P.topic);
    take(d.body, P.body);
    len.push(Math.round(n));
    for (const [t, f] of tf) { if (!post.has(t)) post.set(t, []); post.get(t).push(i, Math.round(f * 10) / 10); }
  });
  return {
    docs: docs.map(d => ({ id: d.id, kind: d.kind, title: d.title, updated: d.updated, topics: d.topics, url: d.url, q: d.questions || [] })),
    len, post: Object.fromEntries(post),
  };
}

export function openIndex(raw) {
  const N = raw.docs.length, post = new Map(Object.entries(raw.post));
  const idf = t => { const p = post.get(t); const n = p ? p.length / 2 : 0; return Math.log(1 + (N - n + 0.5) / (n + 0.5)); };
  const lines = raw.docs.map(d => [d.title, ...d.q].map(s => [...new Set(tokens(s))]));
  return { ...raw, N, post, idf, lines, avg: raw.len.reduce((a, b) => a + b, 0) / N, byLetter: groupVocab(post) };
}

function groupVocab(post) {
  const m = new Map();
  for (const [w, p] of post) if (w.length > 3 && !/\d/.test(w)) { if (!m.has(w[0])) m.set(w[0], []); m.get(w[0]).push([w, p.length]); }
  return m;
}

function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev2 = [], prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], prev2[j - 2] + 1);
    }
    [prev2, prev] = [prev, cur];
  }
  return prev[b.length];
}

// Finds a common word one or two letters away from what was typed, before or after its ending is trimmed.
function respell(ix, raw, floor = 0) {
  if (raw.length < 4 || /\d/.test(raw)) return null;
  let best = null, rank = Infinity;
  for (const w of new Set([raw, stem(raw)])) {
    const max = w.length > 7 ? 2 : 1;
    for (const [v, n] of ix.byLetter.get(w[0]) || []) {
      if (n < floor) continue;
      const d = distance(w, v, max);
      if (d <= max && d - Math.log10(n) / 5 < rank) { best = v; rank = d - Math.log10(n) / 5; }
    }
  }
  return best;
}

export const GUIDES = new Set(["guide", "workaround", "practice"]);

// Returns {results: [{doc, score, coverage}], weak, corrected: [[typed, used]]}
export function search(ix, query, { limit = 10, kinds = null } = {}) {
  const terms = [], corrected = [];
  const typed = new Map(rawWords(query).map(w => [stem(w), w]));
  for (const [t, raw] of typed) {
    const found = ix.post.get(t)?.length || 0, syn = [...(SYN.get(t) || [])].some(s => ix.post.has(s));
    // A word seen only once or twice may be a typing slip in one of the state's own documents.
    const fixed = syn || found > 4 ? null : respell(ix, raw, found ? 100 : 0);
    if (fixed && fixed !== t) corrected.push([raw, fixed]);
    terms.push([t, fixed || t]);
  }
  if (!terms.length) return { results: [], weak: true, corrected };

  const want = new Map();       // term -> [weight, which query term it stands for]
  terms.forEach(([, t], k) => {
    want.set(t, [1, k]);
    for (const s of SYN.get(t) || []) if (ix.post.has(s) && !(want.get(s)?.[0] >= P.syn)) want.set(s, [P.syn, k]);
  });
  const mass = terms.map(([, t]) => ix.idf(t)), total = mass.reduce((a, b) => a + b, 0);

  const best = new Map();       // doc -> best score for each query term, so synonyms do not stack
  for (const [t, [w, k]] of want) {
    const p = ix.post.get(t);
    if (!p) continue;
    const idf = Math.min(ix.idf(t), w < 1 ? mass[k] * 1.2 : Infinity);
    for (let i = 0; i < p.length; i += 2) {
      const d = p[i], f = p[i + 1];
      if (kinds && !kinds.has(ix.docs[d].kind)) continue;
      const s = w * idf * f * 2.4 / (f + 1.4 * (1 - P.len + P.len * ix.len[d] / ix.avg));
      let row = best.get(d);
      if (!row) best.set(d, row = new Float64Array(terms.length));
      if (s > row[k]) row[k] = s;
    }
  }

  let list = [...best].map(([d, hit]) => ({ d, hit, score: hit.reduce((a, b) => a + b, 0) }));
  list.sort((a, b) => b.score - a.score);
  list = list.slice(0, 150);

  // Second pass: how closely does the whole query match one title or one everyday question?
  for (const r of list) {
    let top = 0, next = 0;
    for (const line of ix.lines[r.d]) {
      let got = 0, size = 0;
      const seen = new Set();
      for (const w of line) {
        const m = want.get(w), v = ix.idf(w);
        size += v;
        if (m && !seen.has(m[1])) { got += Math.min(v, mass[m[1]]) * (m[0] < 1 ? 0.7 : 1); seen.add(m[1]); }
      }
      const fit = 2 * got / (size + total);
      if (fit > top) { next = top; top = fit; } else if (fit > next) next = fit;
    }
    r.line = top;
    r.coverage = r.hit.reduce((a, s, k) => a + (s > 0 ? mass[k] : 0), 0) / total;
    r.score = r.score * (1 - P.cover + P.cover * r.coverage) + P.line * total * (top + P.near * next);
    // Guides for state staff with read-only access repeat many titles and are rarely what a county worker needs.
    if (/^read only access/i.test(ix.docs[r.d].title) && !/read.?only|view.?only/i.test(query)) r.score *= 0.75;
    const updated = ix.docs[r.d].updated || "";
    if (updated && updated < "2026-01-01") r.score *= 0.7;
  }
  list.sort((a, b) => b.score - a.score);
  const results = list.slice(0, limit).map(r => ({ doc: ix.docs[r.d], score: r.score, coverage: r.coverage, line: r.line }));
  const weak = !results.length || (results[0].coverage < P.weak && results[0].line < P.weak);
  return { results, weak, corrected };
}
