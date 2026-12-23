// Turns the site's own markdown into page elements. Text is only ever set as text, never as HTML.

function inline(parent, text) {
  text.split(/<br>/).forEach((line, i) => {
    if (i) parent.append(document.createElement("br"));
    line.replace(/\\([\\*|])/g, (_, c) => ({ "\\": "\uE000", "*": "\uE001", "|": "\uE002" })[c])
      .split(/\*\*(.+?)\*\*/).forEach((part, k) => {
        part = part.replace(/[\uE000-\uE002]/g, c => ({ "\uE000": "\\", "\uE001": "*", "\uE002": "|" })[c]);
        if (!part) return;
        if (k % 2) { const b = document.createElement("strong"); b.textContent = part; parent.append(b); }
        else parent.append(part);
      });
  });
  return parent;
}
const el = (tag, text) => inline(document.createElement(tag), text);

function table(rows) {
  const cells = r => r.replace(/^\| | \|$/g, "").split(/ \| /);
  const t = document.createElement("table"), wrap = document.createElement("div");
  rows.filter((_, i) => i !== 1).forEach((r, i) => {
    const tr = document.createElement("tr");
    for (const c of cells(r)) { const x = el(i ? "td" : "th", c); if (!i) x.scope = "col"; tr.append(x); }
    t.append(tr);
  });
  wrap.className = "scroll"; wrap.tabIndex = 0; wrap.setAttribute("role", "region"); wrap.setAttribute("aria-label", "Table");
  wrap.append(t);
  return wrap;
}

// base: heading level the guide's own headings start under.
export function render(md, base = 3) {
  const out = document.createElement("div"), lines = md.split("\n");
  out.className = "body";
  let lists = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i], item = line.match(/^( *)(-|(\d+)\.) (.*)$/);
    if (!line.trim()) { if (!/^ *(-|\d+\.) /.test(lines[i + 1] || "")) lists = []; continue; }
    if (item) {
      const depth = item[1].length / 2, tag = item[3] ? "OL" : "UL";
      lists = lists.filter(l => l.depth < depth || (l.depth === depth && l.el.tagName === tag));
      if (!lists.length || lists.at(-1).depth < depth) {
        const l = document.createElement(tag);
        if (item[3] && item[3] !== "1") l.start = +item[3];
        (lists.at(-1)?.el.lastElementChild || out).append(l);
        lists.push({ depth, el: l });
      }
      lists.at(-1).el.append(el("li", item[4]));
      continue;
    }
    lists = [];
    const head = line.match(/^(#{2,4}) (.*)$/);
    if (head) out.append(el("h" + Math.min(6, base + head[1].length - 2), head[2]));
    else if (/^\| /.test(line)) { const rows = []; while (/^\|/.test(lines[i] || "")) rows.push(lines[i++]); i--; out.append(table(rows)); }
    else out.append(el("p", line));
  }
  return out;
}
