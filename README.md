# Patient Acquisition & Growth Agent — Launch Readiness Tracker

An internal delivery tool for tracking the launch readiness of the **Patient Acquisition & Growth Agent** AI healthcare implementation for Hospital Client (Pilot Phase).

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Links

- **Walkthrough Video:** https://drive.google.com/file/d/1mY5FLCDOJdGW3LDTtWKfQ6jsfkg0AhfD/view?usp=drive_link
- **Assessment Document (Parts 1, 2, 4, 5):** https://docs.google.com/document/d/1vsz9xmSTxq9By7dnOMcHO84O1ZEYF1kVWKBWfoizOzA/edit?usp=sharing


To build for production:

```bash
npm run build
npm run preview
```

---

## Sections

### Workstream Health

Six delivery workstreams displayed as cards. For each workstream you can:

- Set the **owner** name
- Drag the **completion slider** (0–100%)
- Change the **status** — On Track, At Risk, or Blocked
- Write a short **status note**

Card border color updates live to reflect status. A summary bar at the bottom shows counts per status and the average completion across all workstreams.

---

### Milestone Tracker

An 8-week delivery timeline in table form. Each row represents a weekly milestone. You can:

- Set the **status** — Not Started, In Progress, Complete, or Blocked
- Assign an **owner**
- Add **notes**

Completed milestones are struck through. An overall completion percentage is shown at the top with a progress bar.

---

### Risk & RAID Dashboard

A pre-loaded risk register with six delivery risks. Rows are color-coded by severity:

| Color | Severity |
|-------|----------|
| Red   | High     |
| Amber | Medium   |
| Green | Low      |

For each risk you can update the **likelihood**, **status** (Open / Mitigating / Closed), **owner**, and **mitigation notes**. Click the ▸ arrow on any row to expand a full notes editor. A KPI strip at the top shows open, mitigating, and high-severity counts at a glance.

---

### Status Generator

Fill in a short form to produce a formatted client status update email:

- **Week number** and key fields (progress, upcoming priorities, risks, decisions needed)
- **RAG status** selector — Red, Amber, or Green
- Click **Generate Status Update** to render the formatted email below
- Click **Copy to Clipboard** to grab it ready to paste

---

## Data Persistence

All edits are saved automatically to `localStorage` — your data survives page refreshes. Use the **Reset** button in the header to restore all sections to their default values.

## Tech Stack

- [React 18](https://react.dev)
- [Vite 5](https://vitejs.dev)
- No external UI libraries — plain CSS-in-JS with inline styles



