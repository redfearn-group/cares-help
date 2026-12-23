# CARES help search: design

Status: approved and built 22 DEC 2026. Launch test: 92 of 100 in the top three on the second, unseen test. The first test scored 87, so its questions became practice data and the question lists were extended.

## Purpose

CWS-CARES replaced CWS/CMS statewide on 07 DEC 2026, and people are struggling to learn it. The state's help is good but spread over hundreds of separate Word files. This site lets anyone in California type a question the way they would say it out loud and get the official steps.

## Goals

- Free to run and free to use. No sign-in or passcode.
- Everyday wording works, including old CWS/CMS terms.
- The official steps appear on the page, with the source guide's date and a link to the original.
- Works on a locked-down county computer and on a phone.
- Meets WCAG 2.2 AA accessibility.

## Not included

- AI-written answers. The site shows the state's own words.
- Anything behind the CWS-CARES Hub sign-in.
- Advice about a particular child, family or case.
- Any record of who asked what.
- Video transcripts. Videos are listed by title and linked.

## What would make it a failure

- People mistake it for an official state site.
- It shows retired guidance as current.
- It returns a wrong guide with no sign that the match is weak.

## Approaches considered

1. **Search only, on GitHub.** Free. Shows official text, does not compose an answer. **Chosen 22 DEC 2026.**
2. **Low-cost AI answers.** About $40 to $110 a month at 1,000 questions a day (estimate).
3. **Stronger AI answers.** About $800 a month at the same volume (estimate).

The markdown files made for approach 1 are what 2 or 3 would need, so AI can be added later.

## Sources

| Source | Size | Note |
|---|---|---|
| Quick Guides | 797 Word files and 80 PDFs in the state's 04 DEC 2026 zip | About 165,000 words in the Word files. Newer versions are on the web page. |
| Interim Guidance Desk Guides | 81 Word files | Workarounds. Shown first when they apply. |
| FAQ | 93 pages, about 920 questions | Estimated from the page count |
| Terminology crosswalk | One spreadsheet | Old term, new term, explanation |
| Supplemental training, glossary, bulletins | Small | Bulletins limited to current how-to content |
| Training videos | About 100 links, may overlap | Title and link only |

The state's Conditions of Use say its content is generally public domain unless otherwise indicated. Each page credits CWDS and links to the original.

## How search works

A rough keyword search was tried on 12 everyday questions against the 878 Word guides. Judging by titles, it found a useful guide for about half. "How do I close a case?" returned closing a court case or a warrant. "Where did the client notebook go?" returned nothing useful.

Three additions address that:

1. **A question list for every guide.** Claude reads each guide once and writes the everyday questions it answers. These are searched but not displayed as state content.
2. **The state's crosswalk as synonyms,** so an old CWS/CMS term finds its replacement.
3. **The FAQ as a source.** It directly covers some questions the guides missed, such as where to upload JV-220 documents.

Search runs inside the visitor's browser. Questions are never sent anywhere.

A browser-based AI matching model was considered and set aside: each new visitor would download tens of megabytes, and county computers may block it.

## What people see

- One search box, example questions, and browsing by topic.
- The best match, with its steps shown in full. Other likely guides sit below it.
- The guide's date, a "Workaround" label where it applies, and a button to the official guide, which has the screenshots.
- When the match is weak: a plain statement that nothing clearly matches, and the Help Desk number, (800) 830-1868.
- On every page: "Unofficial. Not run by the State of California." No state logo or look-alike design.

## Keeping it current

- A weekly scheduled task compares the state's lists with ours, converts new and changed guides, removes retired ones, reruns the test and publishes.
- If the test score drops or a source page cannot be read, it does not publish, and it reports the problem.
- The page shows the date of the last successful check.

## Test before launch

- 100 everyday questions, written separately from the question lists used by search, each with its correct guide recorded.
- Pass mark: the correct guide is in the top three for at least 90.
- Every converted guide is compared with its original for missing steps.
- Checked on phone and desktop sizes, by keyboard, and with an accessibility checker.

## Builder's calls

- Public repository `redfearn-group/cares-help`, served at redfearn.group/cares-help/.
- Site name: "CARES Guide Search (unofficial)".
- Light page, plain layout, no tracking or outside scripts.
- Screenshots stay on the state's site in version 1. The Quick Guides zip alone is 490 MB.
