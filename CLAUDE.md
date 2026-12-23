# CLAUDE.md

Public search over CWS-CARES help documents. Read `README.md` for the rules and `docs/design.md` for why it works this way.

## Commands

```sh
npm test                          # search unit tests
npm run eval                      # launch test; exits 1 below 90 of 100
npm run build                     # content/ to site/data/ (git-ignored)
node tests/eval.mjs tests/practice.json --show   # misses to learn from
python -X utf8 tools/fetch.py            # work/listing.json to sources/manifest.json, plus downloads
python -X utf8 tools/convert.py          # rewrites content/ except content/questions
python -X utf8 tools/check_convert.py --scan     # no lost text, no personal details
```

Preview: `preview_start` with `cares-help` (port 4335).

## Refresh

1. Run `tools/collect.js` in a Playwright browser and save the three files it names. Move them into this repo's `work/` if they land elsewhere.
2. Compare counts with the last run before going on. If a page fails or a count falls by more than 10 percent, stop and report. Do not publish a smaller set.
3. `fetch.py`, `convert.py`, `check_convert.py --scan`.
4. `npm run build` prints guides without questions and questions without a guide. Write 10 everyday questions for each new guide in `content/questions/first.json` following `docs/questions.md`, and remove entries for retired guides. If a guide's steps changed, reread its questions.
5. If a retired guide appears in `tests/eval.json`, replace its id with the guide that took its place. If none did, replace that question with one for a new guide.
6. Put today's date in `sources/checked.txt`, then `npm test`, `npm run eval`, pull request, merge after the check passes.

`work/desk-guides.zip` is the state's zip of desk guides. It covers guides whose own link is broken.

## Traps

- `convert.py` must only clear the folders in `KINDS`. It once deleted `content/questions`.
- Guide ids come from the state's titles. A renamed guide gets a new id and loses its questions, so move them.
- Text from guides and visitors is only ever inserted as text. Keep it that way.
