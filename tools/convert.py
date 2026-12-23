"""Converts everything collected from the state into markdown under content/.

Usage: python tools/convert.py
"""
import datetime as dt
import email.utils
import hashlib
import html
import io
import json
import pathlib
import re
import shutil
import sys
import xml.etree.ElementTree as ET
import zipfile

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import xlsx  # noqa: E402
from fetch import slug  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
FILES, CONTENT = ROOT / "work/files", ROOT / "content"
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
SKIP = {W + "del", W + "instrText", W + "delText", W + "pPr", W + "rPr", W + "sdtPr",
        "{http://schemas.openxmlformats.org/markup-compatibility/2006}Fallback"}
SKIP_TITLES = {"List of CWS-CARES Quick Guides", "Supplemental Training Survey Dashboard Results"}
QUICK_PAGE = "https://cwds.ca.gov/IP-Quick-Access-CWS-CARES-V1-Quick-Guides-and-Reference-Materials"
INTERIM_PAGE = "https://cwds.ca.gov/IP-Quick-Access-CWS-CARES-V1-Interim-Guidance-Desk-Guides"


def tidy(s):
    return re.sub(r"[ \t\u00a0]+", " ", s.replace("\u200b", "").replace("\ufeff", ""))


def esc(s):
    return s.replace("\\", "\\\\").replace("*", "\\*")


class Docx:
    def __init__(self, data):
        z = zipfile.ZipFile(io.BytesIO(data))
        self.body = ET.fromstring(z.read("word/document.xml")).find(W + "body")
        self.fmt = {}
        if "word/numbering.xml" in z.namelist():
            root = ET.fromstring(z.read("word/numbering.xml"))
            abstract = {a.get(W + "abstractNumId"): {l.get(W + "ilvl"): l.find(W + "numFmt").get(W + "val")
                        for l in a.findall(W + "lvl") if l.find(W + "numFmt") is not None}
                        for a in root.findall(W + "abstractNum")}
            for n in root.findall(W + "num"):
                self.fmt[n.get(W + "numId")] = abstract.get(n.find(W + "abstractNumId").get(W + "val"), {})
        self.count = {}

    def runs(self, el, bold=False):
        for c in el:
            if c.tag in SKIP:
                continue
            if c.tag == W + "r":
                b = c.find(f"{W}rPr/{W}b")
                on = b is not None and b.get(W + "val") not in ("0", "false")
                for t in c:
                    if t.tag == W + "t":
                        yield t.text or "", on
                    elif t.tag in (W + "tab", W + "br", W + "cr"):
                        yield " ", on
                    elif t.tag == W + "noBreakHyphen":
                        yield "-", on
                    elif t.tag not in SKIP:
                        yield from self.runs(t)
            elif c.tag == W + "p":
                yield from self.runs(c)
                yield " ", False
            else:
                yield from self.runs(c)

    def inline(self, p):
        parts = []
        for text, bold in self.runs(p):
            text = tidy(text)
            if not text:
                continue
            if parts and (parts[-1][1] == bold or not text.strip()):
                parts[-1][0] += text
            else:
                parts.append([text, bold])
        if not any(not b and t.strip() for t, b in parts):
            return esc("".join(t for t, _ in parts)).strip(), bool(parts)
        out = ""
        for t, b in parts:
            core = t.strip()
            if b and core:
                lead, trail = t[:len(t) - len(t.lstrip())], t[len(t.rstrip()):]
                out += f"{lead}**{esc(core)}**{trail}"
            else:
                out += esc(t)
        return re.sub(r" +", " ", out).strip(), False

    def blocks(self, parent):
        for el in parent:
            if el.tag == W + "p":
                yield from self.para(el)
            elif el.tag == W + "tbl":
                yield from self.table(el)
            elif el.tag in (W + "sdt", W + "sdtContent", W + "ins"):
                yield from self.blocks(el)

    def para(self, p):
        text, all_bold = self.inline(p)
        if not re.search(r"\w", text):
            return
        s = p.find(f"{W}pPr/{W}pStyle")
        style = s.get(W + "val") if s is not None else ""
        if style.upper().startswith("TOC"):
            return
        num = p.find(f"{W}pPr/{W}numPr")
        if style.lower() in ("title", "carestitle") or style.startswith("Heading"):
            level = 2 if not style[-1].isdigit() else min(int(style[-1]) + 1, 4)
            yield "#" * level + " " + text.replace("**", "")
            return
        if num is not None and num.find(W + "numId") is not None:
            nid = num.find(W + "numId").get(W + "val")
            lv = num.find(W + "ilvl")
            lv = lv.get(W + "val") if lv is not None else "0"
            if nid != "0":
                pad = "  " * int(lv)
                if self.fmt.get(nid, {}).get(lv, "bullet") in ("bullet", "none"):
                    yield f"{pad}- {text}"
                else:
                    for k in [k for k in self.count if k[0] == nid and int(k[1]) > int(lv)]:
                        del self.count[k]
                    self.count[nid, lv] = self.count.get((nid, lv), 0) + 1
                    yield f"{pad}{self.count[nid, lv]}. {text}"
                return
        yield f"**{text}**" if all_bold and len(text) < 160 else text

    def table(self, tbl):
        rows = []
        for tr in tbl.iter(W + "tr"):
            row = []
            for tc in tr.findall(W + "tc") + [c for s in tr.findall(W + "sdt") for c in s.iter(W + "tc")]:
                row.append("<br>".join(t for t in (self.inline(p)[0] for p in tc.iter(W + "p")) if t).replace("|", "\\|"))
            if any(row):
                rows.append(row)
        if rows:
            yield table_md(rows)

    def markdown(self):
        out, prev = "", None
        for b in self.blocks(self.body):
            is_list = bool(re.match(r"\s*(-|\d+\.) ", b))
            out += ("\n" if prev and is_list else "\n\n") + b if out else b
            prev = is_list
        return out


