# Hospital Discharge Organizer Guide

An education-only markdown manual and static HTML site that helps families and
caregivers track hospital discharge instructions, follow-up appointments, new
prescriptions, and warning signs after a loved one leaves the hospital. A
printable checklist is included. Everything works offline and requires no
account, no internet, and no personal data.

Created and published by **Asdale Dynamics, LLC** — beginner-friendly AI
education, books, guides, and practical tools.

---

## Important: education only, not medical advice

This guide is for educational and organizational purposes only. It is not
medical advice, and it is not a substitute for instructions from a doctor,
nurse, pharmacist, or discharge planner. Always follow the specific directions
given by the care team. If you think the patient is having a medical
emergency, call 911 or your local emergency number right away.

---

## Who this is for

Families and caregivers of adults being discharged from the hospital today —
especially non-medical caregivers managing medications and appointments for an
older relative, a spouse, or a friend coming home after surgery or a hospital
stay. No medical background is needed. No app download, account, or internet
connection is required.

If you are leaving the hospital with a stack of papers and no single place to
keep them, this guide is for you.

---

## What you'll find

- **Getting started** — how to use the guide after discharge
- **Discharge checklist (printable)** — one-page checklist to post on the fridge
- **Medications and prescriptions** — tracker for new prescriptions and doses
- **Follow-up appointments** — tracker for surgeon visits, labs, therapy, and more
- **Warning signs** — education-only reference for symptoms to watch for

Everything is available as markdown in `manual/` and as static HTML in `site/`.

---

## Usage

Copy and paste these commands to run the project locally:

```bash
# 1. Open the project folder
cd hospital-discharge-organizer-guide

# 2. Look at the static site (no install, no build step required)
ls site/

# 3. Open the site in your default web browser
open site/index.html        # macOS
xdg-open site/index.html    # Linux
# Windows: start site/index.html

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
page and can be posted on the refrigerator or handed to a home health nurse.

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
│   ├── getting-started.html
│   ├── style.css
│   └── app.js
└── test/
    └── site.test.js        # Offline automated tests (node --test)
```

## Credit

Built and maintained by **Asdale Dynamics, LLC** (Dylan Asdale, registered
nurse turned AI author, Indiana). Dylan's book *The Massive AI Manual* and hub
site dylanasdale.github.io explain AI "like a friend would": plain English,
step by step, never condescending. This guide is part of the LLC's accessible
life-admin helpers line: plain-English, step-by-step tools written like a
friend would explain them — never condescending, education only.
