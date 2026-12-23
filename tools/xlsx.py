"""Reads a spreadsheet with the standard library. sheets(path) -> {name: [[cell, ...], ...]}"""
import html
import re
import zipfile
import xml.etree.ElementTree as ET

NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
REL = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"


def _col(ref):
    n = 0
    for ch in re.match(r"[A-Z]+", ref)[0]:
        n = n * 26 + ord(ch) - 64
    return n - 1


def _clean(s):
    s = re.sub(r"_x000D_", "", s)
    return s.replace("\u200b", "").replace("\u00a0", " ").strip()


def sheets(path):
    z = zipfile.ZipFile(path)
    shared = []
    if "xl/sharedStrings.xml" in z.namelist():
        for si in ET.fromstring(z.read("xl/sharedStrings.xml")).findall("m:si", NS):
            parts = [t.text or "" for t in si.findall("m:t", NS)]
            parts += [t.text or "" for r in si.findall("m:r", NS) for t in r.findall("m:t", NS)]
            shared.append(_clean("".join(parts)))
    rels = {r.get("Id"): r.get("Target") for r in ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))}
    out = {}
    for s in ET.fromstring(z.read("xl/workbook.xml")).find("m:sheets", NS):
        target = rels[s.get(REL)].lstrip("/")
        target = target if target.startswith("xl/") else "xl/" + target
        if "worksheets" not in target:
            continue
        rows = []
        for r in ET.fromstring(z.read(target)).iter("{%s}row" % NS["m"]):
            row = []
            for c in r.findall("m:c", NS):
                i = _col(c.get("r"))
                row += [""] * (i + 1 - len(row))
                v = c.find("m:v", NS)
                if c.get("t") == "s" and v is not None:
                    row[i] = shared[int(v.text)]
                elif c.get("t") == "inlineStr":
                    row[i] = _clean("".join(t.text or "" for t in c.iter("{%s}t" % NS["m"])))
                elif v is not None:
                    row[i] = _clean(v.text or "")
            if any(row):
                rows.append(row)
        out[s.get("name")] = rows
    return out