def table_md(rows):
    n = max(map(len, rows))
    rows = [r + [""] * (n - len(r)) for r in rows]
    line = lambda r: "| " + " | ".join(r) + " |"
    return "\n".join([line(rows[0]), "|" + " --- |" * n] + [line(r) for r in rows[1:]])


def cell(s):
    return esc(tidy(re.sub(r"\s*\n\s*", "<br>", s))).replace("|", "\\|")


def pdf_md(data):
    import pymupdf
    pages = []
    for pg in pymupdf.open(stream=data, filetype="pdf"):
        pages.append([tidy(re.sub(r"\s*\n\s*", " ", b[4])).strip() for b in pg.get_text("blocks", sort=True) if b[6] == 0])
    seen = {}
    for blocks in pages:
        for b in set(blocks):
            seen[b] = seen.get(b, 0) + 1
    out = []
    for blocks in pages:
        for b in blocks:
            if not re.search(r"\w", b) or re.fullmatch(r"(page )?\d+( of \d+)?", b, re.I):
                continue
            if len(pages) > 2 and seen[b] >= max(3, len(pages) - 1):
                continue
            b = re.sub(r"^[•●▪◦o] +", "- ", b)
            out.append(b if b.startswith("- ") else esc(b))
    return "\n\n".join(out)


def html_md(s):
    s = re.sub(r"(?is)<(script|style).*?</\1>", "", s)
    s = re.sub(r"\s+", " ", s)
    s = re.sub(r"(?i)<li[^>]*>", "\n- ", s)
    s = re.sub(r"(?i)</?(p|div|ul|ol|tr|h\d)[^>]*>", "\n\n", s)
    s = re.sub(r"(?i)<br\s*/?>", "\n\n", s)
    s = esc(html.unescape(re.sub(r"<[^>]+>", "", s)))
    lines = [tidy(l).strip() for l in s.split("\n")]
    s = re.sub(r"\n{3,}", "\n\n", "\n".join(lines)).strip()
    s = re.sub(r"\n\n(?=- )", "\n", s)
    return re.sub(r"^A:\s*", "", s)


def lines_md(s):
    return "\n\n".join(esc(tidy(l)).strip() for l in s.split("\n") if l.strip())


def when(modified):
    return email.utils.parsedate_to_datetime(modified).date().isoformat() if modified else ""


DOCS = {}
KINDS = ("guide", "workaround", "practice", "faq", "training-qa", "known-issue", "term", "video")


