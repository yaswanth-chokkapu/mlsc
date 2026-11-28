# MSLC Website — SRS Requirements Mapping & Risk Analysis

**Source of Truth:** `MSLC_Website_SRS_Antigravity.pdf` (SRS v1.0, 27 November 2026)  
**Audit Baseline:** Empty workspace (`c:\Users\yaswa\Downloads\mlsc`) containing only the SRS PDF.

**Allowed Status Values:** `Complete` | `Partially implemented` | `Missing` | `Needs clarification`

---

## 1. Requirements Mapping Table

| SRS Requirement | Existing Implementation | Status | Planned Action | Priority |
| --- | --- | --- | --- | --- |
| **Core Architecture & Navigation** | | | | |
| **FR-01:** Global navigation links to all main pages (`/`, `/about`, `/events`, `/projects`, `/team`, `/join`, plus `/resources`, `/contact`) | No router, header, or pages exist | Missing | Set up React Router (client-side routes for all 10 SRS routes) and global `SiteHeader` / `SiteFooter` links | High |
| **FR-02:** Consistent logo/name, colors, header, and footer across pages | None | Missing | Create shared `Layout` wrapper with `SiteHeader`, `MobileMenu`, and `SiteFooter` using centralized tokens | High |
| **3.1 Navigation:** Desktop header (logo/name, About, Events, Projects, Team, prominent Join Community CTA); accessible mobile menu; Resources/Contact placement | None | Needs clarification | Implement responsive `SiteHeader` + `MobileMenu`; clarify whether `Join` text link appears alongside `Join Community` button (per mockup) and whether `Resources`/`Contact` sit in footer only or header secondary nav | High |
| **3.2 Footer:** Community name/short description, quick links, verified email/social handles, VIIT/org attribution, academic year/copyright | None | Needs clarification | Build `SiteFooter`; populate with verified email, social URLs, and approved attribution once confirmed | High |
| **Design System & UI Rules (Section 4)** | | | | |
| **4.1–4.3 Design Tokens & Theme:** Flat blue-first UI (`#063D73`, `#1476BE`, `#DCEBFA`, `#F4F1ED`, `#FFFFFF`, `#FFB900`, `#7FBA00`, `#F25022`, `#18283A`, `#5C6B7A`), Segoe UI/Aptos typography, subtle borders/shadows, no neon/glow/emoji | None | Missing | Define CSS custom properties in `src/styles/theme.css` and map into Tailwind theme configuration; enforce WCAG contrast (dark `#18283A` text on `#FFB900`) | High |
| **4.4–4.5 Layout & Breakpoints:** Centered `1200–1400px` container, spacing scale `8–64px`, responsive rules (`<640px`, `640–1023px`, `>=1024px`), no overflow at `320px` | None | Missing | Build `PageContainer` and responsive grid utilities; verify at `320px`, `768px`, and `1440px` | High |
| **4.6 Shared UI Components (12):** `SiteHeader/MobileMenu`, `HeroSection`, `SectionHeading`, `ActivityCard`, `EventCard`, `CountdownTimer`, `ProjectCard`, `TeamMemberCard`, `DomainTag/Badge`, `JoinBanner`, `FAQAccordion`, `SiteFooter` | None | Missing | Implement modular TypeScript components under `src/components/` without duplication | High |
| **Home Page (Section 5.1 & FR-03)** | | | | |
| **FR-03 / 5.1 Home Hero & Intro:** `Learn. Build. Create.` headline, short Community intro, `Explore Events` & `Join the Community` CTAs, laptop/tech visual | None | Needs clarification | Build `HeroSection`; confirm headline casing (`Learn. Build. Create.` vs `LEARN. BUILD. CREATE.`) and supply/create clean flat laptop SVG/illustration matching mockup | High |
| **5.1 Technology Strip:** AI/ML, Cloud, Web, Data, Development, Design; static or slow accessible marquee | None | Missing | Build `TechnologyStrip` component with `prefers-reduced-motion` support (static fallback when reduced motion is enabled) | Medium |
| **5.1 What We Do Section:** Cards for Workshops, Hackathons, Study Jams, Tech Talks (optional Open Source & Community) | None | Missing | Build `ActivityCard` grid using Microsoft accent colors with accessible text contrast and clean vector icons (no emojis) | High |
| **FR-04 / 5.1 / 8.1–8.3 Inauguration Spotlight & Poster:** Poster preview beside event details (`Inaugural Session — Interaction with the New Team`, `28 Nov 2026`, `9:30 AM – 12:30 PM`, `Vikram Sarabhai Hall, VIIT`, highlights) and View Event link | Poster & details exist only inside SRS PDF | Missing | Extract/receive high-res poster image in `src/assets/posters/`; build `InaugurationSpotlight` reading from structured `events` data | High |
| **FR-05 / FR-06 / 8.2 Countdown Timer:** Target `2026-11-28 09:30:00` (`Asia/Kolkata`), 4 blocks (D/H/M/S), 1s interval, timezone-independent calculation, live message (`"The inauguration is happening now."`), post-12:30 PM (`"Event completed"` & timer removed), data-driven | None | Needs clarification | Build reusable `CountdownTimer` using explicit UTC/IST epoch (`2026-11-28T09:30:00+05:30` to `12:30:00+05:30`); clarify post-inauguration homepage display if launched after 28 Nov 2026 | High |
| **5.1 Upcoming Events Preview:** Featured event + compact next-event cards + View All link | None | Needs clarification | Render upcoming events from `src/data/events.ts`; confirm whether additional confirmed future events exist beyond the Inauguration | High |
| **5.1 Projects Preview:** 2–3 approved project cards + View Projects link | None | Needs clarification | Render approved projects or clean empty state from `src/data/projects.ts` (do not publish sample mockup projects as real work) | Medium |
| **5.1 Team Preview:** Selected approved members + Meet the Team link | None | Needs clarification | Render approved team preview or clean placeholder/empty state from `src/data/team.ts` (do not publish mockup names as real members) | Medium |
| **5.1 Join Banner:** Deep blue section with yellow `Join Now` CTA | None | Missing | Build reusable `JoinBanner` component linking to `/join` or verified registration URL | High |
| **Secondary Pages (Sections 5.2–5.7 & FR-07–FR-13)** | | | | |
| **5.2 About Page (`/about`):** Hero/overview, mission, vision, learning/building approach, tech domains & activities, community values, Join CTA | None | Needs clarification | Implement `About` page; confirm official Community mission, vision, and VIIT-specific copy before launch | Medium |
| **FR-07 / FR-08 / 5.3 Events & Event Details (`/events`, `/events/:slug`):** Category filters (`All`, `Workshops`, `Hackathons`, `Study Jams`, `Talks`), featured & upcoming cards, past events archive, detail view (uncropped poster, agenda, RSVP link, conditional countdown) | None | Needs clarification | Build `Events` and `EventDetail` pages with `EventFilter`, `EventCard`, uncropped poster viewer, and verified RSVP links | High |
| **FR-09 / FR-10 / FR-13 / 5.4 Projects & Project Details (`/projects`, `/projects/:slug`):** Gallery with category filters, cards, detail page (problem, solution, features, stack, contributors, verified repo/demo links), empty state | None | Needs clarification | Build `Projects` and `ProjectDetail` pages; show empty state if no approved projects are supplied yet | Medium |
| **FR-09 / 5.5 Team Page (`/team`):** Grouped by Core Team & Domain Leads, approved photo/name/role/branch/year, verified social links only | None | Needs clarification | Build `Team` page with flexible grouping from `src/data/team.ts`; await approved member roster and photos | Medium |
| **FR-11 / 5.6 Join Page (`/join`):** Eligibility, benefits, joining steps, FAQ accordion, verified registration link or functional form (optional fields: name, college email, branch, year, interests, profile URL), validation & success/error states | None | Needs clarification | Build `Join` page with `FAQAccordion`; confirm whether to embed/link an external Microsoft/Google Form or connect to a Community-approved form endpoint | High |
| **FR-12 / 5.7 Resources Page (`/resources`):** Categorized learning library (`Web`, `Azure/Cloud`, `AI/ML`, `Git/GitHub`, `App Development`) with title, level, summary, verified external URL | None | Needs clarification | Build `Resources` page driven by `src/data/resources.ts`; await/curate verified official Microsoft Learn & Community links | Medium |
| **5.7 Contact Page (`/contact`):** Official email, verified social handles, approved collaboration details | None | Needs clarification | Build `Contact` page; await verified official email, social handles, and collaboration contact info | Medium |
| **Data, Quality, Accessibility & Non-Functional Requirements** | | | | |
| **FR-13 / NFR-04 Reliability:** Empty states when arrays are empty; missing optional fields/images never crash UI | None | Missing | Add defensive rendering, fallback avatar/image handling, and empty-state UI components across Events, Projects, Team, Resources | High |
| **FR-14 / FR-15 / NFR-02 Accessibility:** Meaningful `alt` text (empty `alt=""` for decorative), semantic HTML, keyboard focus rings, contrast, `prefers-reduced-motion` | None | Missing | Enforce semantic landmarks, accessible mobile drawer focus/Escape handling, `focus-visible` outlines, contrast checks, reduced-motion CSS | High |
| **FR-16 / NFR-05 Maintainability:** Content updates in typed data files without rewriting UI components | None | Missing | Centralize all content in `src/data/*.ts` with strict TypeScript interfaces (`Event`, `Project`, `TeamMember`, `Resource`, `FAQItem`) | High |
| **NFR-01 Performance & Image Optimization:** Fast load, WebP/AVIF optimized images, avoid heavy libraries | None | Missing | Use Vite code-splitting/lazy routes where helpful, optimize image assets, avoid unnecessary animation/UI libraries | Medium |
| **NFR-06 SEO:** Page titles, meta descriptions, logical heading hierarchy, clean URLs, social metadata | None | Missing | Configure per-route document `<title>` and meta descriptions + Open Graph tags | Medium |
| **NFR-07 Security:** No client-side secrets, `rel="noopener noreferrer"` on external links, input validation | None | Missing | Enforce safe external link helper/attributes and strict form validation; keep any form endpoint secrets server-side | High |
| **NFR-03 / NFR-08 Compatibility & Testing:** Chrome, Edge, Firefox, Safari; `320px`, `768px`, `1440px`; countdown state tests | None | Missing | Execute cross-browser and responsive QA checklist plus unit/component verification for `CountdownTimer` | High |
| **Section 12 Open Decisions & Hosting:** Official logo, registration URL, contact/social links, team profiles, future events, CMS decision, hosting/domain | None | Needs clarification | Track decisions in Section 3 below; confirm whether an existing repo or Vercel project already exists | High |

