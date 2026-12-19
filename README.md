# Handshake Prototype — "Before You Apply" Eligibility & Hiring Guardrail

**Live Prototype:** `PASTE_YOUR_VERCEL_URL_HERE`

## What it does and how to run it

This prototype reimagines the Handshake **Jobs** view by adding a **"Before You Apply" Eligibility & Hiring Check** card at the top of each job detail page, backed by a **Hide Dealbreakers** filter toggle and a **Customize** profile switcher.

Students often click through dozens of internship postings only to discover disqualifying constraints buried halfway down the description—such as a narrow graduation window, work-authorization restrictions, or a start date that collides with quarter-system final exams. On the other side of the marketplace, employers and recruiters spend unnecessary time filtering out ineligible applications caused by missed requirements.

**Key interactions included:**
- **Live deterministic checks:** Evaluates graduation window, work authorization, academic calendar overlap, and core skill overlap against a mock student profile (Maya Chen, Class of 2028, Quarter System). Clicking **Customize** lets you change any profile attribute and watch every job badge and filter count recalculate immediately.
- **Clue highlighting:** Clicking **Highlight clues in description** jumps to and highlights the exact sentences in the job posting that triggered each pass, warning, or dealbreaker.
- **Transparent hiring loop:** Displays structured interview stages and expected time commitment up front (e.g., *Project Deep-Dive*, *Coding Screen*, *Conversational*).
- **Smart Apply guardrails:** Intercepts hard dealbreakers with a confirmation modal before submission and flags soft schedule conflicts (like a finals-week overlap) with an option to attach an availability note.

### Run locally

    npm install
    npm run dev

Open http://localhost:3000 in your browser.

## How I worked with AI

The product problem, feature scope, and marketplace framing came from my own experience applying to internships on quarter-system timelines—specifically running into buried graduation-year cutoffs and finals-week start-date collisions.

I used AI to accelerate scaffolding the Next.js + Tailwind CSS layout, generating the fabricated student/employer dataset, and drafting initial React component structure. From there, I iterated on the product and code directly: debugging Next.js App Router client/server boundaries (`'use client'` and `layout.tsx` metadata), refining the interview-stage labels to stay neutral and realistic for employer partners, and verifying that every state transition (profile toggles, dealbreaker filtering, clue highlighting, and Apply modals) behaved deterministically.

## One choice in my code

I intentionally made the eligibility engine **deterministic and derived in real time** (via `useMemo` over structured posting fields and the active student profile) rather than calling an LLM at runtime or hardcoding static status badges per job.

Two reasons drove that choice:
1. **Predictability and instant feedback:** Toggling Maya's graduation year, work authorization, or academic calendar immediately re-evaluates all six roles and updates the **Hide Dealbreakers** filter count with zero latency or flaky output.
2. **Traceability:** Every status card stores the exact clue snippet from the job description so students can click **Highlight clues in description** and verify *why* a warning or dealbreaker fired instead of blindly trusting a black-box score.

## Assumptions I made

- **100% fabricated data:** Every student profile, company name, job description, compensation figure, and hiring loop in this prototype is completely made up; no real student, employer, or recruiter information is used.
- **Structured posting metadata:** In production on Handshake, eligibility fields (graduation window, work authorization, start date, and interview stages) would be captured via structured employer posting inputs—or extracted from job prose at publish time and confirmed by the employer before going live.
- **University calendar awareness:** Academic calendar checks (such as quarter-system finals dates) assume Handshake can leverage school-level term metadata already associated with a student's verified `.edu` institution.
- **Simulated Quick Apply:** Clicking Apply simulates submitting Maya Chen's default saved profile resume; mock application state is client-side only and resets on page reload.
