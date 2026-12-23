"""Builds sources/manifest.json from work/listing.json and downloads each file.

Usage: python tools/fetch.py
Re-running only downloads files whose version on the server has changed.
"""
import collections
import concurrent.futures as cf
import json
import pathlib
import re
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
FILES = ROOT / "work" / "files"
MANIFEST = ROOT / "sources" / "manifest.json"
KIND = {"quick": "guide", "interim": "workaround", "supplemental": "practice",
        "videos": "video", "parking": "training-qa"}
CROSSWALK = ("https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/ckeditor/"
             "attachment_file/data/2957/Key_Legacy_Terminology_Crosswalk_as_of_10012026.xlsx")


def quote(url):
    p = urllib.parse.urlsplit(url)
    return urllib.parse.urlunsplit((p.scheme, p.netloc, urllib.parse.quote(p.path, safe="/%+,()&'!~*;=:@$"), p.query, ""))


def request(url, method="GET"):
    req = urllib.request.Request(quote(url), method=method, headers={"User-Agent": "guide-search/1.0"})
    return urllib.request.urlopen(req, timeout=120)


def name_of(url):
    return urllib.parse.unquote(urllib.parse.urlsplit(url).path).replace("+", " ").split("/")[-1]


def split_title(raw):
    """'Topic - Thing - Updated 11.13.2026' -> ('Topic - Thing', '2026-11-13')"""
    raw = re.sub(r"\.(docx|pdf|xlsx|pptx|mp4)$", "", raw.replace("\u00a0", " ").strip(), flags=re.I)
    m = re.search(r"[\s\-_(]*\bupdated?\s*:?\s*(\d{1,2})[.\-/_](\d{1,2})(?:[.\-/_](\d{2,4}))?\.?\)?", raw, re.I)
    updated = None
    if m:
        mm, dd, yy = int(m[1]), int(m[2]), m[3] or "2026"
        if 1 <= mm <= 12 and 1 <= dd <= 31:
            updated = f"{2000 + int(yy) if len(yy) == 2 else int(yy)}-{mm:02d}-{dd:02d}"
        raw = raw[:m.start()] + raw[m.end():]
    return re.sub(r"\s+", " ", raw.replace("_", " ")).strip(" -"), updated


def slug(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")[:90].strip("-")


def head(url):
    try:
        with request(url, "HEAD") as r:
            return url, r.headers["ETag"].strip('"'), r.headers["Last-Modified"], None
    except Exception as e:
        return url, None, None, str(e)


def main():
    listing = json.loads((ROOT / "work/listing.json").read_text(encoding="utf8"))
    listing.append({"kind": "terms", "crumbs": [], "title": "Key Legacy Terminology Crosswalk", "url": CROSSWALK})
    listing = [x for x in listing if not x["url"].lower().split("?")[0].endswith(".zip")]
    urls = sorted({x["url"] for x in listing})
    with cf.ThreadPoolExecutor(16) as ex:
        info = {u: (e, m, err) for u, e, m, err in ex.map(head, urls)}

    groups = collections.OrderedDict()
    for x in listing:
        etag = info[x["url"]][0]
        groups.setdefault(etag or x["url"], []).append(x)

    entries, used = [], collections.Counter()
    for etag, xs in groups.items():
        x = xs[0]
        title, updated = split_title(x["title"] or name_of(x["url"]))
        file_title, file_updated = split_title(name_of(x["url"]))
        sid = slug(title or file_title)
        used[sid] += 1
        if used[sid] > 1:
            sid = f"{sid}-{used[sid]}"
        cats = []
        for y in xs:
            c = " > ".join(y["crumbs"][1:])
            if c and c not in cats:
                cats.append(c)
        modified = info[x["url"]][1]
        entries.append({"id": sid, "kind": KIND.get(x["kind"], x["kind"]), "title": title or file_title,
                        "updated": updated or file_updated, "categories": cats, "url": x["url"],
                        "ext": name_of(x["url"]).rsplit(".", 1)[-1].lower(), "etag": info[x["url"]][0],
                        "modified": modified, "error": info[x["url"]][2]})

    FILES.mkdir(parents=True, exist_ok=True)

    def get(e):
        if e["error"] or e["ext"] in ("mp4", "zip"):
            return
        path = FILES / f"{e['etag']}.{e['ext']}"
        if path.exists():
            return
        try:
            with request(e["url"]) as r:
                data = r.read()
            path.write_bytes(data)
        except Exception as ex:
            e["error"] = str(ex)

    with cf.ThreadPoolExecutor(12) as ex:
        list(ex.map(get, entries))
    MANIFEST.write_text(json.dumps(entries, indent=1, ensure_ascii=False) + "\n", encoding="utf8", newline="\n")
    print(collections.Counter((e["kind"], e["ext"]) for e in entries))
    print("failed:", [(e["title"], e["error"]) for e in entries if e["error"]])
    print("same title, different file:", [k for k, v in used.items() if v > 1])


if __name__ == "__main__":
    main()