---

## 2. Risk & Gap Analysis

### Missing Assets
- **Inauguration Poster Asset:** Currently only visible inside page 13 of `MSLC_Website_SRS_Antigravity.pdf`; needs clean extraction or original PNG/WebP file so poster text remains sharp and readable.
- **Official Community & Campus Logos:** Microsoft Student Learn Community / MLSA logo and VIIT logo assets are missing.
- **Hero Visual Asset:** Laptop/Microsoft-colors hero graphic must be created as clean flat SVG/WebP artwork matching the reference mockup.
- **Team Photos & Project Screenshots:** None provided yet.

### Missing Content
- **Verified Team Roster:** Names, roles, branch/year, photos, and social URLs (mockup names *Manoj*, *Sai Teja*, *Harshitha* must **not** be published).
- **Verified Student Projects:** Real Community projects, problem/solution write-ups, contributors, GitHub repos, and live demos (mockup projects *Campus Companion*, *Study Tracker* must **not** be published).
- **Confirmed Future Events:** Beyond the 28 Nov 2026 Inauguration, no confirmed workshops, study jams, or hackathons have been supplied.
- **Official Contact & Social Handles:** Official Community email, LinkedIn, GitHub, Instagram, and collaboration guidelines.
- **Curated Resources & FAQs:** Verified external resource links and approved membership eligibility/FAQ copy.

