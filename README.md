# CARES Guide Search (unofficial)

Ask a question about CWS-CARES in your own words and get the official steps: **https://redfearn.group/cares-help/**

CWS-CARES is California's child welfare case system. It replaced CWS/CMS statewide on December 7, 2026. The state publishes hundreds of help documents for it. This site makes them searchable in everyday language, including the old CWS/CMS terms.

This is not a state website. It shows the text published by California's Child Welfare Digital Services and links to each original. If the two differ, follow the original. For help with the system itself, call the CWS-CARES Help Desk at (800) 830-1868.

## What is here

| Folder | Contents |
| :--- | :--- |
| `content/` | Every help document as a markdown file, with its date and a link to the original |
| `content/questions/` | Everyday questions written for each guide. Search uses them; the site does not present them as state content. |
| `site/` | The web page and the search |
| `tools/` | Collecting, converting, checking and building |
| `tests/` | The search tests, including the 100-question launch test |
| `docs/` | The design and the build plan |

## Privacy

Searches run in the visitor's browser. Questions are not sent anywhere or recorded.

## Rules for changes

- A change publishes only if the right guide is in the top three for at least 90 of the 100 test questions. Never tune search against `tests/eval.json`; use `tests/practice.json` and `tools/tune.mjs`.
- State documents keep their own wording. Trainer and county names in the state's training spreadsheet are left out.
- Material that needs a CWS-CARES Hub sign-in does not belong here.

## Rights

The state's Conditions of Use describe its site content as generally public domain unless otherwise indicated. Credit for the guides belongs to Child Welfare Digital Services.
