# Hospital Discharge Organizer Guide

An education-only markdown manual and static HTML site that helps families and
caregivers track hospital discharge instructions, follow-up appointments, new
prescriptions, and warning signs after a loved one leaves the hospital. A
printable checklist is included. Everything works offline and requires no
account, no internet, and no personal data.

Created and published by **Asdale Dynamics, LLC** — beginner-friendly AI
education, books, guides, and practical tools.

## Important: education only, not medical advice

This guide is for educational and organizational purposes only. It is not
medical advice, and it is not a substitute for instructions from a doctor,
nurse, pharmacist, or discharge planner. Always follow the specific directions
given by the care team. If you think the patient is having a medical
emergency, call 911 or your local emergency number right away.

## What is inside

- `manual/getting-started.md` — how to use the guide after discharge
- `manual/discharge-checklist.md` — printable checklist to post on the fridge
- `manual/medications.md` — tracking new prescriptions and doses
- `manual/appointments.md` — tracking follow-up visits
- `manual/warning-signs.md` — education-only warning-sign reference
- `site/` — static HTML version of the same manual, openable in any browser

## Usage

Copy and paste these commands to run the project locally:

```bash
# 1. Open the folder
cd hospital-discharge-organizer-guide

# 2. Install nothing — this is a static site, no build step required
ls site/

# 3. Open the site in your default browser
open site/index.html        # macOS
xdg-open site/index.html    # Linux
# or on Windows: start site/index.html

# 4. Read the markdown manual
ls manual/

# 5. Run the automated tests (offline, no network required)
npm test
```

No install step, no API key, no server, and no account is needed. The HTML
files are local-first: double-click any file in `site/` to open it.

## Printable checklist

Open `site/checklist.html` or read `manual/discharge-checklist.md`, then print
from your browser (File > Print). The checklist is designed to fit on a single
page and can be posted on the fridge or handed to a home health nurse.

## Project structure

```
hospital-discharge-organizer-guide/
├── idea.md                 # Idea record (quality gate step 0)
├── README.md               # This file
├── LICENSE                 # MIT License, Asdale Dynamics, LLC
├── package.json            # npm test -> node --test
├── STATUS.md               # Build record and verification results
├── manual/                 # Markdown manual (education only)
│   ├── getting-started.md
│   ├── discharge-checklist.md
│   ├── medications.md
│   ├── appointments.md
│   └── warning-signs.md
├── site/                   # Static HTML site (open locally)
│   ├── index.html
│   ├── checklist.html
│   ├── medications.html
│   ├── appointments.html
│   └── warning-signs.html
│   ├── style.css
│   └── app.js
└── test/
    └── site.test.js        # Offline automated tests (node --test)
```

## Credit

Built and maintained by **Asdale Dynamics, LLC** (Dylan Asdale, registered
nurse turned AI author, Indiana). Part of the LLC's accessible life-admin
helpers line: plain-English, step-by-step tools written like a friend would
explain them — never condescending, education only.
