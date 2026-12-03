# Project memory

## Product intent & audience

- "AI Career Guidance" web app (Vite + React + TypeScript) ported from a Java console program.
- Core flow: register a student (name, department, academic year 1–5, six skill scores 0–100: Java, Python, DSA, Mathematics, Networking, Problem Solving) → career assessment that ranks careers and recommends the best match.
- Four careers with predefined weighted match formulas, mirroring the original Java classes: Software Developer, AI Engineer, Data Scientist, Cybersecurity Analyst. Scores <70 flag improvement areas.
- Audience: students seeking career guidance; likely an academic/course project (inheritance/polymorphism origin).

## Brand personality & voice

- Helpful, encouraging, student-oriented.
- Recommendation framing transparent: mentions that scores derive from predefined skill weights.

## Visual design & UX direction

- Auth gate: app opens on a sign-in screen with "Sign in" / "Create account" tabs; signed-out users see no app content.
- Sign-out control (with user email) sits top-right of the main app.
- Tab-based navigation (Registration / Assessment) replacing a console menu loop.
- Skill inputs as color-coded range sliders instead of typed numeric fields (eliminates validation errors).
- Assessment view: highlighted "best match" card with match percentage, plus per-career cards showing score bars, required skills, and improvement suggestions.
- Saved-profiles panel with re-run assessment on click and delete (trash icon).

## Decisions, constraints & rationale

- Career scoring logic and 70-point improvement threshold intentionally replicate the Java source exactly.
- Student profiles persisted to a backend/database (supabase-style with env config).
- Sliders chosen over text inputs for skill entry (better UX than console-style validation).
- **Accounts added (email/password, no email verification, min 6-char password).** Profiles are now private per user; ownership enforced at the database level (row-level rules), not just in UI. Migration was safe because the old shared table was empty.
- Global instructions live in `.bolt/prompt` (Tailwind, lucide-react, `@/` alias, JSX; no extra UI packages unless needed).

## Open questions & assumptions

- Sign-ups are currently open to anyone — should registration be restricted (invite/allowlist)?
- Are career weights and the four career options final, or should they be configurable/extensible?
- Skill threshold of 70 hardcoded — confirm it shouldn't be adjustable.
- Possibly add export/print of assessment results, or more careers, as future enhancements.