def write(kind, sid, title, body, url, updated="", categories=(), **extra):
    assert kind in KINDS, kind
    base, n = sid, 2
    while sid in DOCS:
        sid, n = f"{base}-{n}", n + 1
    meta = {"id": sid, "kind": kind, "title": tidy(title).strip(), "updated": updated or "",
            "categories": list(categories), "url": url, **extra}
    DOCS[sid] = meta
    d = CONTENT / kind
    d.mkdir(parents=True, exist_ok=True)
    head = "\n".join(f"{k}: {json.dumps(v, ensure_ascii=False)}" for k, v in meta.items())
    (d / f"{sid}.md").write_text(f"---\n{head}\n---\n\n{body.strip()}\n", encoding="utf8", newline="\n")
    return sid


def load(e):
    return (FILES / f"{e['etag']}.{e['ext']}").read_bytes()


def fingerprint(body):
    return hashlib.sha1(re.sub(r"\W+", "", body).lower().encode()).hexdigest()


def guides(manifest):
    by_title = {}
    for e in manifest:
        if e["ext"] not in ("docx", "pdf") or e["title"] in SKIP_TITLES:
            continue
        if e["error"]:
            by_title.setdefault((e["kind"], e["title"]), [])
            continue
        body = Docx(load(e)).markdown() if e["ext"] == "docx" else pdf_md(load(e))
        by_title.setdefault((e["kind"], e["title"]), []).append((e, body))

    zipped = zipfile.ZipFile(ROOT / "work/desk-guides.zip")
    bodies = {}
    for (kind, title), versions in by_title.items():
        if not versions:
            hit = [i for i in zipped.infolist() if slug(title) in slug(i.filename.rsplit("/", 1)[-1])]
            if not hit:
                print("no readable copy:", title)
                continue
            versions = [({"updated": None, "modified": None, "categories": [], "url": INTERIM_PAGE},
                         Docx(zipped.read(hit[0])).markdown())]
        cats = []
        for e in [m for m in manifest if (m["kind"], m["title"]) == (kind, title)]:
            cats += [c for c in e["categories"] if c not in cats]
        # The newest version wins: first by the date in its title, then by upload time.
        e, body = max(versions, key=lambda v: (v[0]["updated"] or "", when(v[0]["modified"])))
        key = (kind, fingerprint(body))
        if key in bodies:
            continue
        clean = re.sub(r"^Desk Guide\s*-\s*", "", title)
        updated = e["updated"] or when(e["modified"])
        sid = slug(clean)
        # A few titles carry the date in an unusual form. The id keeps it; the shown title does not.
        m = re.search(r"\s*(?:Updated)?\s*-\s*(\d\d)\.(\d\d)\.(\d{4})$", clean)
        if m:
            clean, updated = clean[:m.start()], f"{m[3]}-{m[1]}-{m[2]}"
        bodies[key] = write(kind, sid, clean, body, e["url"], updated, cats)


def faqs():
    for f in json.loads((ROOT / "work/faq1.json").read_text("utf8")) + json.loads((ROOT / "work/faq2.json").read_text("utf8")):
        q = re.sub(r"^Q:\s*", "", f["q"])
        day = dt.datetime.strptime(f["date"], "%B %d, %Y").date().isoformat()
        write("faq", "faq-" + f["url"].rsplit("/", 1)[-1], q, html_md(f["html"]), f["url"], day, dict.fromkeys(f["cats"]))


def sheets_of(manifest, start):
    e = next(m for m in manifest if m["title"].startswith(start))
    return e, xlsx.sheets(FILES / f"{e['etag']}.xlsx")


NO_ANSWER = re.compile(r"unable to provide a response|thank you for providing feedback|closing (this )?(item|ticket)", re.I)


def training(manifest):
    """Question, answer and topic only. Trainer and county names stay out."""
    e, sheets = sheets_of(manifest, "Parking Lot Responses")
    for name, rows in sheets.items():
        if not name.startswith("Published"):
            continue
        m = re.search(r"(\d+)\.(\d+)\.(\d+)", name)
        day = f"20{m[3]}-{int(m[1]):02d}-{int(m[2]):02d}"
        for r in rows[2:]:
            r = r + [""] * (9 - len(r))
            if not r[5] or not r[8] or NO_ANSWER.search(r[8]):
                continue
            write("training-qa", f"training-{slug(r[0])}", re.sub(r"\s+", " ", r[5]), lines_md(r[8]), e["url"], day, [r[2]] if r[2] else [])


