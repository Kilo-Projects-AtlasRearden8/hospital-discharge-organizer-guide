# STATUS — Hospital Discharge Organizer Guide

## What was built

An education-only markdown manual and static HTML site that helps families and
caregivers track hospital discharge instructions, follow-up appointments, new
prescriptions, and warning signs after a patient leaves the hospital. Includes
a printable checklist. Works offline, requires no account, no internet, and no
API key. Never gives medical advice.

Files:

- `idea.md` — quality-gate idea record (VERDICT: BUILD)
- `README.md` — overview, Usage section with copy-paste commands, credit to
  Asdale Dynamics, LLC, "who this is for" section
- `LICENSE` — MIT License, copyright line exactly
  `Copyright (c) 2026 Asdale Dynamics, LLC`
- `package.json` — `"test": "node --test"`, `"type": "module"`
- `manual/` — 5 markdown docs (getting-started, discharge-checklist,
  medications, appointments, warning-signs), 3000+ words total, working local
  links, education-only disclaimers, Asdale Dynamics, LLC credit
- `site/` — 6 HTML pages, style.css, app.js; local-first, printable via
  @media print, tracker drafts stored in browser localStorage only,
  education-only disclaimers, Asdale Dynamics, LLC credit
- `test/site.test.js` — 11 automated offline tests
- `STATUS.md` — this file

## How to run it

```bash
cd hospital-discharge-organizer-guide
npm test           # offline automated tests (node --test)
open site/index.html   # macOS
xdg-open site/index.html  # Linux
# Windows: start site/index.html
```

No install step. Double-click any file in `site/` to open it in a browser.
Print any page with File > Print; the checklist is designed to fit one sheet.

## Verification results

- `npm test` (node --test): 11/11 passing, 0 failing
- LICENSE contains exact copyright line: verified by test
- README contains Usage section with copy-paste commands: verified by test
- Manual has 5 docs totaling 3000+ words: verified by test
- Manual markdown files contain education-only disclaimer + Asdale Dynamics, LLC credit: verified by test
- All HTML internal links resolve to existing files: verified by test
- Education-only disclaimer on every site page: verified by test
- All site pages credit Asdale Dynamics, LLC: verified by test
- Printable checklist has checkbox inputs: verified by test
- Site covers all four required tracking areas (discharge instructions, follow-up appointments, new prescriptions, warning signs): verified by test
- No stubs, TODOs, or placeholder content: verified by test
- Git initialized and committed; not pushed

## Known gaps

- Tracker drafts live in browser localStorage only; clearing browser data
  clears them. No account or sync by design (local-first).
- The HTML site links to the markdown manual for the full reference; the
  markdown files open as plain text in most browsers.
- This is education only, not medical advice; the care team's instructions
  always take priority.
- No CI workflows (`.github/workflows` intentionally omitted per project
  constraints); tests run locally with `npm test`.

Published by Asdale Dynamics, LLC.
