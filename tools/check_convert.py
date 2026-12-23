"""Compares every converted Word guide with its original and scans for personal details.

Exits 1 if any original word is missing from the markdown.
"""
import collections
import html
import json
import pathlib
import re
import sys
import zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
manifest = {m["url"]: m for m in json.loads((ROOT / "sources/manifest.json").read_text("utf8"))}


def words(s):
    return re.findall(r"[a-z0-9]+", s.lower())


def original(path):
    x = zipfile.ZipFile(path).read("word/document.xml").decode("utf8")
    for tag in ("mc:Fallback", "w:del", "w:instrText", "w:sdtPr"):
        x = re.sub(rf"<{tag}(?: [^>]*[^/])?>.*?</{tag}>", " ", x, flags=re.S)
    # Picture positions are stored as text inside the file but are not content.
    x = re.sub(r"<(wp:align|wp:posOffset|wp14:pct\w+)>[^<]*</\1>", " ", x)
    paras = [p for p in re.split(r"(?=<w:p[ >])", x) if 'w:pStyle w:val="TOC' not in p]
    x = "".join(paras)
    x = re.sub(r"<w:t(?: [^>]*)?>|</w:t>", "", x)
    x = re.sub(r"<w:noBreakHyphen/>", "-", x)
    x = re.sub(r"</w:p>|<w:tab/>|<w:br[^>]*/>|</w:tc>", " ", x)
    return html.unescape(re.sub(r"<[^>]+>", "", x)).replace("\u200b", "").replace("\ufeff", "")


bad = checked = 0
for f in sorted((ROOT / "content").glob("*/*.md")):
    if f.parent.name not in ("guide", "workaround", "practice"):
        continue
    head, body = f.read_text("utf8").split("\n---\n", 1)
    url = json.loads(re.search(r"^url: (.*)$", head, re.M)[1])
    m = manifest.get(url)
    if not m or m["ext"] != "docx":
        continue
    checked += 1
    flat = lambda s: "".join(words(s))
    have = body.replace("<br>", " ").replace("\\", "")
    missing = collections.Counter(words(original(ROOT / f"work/files/{m['etag']}.docx"))) - collections.Counter(words(have))
    missing = {w: n for w, n in missing.items() if w not in flat(have)}
    if missing:
        bad += 1
        print("MISSING", f.name, dict(list(missing.items())[:8]))
print(f"{checked} Word guides checked, {bad} with missing words")

if "--scan" in sys.argv:
    pat = {"email": r"[\w.+-]+@[\w-]+\.[\w.]+", "phone": r"\(?\b\d{3}\)?[-. ]\d{3}[-. ]\d{4}\b", "ssn": r"\b\d{3}-\d{2}-\d{4}\b",
           "secret": r"(?i)\b(password|passcode) ?(is|:) ?\S+"}
    for k, p in pat.items():
        hits = collections.defaultdict(set)
        for f in (ROOT / "content").glob("*/*.md"):
            for h in re.finditer(p, f.read_text("utf8").split("\n---\n", 1)[1]):
                hits[h[0]].add(f.stem)
        print(k, {h: sorted(v)[:2] for h, v in list(hits.items())[:45]})
sys.exit(bad > 0)
