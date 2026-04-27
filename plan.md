# plan.md — Trường Học Khai Tâm · Inner Compass (Website + Admin)

## 1) Objectives
- Ship an MVP web app (public marketing site + admin CMS) for **Trường Học Khai Tâm · Inner Compass** in English, matching the provided wireframe/tone.
- Deliver working core flows: **public forms → MongoDB → admin inbox**, plus **Journal CMS** + **Coach directory management**.
- Seed initial content: **4 sample journal posts** (reflective tone) + **4 sample coach profiles**.

---

## 2) Implementation Steps

### Phase 1 — Core POC (Isolated data-flow)
**Goal:** prove the core workflow works before building UI polish.
1. Backend POC (FastAPI + Motor + MongoDB):
   - Collections: `waitlist_submissions`, `coach_applications`, `contact_messages`, `newsletter_subscribers`.
   - Minimal endpoints (no auth yet): `POST /api/forms/*` + `GET /api/health`.
2. Write a small Python script to:
   - POST one payload to each form endpoint.
   - Confirm documents exist in MongoDB (read-back query).
3. Fix until stable: validation, CORS, error handling, duplicate email behavior for newsletter (upsert).

**POC user stories**
- As a visitor, I can submit the waitlist form and receive a success message.
- As a visitor, I can apply to become a coach and the submission is stored.
- As a visitor, I can send a contact message and it is stored.
- As a visitor, I can subscribe with an email and duplicates don’t create multiple rows.
- As the system, I reject malformed payloads with clear 4xx errors.

---

### Phase 2 — V1 App Development (Public site + Admin MVP)
**Goal:** complete end-to-end app with styling + admin, using the proven data-flow.
1. Frontend foundation (React + Router + Tailwind + shadcn/ui):
   - Global tokens (palette + typography), layout, responsive rules.
   - Shared components: `StickyNav`, `Footer`, `CTAButton`, `AccordionFAQ`, `Card`.
2. Public pages (6):
   - `/` homepage: implement **10 sections exactly** per wireframe (hero 60vh, transparent→white nav, Two paths, quotes, FAQ, final CTA).
   - `/method`, `/membership` (pricing only here), `/coaches` (directory + apply form), `/about`, `/journal` (index + filter) + `/journal/:slug`.
3. Forms (public):
   - Waitlist, Coach apply, Contact, Newsletter subscribe (axios → backend).
   - Success/error states + client-side required fields.
4. Backend V1 expansion:
   - CRUD models + endpoints for `journal_posts` and `coaches`.
   - Seed on first startup: admin user + 4 posts + 4 coaches.
   - Public endpoints: list/read published posts; list active coaches.
5. Admin (JWT auth, admin-only):
   - `/admin/login` (email/password) → JWT.
   - `/admin` dashboard: counts + nav.
   - Inbox pages: view/filter/search/mark reviewed + CSV export.
   - Journal CMS: create/edit/delete, publish toggle, markdown body, slug validation.
   - Coach management: create/edit/delete, status toggle.
6. Content: write 3–4 short sample journal posts in brand tone (no clichés).
7. Testing: run **testing_agent_v3** E2E over core flows + critical navigation.

**Phase 2 user stories**
- As a visitor, I understand the product within 10 seconds from the hero + subheadline.
- As a visitor, I can submit any form and see a clear success state.
- As a visitor, I can browse journal posts and filter by kind (Essay/Podcast/Note).
- As a visitor, I can view coach cards with specialties and a short bio.
- As admin, I can log in and manage posts/coaches and view all form submissions.

---

### Phase 3 — Hardening + UX polish (post-V1)
1. Data quality:
   - Server-side validation (Pydantic), rate limiting light (basic per-IP), anti-spam hidden honeypot.
2. Admin quality-of-life:
   - Better filters, pagination, bulk mark-reviewed, CSV for each inbox.
3. SEO + performance:
   - Meta tags, OpenGraph, sitemap generation, lazy-loading images, basic analytics hook.
4. Run testing_agent_v3 again and fix regressions.

**Phase 3 user stories**
- As a visitor, pages load fast and look correct on mobile.
- As a visitor, I can share a journal post with a good preview card.
- As admin, I can quickly find a submission via search and filters.
- As admin, I can export submissions to CSV for outreach.
- As the system, spam submissions are reduced without blocking real users.

---

### Phase 4 — Deployment + handoff
1. Document env vars and setup (Mongo URI, JWT secret, admin seed).
2. Provide GitHub push + Emergent deploy steps.
3. Smoke test in deployed env.

---

## 3) Next Actions
1. Confirm **scope**: build **Full v1 (Phase 2)** including Journal CMS + coach management + forms inbox (matches your choice).
2. Confirm brand display behavior:
   - Header logo shows **“Trường Học Khai Tâm”** with smaller **“Inner Compass”** wordmark.
3. Approve default admin credentials for dev/testing:
   - `admin@innercompass.edu` / `InnerCompass2026!` (change after deploy).
4. Start Phase 1 POC immediately (forms → MongoDB), then proceed to Phase 2.

---

## 4) Success Criteria
- All 6 public pages render and match wireframe rules (no stock smiling photos; SVG/minimal aesthetic; pricing not on homepage).
- All 4 forms submit successfully and are visible in admin inbox.
- Admin can log in and: view/filter/export submissions, CRUD journal posts (markdown), CRUD coach profiles.
- Seed content exists (4 sample posts + 4 coaches) and is editable.
- Mobile responsive; core interactions have `data-testid`; passes testing_agent_v3 E2E.