def workaround_index(manifest):
    e, sheets = sheets_of(manifest, "CWS CARES Interim Workaround")
    rows = next(v for k, v in sheets.items() if "Workarounds" in k)
    at = next(i for i, r in enumerate(rows) if r[0].startswith("User Story #"))
    for r in rows[at + 1:]:
        r = r + [""] * (8 - len(r))
        if not r[3] or not r[5]:
            continue
        body = f"**What is happening**\n\n{lines_md(r[3])}\n\n**What to do**\n\n{lines_md(r[5])}"
        if r[6]:
            body += f"\n\n**Desk guide:** {esc(r[6])}"
        if r[7]:
            body += f"\n\n**Planned fix release:** {esc(r[7])}"
        write("known-issue", "issue-" + slug(r[0]), re.sub(r"\s+", " ", r[1]) or r[3][:120], body, e["url"], when(e["modified"]), [r[2]] if r[2] else [])


def tables(manifest):
    e, sheets = sheets_of(manifest, "Eligibility - CalSAWS Transaction Error")
    for name, rows in sheets.items():
        rows = [[cell(c) for c in r[1:]] for r in rows]
        wide = [i for i, r in enumerate(rows) if sum(bool(c) for c in r) > 2]
        if wide:
            body = "\n\n".join(c for r in rows[:wide[0]] for c in r if c) + "\n\n" + table_md(rows[wide[0]:])
        else:
            body = "\n\n".join(c for r in rows for c in r if c)
        write("guide", slug(f"calsaws-transaction-error-guide-{name}"), f"CalSAWS Transaction Error Guide: {name}", body, e["url"], when(e["modified"]), e["categories"])


def terms(manifest):
    e, sheets = sheets_of(manifest, "Key Legacy Terminology Crosswalk")
    pairs = []
    for r in sheets["Key Terminology Crosswalk"][1:]:
        r = r + [""] * (5 - len(r))
        area, old, system, new, why = (re.sub(r"[ \t]+", " ", c) for c in r[:5])
        if not new:
            continue
        fresh = not old or "did not exist" in old.lower()
        flat = lambda s: re.sub(r"\s*\n\s*", ", ", s)
        title = f"New in CWS-CARES: {flat(new)}" if fresh else f"{flat(old)} is now {flat(new)}"
        body = (f"**Old term ({system or 'CWS/CMS'}):** {lines_md(old)}\n\n" if not fresh else "") + f"**CWS-CARES term:** {lines_md(new)}\n\n{lines_md(why)}"
        write("term", "term-" + slug(f"{'' if fresh else old}-{new}")[:70], title, body, e["url"], "2026-10-01", [area])
        if not fresh:
            pairs.append({"old": flat(old), "new": flat(new)})
    for r in sheets["Navigation Terms"][1:]:
        r = r + [""] * (3 - len(r))
        if r[1]:
            write("term", "screen-term-" + slug(r[0]), f"What is: {r[0]}", lines_md(r[1]), e["url"], "2026-10-01", ["Navigation"])
    (CONTENT / "crosswalk.json").write_text(json.dumps(pairs, indent=1, ensure_ascii=False) + "\n", encoding="utf8", newline="\n")


def videos(manifest):
    seen = set()
    for e in manifest:
        if e["ext"] == "mp4" and not e["error"] and slug(e["title"]) not in seen:
            seen.add(slug(e["title"]))
            write("video", "video-" + slug(e["title"]), e["title"], "Training video on the state's site.", e["url"], e["updated"] or when(e["modified"]))


def main():
    manifest = json.loads((ROOT / "sources/manifest.json").read_text("utf8"))
    # Only the folders this script writes. content/questions is written separately and must survive.
    for kind in KINDS:
        shutil.rmtree(CONTENT / kind, ignore_errors=True)
    guides(manifest)
    tables(manifest)
    faqs()
    training(manifest)
    workaround_index(manifest)
    terms(manifest)
    videos(manifest)
    counts = {}
    for m in DOCS.values():
        counts[m["kind"]] = counts.get(m["kind"], 0) + 1
    print(sum(counts.values()), counts)


if __name__ == "__main__":
    main()