### Unavailable Backend Functionality & External Dependencies
- **Join Registration & Event RSVP Endpoints:** No backend API or Microsoft/Google Form URL is available yet. Without a verified destination, registration/RSVP actions cannot go live (SRS 11.4 requires all public links to be verified).
- **Hosting / Domain:** SRS references *"Existing Vercel or Community-approved hosting"*, but no deployment config or repository link exists in this workspace.

### Design Inconsistencies & Conflicts to Watch
1. **Color Contrast on Yellow/Green/Red Cards:** Appendix A shows small white/dark labels on `#FFB900`, `#7FBA00`, and `#F25022` cards. SRS 4.3 requires strong contrast and forbids small white text on yellow. Use `#18283A` (Ink) on `#FFB900` and verify AA contrast (`>= 4.5:1` for normal text) on `#7FBA00` and `#F25022`.
2. **Header Link Count:** SRS 3.1/5.1 lists `About, Events, Projects, Team` + `Join Community` button; Appendix A also shows a `Join` link before `Join Community →`. Confirm which variant is desired to avoid redundant navigation items.
3. **Community Naming:** Reconcile `Microsoft Student Learn Community` (SRS & website mockup) vs. `Microsoft Learn Student Community (VIIT)` (Inauguration Poster).
4. **Hero Headline Casing:** Reconcile `LEARN. BUILD. CREATE.` (SRS 4.3) vs. `Learn. Build. Create.` (SRS 5.1 & Appendix A).

