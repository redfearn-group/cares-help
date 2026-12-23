# CARES Guide Search Implementation Plan

> **For agentic workers:** Execute natively with superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A free public page where anyone types an everyday question about CWS-CARES and gets the state's own steps.

**Architecture:** Python converts the state's documents to markdown in `content/`. Node builds one search index from that markdown, the question lists and the crosswalk. A static page on GitHub Pages searches the index in the browser.

**Tech Stack:** Python 3.14 standard library plus PyMuPDF; Node 24 with no runtime packages; plain HTML, CSS and JavaScript.

**Spec:** `docs/design.md` (approved 22 DEC 2026)

## Global Constraints

- Nothing a visitor types leaves the browser. No outside scripts, fonts or analytics.
- Every page says: "Unofficial. Not run by the State of California." No state logo.
- Weak match text includes the Help Desk number (800) 830-1868.
- Site name: "CARES Guide Search (unofficial)". Address: redfearn.group/cares-help/.
- Launch mark: correct guide in the top three for at least 90 of 100 questions written separately from the question lists.
- WCAG 2.2 AA. No em-dashes in our own copy; the state's text stays as written.
- State pages are listed through a normal browser. Never work around a site block.

## Files

| Path | Responsibility |
|---|---|
| `sources/manifest.json` | Every source document: `{id, kind, category, title, url, updated}` |
| `tools/fetch.py` | Downloads manifest files into `work/` (git-ignored) |
| `tools/convert.py` | Word, PDF, FAQ and crosswalk to `content/**/*.md` |
| `tools/check_convert.py` | Compares each markdown file with its original |
| `content/questions.json` | `{id: [everyday questions]}` |
| `tools/build.mjs` | Writes `site/data/index.json` and `site/data/docs/<id>.json` |
| `site/search.js` | `buildIndex(docs, synonyms)`, `search(index, query, limit)` |
| `site/index.html`, `app.js`, `style.css` | The page |
| `tests/search.test.mjs`, `tests/eval.json`, `tests/eval.mjs` | Unit tests and the 100-question test |

## Review Focus

1. Misspelled words ("adress", "referal") still find the guide.
2. A question the guides do not cover shows the weak-match message, not a confident wrong guide.
3. A guide replaced by a newer version appears once, with the newer date.
4. An empty search, or one of only common words, does not break the page.
5. Text from a guide or a visitor containing `<` or `&` displays as text and never runs as code.

### Task 1: Collect

- [x] List every document from the Quick Guides, Interim Guidance, Supplemental Training and Training Videos pages, all FAQ pages, and the crosswalk
- [x] Write `sources/manifest.json`; the same file listed under several roles becomes one entry with several categories
- [x] `fetch.py` downloads all; every entry is either present or listed as failed

### Task 2: Convert

**Produces:** markdown with front matter `id, title, kind, category, updated, url`, numbered steps kept in order.

- [x] Test: "Court Hearing Date" yields STEP 1 to STEP 3 in order and its two notes
- [x] Test: tables become markdown tables; headers, footers and image alt text are left out
- [x] `check_convert.py`: every word of each original body appears in its markdown; expected missing count 0

### Task 3: Everyday questions

- [x] Each guide gets 6 to 10 questions in the words a caseworker would use, including old CWS/CMS terms where the crosswalk has them
- [x] Every id in the manifest has an entry; no question is blank or repeated within a guide

### Task 4: Search

**Produces:** `search(index, query, limit) -> {results: [{id, score}], weak: boolean}`

- [x] Tests: exact topic, misspelling, old term finds new term, empty query returns `{results: [], weak: true}`, uncovered topic returns `weak: true`
- [x] Weighted BM25 over title, questions, headings and body, with synonyms and one-edit spelling matches

### Task 5: Page

- [x] Search box, example questions, best match with full steps, other matches, topic browsing, "Workaround" label, date, link to the official guide
- [x] All document and visitor text inserted with `textContent`
- [x] Checked at 375 px and desktop, by keyboard, and with an accessibility checker

### Task 6: Launch test

- [x] 100 questions with correct guide ids in `tests/eval.json`, written without looking at `questions.json`
- [x] `node tests/eval.mjs` reports at least 90; tune on separate practice questions, never on these 100

### Task 7: Publish and refresh

- [ ] Public repo `redfearn-group/cares-help`; Pages deploys on merge to `main`; tests run first
- [ ] Live page checked on phone and desktop sizes
- [ ] Weekly scheduled task: list, fetch changes, convert, write questions for new guides, test, publish, or report the problem and stop