### Technical Risks
- **Countdown Post-Launch Expiration:** Because the inauguration is `28 November 2026, 9:30 AM – 12:30 PM IST`, deploying after `12:30 PM IST` on 28 Nov 2026 will immediately show `"Event completed"` and hide the countdown. The UI must handle this gracefully without leaving the Home spotlight looking broken or empty.
- **Visitor Timezone Bugs:** Using `new Date("2026-11-28T09:30:00")` without an explicit `+05:30` offset would evaluate in the visitor's browser timezone instead of `Asia/Kolkata`. Must parse explicit ISO-8601 offsets (`+05:30`) or `Intl.DateTimeFormat` with `timeZone: "Asia/Kolkata"`.
- **Placeholder Leakage into Production:** Risk of accidental deployment of sample projects or mockup names; mitigate with clear `isPlaceholder` / `published` flags or empty states before public release.

---

## 3. Open Questions Requiring Resolution Before / During Build

1. **Existing Repository Check:** Does an existing codebase or Vercel project already exist outside `c:\Users\yaswa\Downloads\mlsc`, or should we initialize a fresh React + TypeScript + Vite + Tailwind CSS project here?
2. **Official Branding & Logo:** Which official name (`Microsoft Student Learn Community` vs. `Microsoft Learn Student Community`) and logo asset(s) should appear in the header, footer, and metadata?
3. **Join & RSVP Mechanism:** Will `/join` and event RSVPs link to an external Microsoft/Google Form (please provide verified URLs), or should we build an interactive form connected to a specific serverless/form endpoint?
4. **Post-Inauguration Home Spotlight:** Since the inauguration is 28 November 2026, once it completes (`> 12:30 PM IST`), should the Home spotlight continue displaying `"Event completed"` with the inauguration recap/poster, or automatically promote the next confirmed upcoming event?
5. **Approved Content Supply:** Can you provide (or should we temporarily use clearly marked empty/development-only states for):
   - Approved Core Team & Domain Leads roster + photos
   - Real Community projects (or empty state until projects ship)
   - Official Community email, social handles, and collaboration details
   - Confirmed upcoming events after the inauguration
   - Extracted/original high-resolution Inauguration Poster image
6. **Navigation Details:** Should `Resources` and `Contact` appear only in the footer (plus cross-links) or also in the desktop header, and should `Join` appear as both a text link and a yellow `Join Community` button?
