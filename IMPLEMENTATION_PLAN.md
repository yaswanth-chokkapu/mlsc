# MSLC Website — Implementation Plan

**Project:** Microsoft Student Learn Community (MSLC) Website — VIIT, Visakhapatnam  
**SRS Reference:** `MSLC_Website_SRS_Antigravity.pdf` (v1.0, 27 November 2026)  
**Target Workspace:** `c:\Users\yaswa\Downloads\mlsc`

---

## 1. Purpose, Audience & Design Direction

### Purpose & Vision
Build a welcoming, blue-first, flat-UI campus developer community website for Microsoft Student Learn Community (VIIT) that introduces the Community within the first screen, promotes the Inaugural Session (with poster and live `Asia/Kolkata` countdown) and upcoming events, showcases student projects, presents approved team organizers, provides learning resources, and guides students to join.

### Target Audience
1. VIIT students interested in learning Microsoft technologies, attending events, and joining the Community
2. Community organizers and student leadership
3. Visitors and collaborators exploring Community projects, team, and contact details
4. Developers maintaining the site via centralized typed data files

### Design System Specification (SRS Section 4 & Appendix A)
- **Visual Direction:** Flat, structured interface with crisp content surfaces, subtle borders, minimal shadows, and modest corner radii. **Avoid:** neon, glowing effects, heavy comic outlines, excessive gradients, glassmorphism, overly futuristic UI, over-animation, and emoji decoration.
- **Color Tokens:**
  | Token | Hex | Usage |
  | --- | --- | --- |
  | `--color-deep-blue` | `#063D73` | Main hero, header navigation, footer, Join banner |
  | `--color-azure-blue` | `#1476BE` | Secondary surfaces, links, active states, Workshops card |
  | `--color-light-blue` | `#DCEBFA` | Soft backgrounds, section eyebrow pills, badges |
  | `--color-warm-white` | `#F4F1ED` | Main page content background and subtle cards |
  | `--color-white` | `#FFFFFF` | Forms, elevated content panels, Team/Event/Project cards |
  | `--color-ms-yellow` | `#FFB900` | Primary CTA buttons (`Join Community`, `Explore Events`, `Join Now`), Hackathons accent |
  | `--color-ms-green` | `#7FBA00` | Study Jams accent, success states |
  | `--color-ms-red` | `#F25022` | Occasional event accent, Tech Talks accent |
  | `--color-ink` | `#18283A` | Primary body text on light surfaces and text on yellow CTAs |
  | `--color-muted` | `#5C6B7A` | Metadata, dates, supporting captions |
- **Typography & Contrast:** `Segoe UI`, `Aptos`, system sans-serif stack (`"Segoe UI", "Aptos", system-ui, -apple-system, sans-serif`). Never use small white text on yellow (`#FFB900`); pair yellow surfaces with Ink (`#18283A`) text. Verify WCAG AA contrast across all accent cards.
- **Layout & Breakpoints:**
  - Max centered container width: `1200px–1400px` (target `1280px`)
  - Spacing scale: `8, 12, 16, 24, 32, 48, 64px`
  - Mobile `<640px` (single column, stacked hero/cards, full-width CTAs, no horizontal overflow at `320px`)
  - Tablet `640–1023px` (2-column grids where appropriate)
  - Desktop `>=1024px` (full header nav, split hero, 3–4 column grids)

---

## 2. Sitemap & Page-by-Page Implementation Plan

All 10 SRS routes will be implemented cleanly:

### 2.1 Home Page (`/`)
| Order | Section | Layout & Content | Interactions & Data |
| --- | --- | --- | --- |
| 1 | **Header** | Deep blue `#063D73` bar; left brand mark + `Microsoft Student Learn Community`; right links (`About`, `Events`, `Projects`, `Team`) + yellow `Join Community →` CTA; mobile hamburger menu | Keyboard accessible, focus ring, mobile drawer toggle & `Escape` to close |
| 2 | **Hero Section** | Deep blue `#063D73` split layout. Left: stacked `Learn. Build. Create.` (confirm casing), short intro (*"A student community for exploring Microsoft technologies and building real-world solutions."*), yellow `Explore Events →` + white `Join the Community` buttons. Right: flat tilted laptop/Microsoft-color artwork with subtle geometric square accents | CTAs navigate to `/events` and `/join` |
| 3 | **Technology Strip** | Clean white/light strip listing `AI / ML • CLOUD • WEB • DATA • DEVELOPMENT • DESIGN` bounded by subtle 4-color grid icons | Static centered strip on desktop/mobile or slow accessible marquee respecting `prefers-reduced-motion` |
| 4 | **What We Do** | Eyebrow `01 — WHAT WE DO`, heading `"More Than a Community. A Learning Community."`, `Explore All →` link to `/about`. 4-column desktop / 2-column tablet / 1-column mobile cards: **Workshops** (`#1476BE`), **Hackathons** (`#FFB900` with dark ink text), **Study Jams** (`#7FBA00`), **Tech Talks** (`#F25022`). Optional Open Source / Community highlight | Consistent vector icons (Lucide, no emojis); cards link to `/events?category=...` or `/about` |
| 5 | **Inauguration Spotlight** | Highlighted panel featuring the supplied **Inauguration Poster** preview on one side (without cropping text) and transcribed details on the other: *Inaugural Session — Interaction with the New Team*, *New Term 2026–27*, *28 November 2026 (Saturday)*, *9:30 AM – 12:30 PM*, *Vikram Sarabhai Hall, VIIT*, session highlights, **CountdownTimer**, and `View Event →` link | Live 1-second `Asia/Kolkata` countdown (`2026-11-28T09:30:00+05:30` to `12:30:00+05:30`); switches to `"The inauguration is happening now."` during session and `"Event completed"` after `12:30 PM IST` |
| 6 | **Upcoming Events Preview** | Eyebrow `02 — UPCOMING EVENTS`, heading `"What's Next?"`, `View Calendar →` link to `/events`. Asymmetric split: featured upcoming event card + compact list of next upcoming events (from `events.ts`, excluding sample fakes) | Graceful empty state if no additional future events are confirmed beyond the inauguration |
| 7 | **Projects Preview** | Eyebrow + heading, `View Projects →` link, 2–3 `ProjectCard` grid | Renders approved projects from `projects.ts`; shows a clear empty/coming-soon state if no verified Community projects are ready yet |
| 8 | **Team Preview** | Eyebrow + heading, `Meet the Team →` link, selected approved `TeamMemberCard` grid | Renders only approved members from `team.ts` (never sample mockup names) |
| 9 | **Join Banner** | Deep blue `#063D73` full-width contained banner: 4-square Microsoft mark, `"Be a part of something bigger."`, short invite, yellow `Join Now →` button | Links to `/join` (or verified registration destination) |
| 10 | **Footer** | Deep blue `#063D73` footer: Community name & summary, quick links (including `Resources` and `Contact`), verified email & social links, VIIT attribution, copyright/academic term | Safe `rel="noopener noreferrer"` on all external links |

### 2.2 About Page (`/about`)
- **Sections:**
  1. `About` hero header (deep blue band with `03 — ABOUT` eyebrow, `"About Us"` / `"Learn. Build. Grow. Together."`, summary)
  2. Community Overview + Mission & Vision two-column cards (white/warm-white panels with subtle borders)
  3. Learning & Building Approach (peer learning, hands-on workshops, building real campus/community solutions)
  4. Technology Domains & Activities grid (AI/ML, Cloud/Azure, Web, Data, App Development, Design + Workshops, Hackathons, Study Jams, Tech Talks, Open Source)
  5. Community Values & `JoinBanner` CTA
- **Content Rule:** Confirm official mission/vision statements with Community leads before final release.

### 2.3 Events Page (`/events`) & Event Details (`/events/:slug`)
- **Events Page (`/events`):**
  - Header banner (`02 — EVENTS`, `"Events"`, `"Workshops, hackathons, and more!"`)
  - `EventFilter` bar: `All`, `Workshops`, `Hackathons`, `Study Jams`, `Talks` (plus `Inauguration` / `Special` or mapped under `All` & `Talks`/tag)
  - Featured Inauguration Event card (with countdown badge while upcoming/live, completed badge afterward)
  - Upcoming Events grid (`EventCard` with poster/image, date/time, venue, category `Badge`, status, link to `/events/:slug`)
  - Past Events archive section (automatically receives completed events such as the Inaugural Session after `2026-11-28T12:30:00+05:30`, plus empty state if empty)
- **Event Details Page (`/events/:slug`):**
  - Breadcrumb back to `/events`
  - Full uncropped event poster display with descriptive `alt` text
  - Title, category badge, status badge, date, time (`Asia/Kolkata`), venue, organization/term
  - Conditional `CountdownTimer` (only rendered when upcoming/live; displays `"Event completed"` when past end time)
  - Full description & structured Agenda / Session Highlights list
  - Verified RSVP / Registration CTA button (disabled or hidden with clear notice if `registrationUrl` is not yet configured)

### 2.4 Projects Page (`/projects`) & Project Details (`/projects/:slug`)
- **Projects Page (`/projects`):**
  - Header (`04 — PROJECTS`, `"Projects"`, `"Ideas built. Solutions shipped."`)
  - Optional category filter bar (e.g., `All`, `Web`, `AI/ML`, `Cloud`, `App`)
  - Responsive 2–3 column `ProjectCard` grid: thumbnail (16:9 / clean `object-cover` with fallback), title, concise summary, technology `DomainTag` chips, `View Project →` link
  - **Empty State (FR-13 & Section 5.4):** Since no confirmed Community projects are supplied yet, render an informative empty state (*"Student projects from the 2026–27 term will be showcased here soon."*) rather than publishing mockup projects (`Campus Companion`, `Study Tracker`) as real Community work.
- **Project Details Page (`/projects/:slug`):**
  - Breadcrumb back to `/projects`
  - Project header, category badge, screenshot/gallery
  - Problem Statement, Solution, Key Features, Technology Stack tags, Contributors (approved names), and verified `GitHub Repository` / `Live Demo` buttons (only shown when verified URLs exist)

### 2.5 Team Page (`/team`)
- **Sections:**
  - Header (`05 — OUR TEAM`, `"Meet the Team"`, `"The builders behind the community."`)
  - **Core Team** section (flexible responsive grid driven by `displayOrder`)
  - **Domain Leads** section (flexible responsive grid so new domains/members can be added via `team.ts` without layout changes)
  - `TeamMemberCard`: clean portrait container (graceful initials/placeholder fallback if photo missing), approved name, role, optional approved branch & academic year, verified social links (`LinkedIn`, `GitHub`, etc.) rendered only when present and verified
- **Content Rule:** Do not publish mockup names (`Manoj`, `Sai Teja`, `Harshitha`) as real members. Render clean empty/coming-soon state or approved roster only.

### 2.6 Join Page (`/join`)
- **Sections:**
  - Page header introducing membership in MSLC VIIT
  - Eligibility & Benefits cards (what members gain: hands-on sessions, peer network, projects, Microsoft Learn resources)
  - 3-step Joining Process (`Apply` → `Attend Onboarding / Orientation` → `Start Building`)
  - **Registration Path (Open Decision aware):**
    - *Option A (External Form):* Primary yellow CTA button opening the verified Microsoft Form / Google Form URL in a new tab (`rel="noopener noreferrer"`).
    - *Option B (In-App Form):* Clean white form card with optional/validated fields from SRS 5.6 (`Name`, `College Email`, `Branch`, `Year`, `Area of Interest`, `GitHub/LinkedIn Profile URL`), client-side validation, loading, success, and error states wired to a verified Community-approved endpoint (no fake backend).
    - Until a verified URL/endpoint is provided, render a clearly labeled configuration notice / disabled placeholder state so no unverified link is shipped.
  - `FAQAccordion`: expandable keyboard-accessible Q&A on eligibility, fees (free), prerequisites, and activities.

### 2.7 Resources Page (`/resources`) & Contact Page (`/contact`)
- **Resources Page (`/resources`):**
  - Header + category filter or grouped sections: **Web**, **Azure / Cloud**, **AI / ML**, **Git / GitHub**, **App Development**
  - Resource cards showing title, level badge (`Beginner`, `Intermediate`, `Advanced`), short summary, and verified external URL button (`target="_blank" rel="noopener noreferrer"`), with empty-state support per category.
- **Contact Page (`/contact`):**
  - Official Community email (verified), verified social media handles, campus location (`Vignan's Institute of Information Technology (Autonomous), Duvvada, Visakhapatnam`), and approved collaboration/sponsorship/speaker inquiry instructions.

---

## 3. Component Architecture

Proposed folder structure aligned with SRS Section 9.4:

```text
src/
├── assets/
│   ├── images/          # Community/VIIT logos (when supplied), hero laptop SVG/WebP
│   └── posters/         # Inauguration poster image (high-res WebP/PNG)
├── components/
│   ├── layout/
│   │   ├── SiteHeader.tsx
│   │   ├── MobileMenu.tsx
│   │   ├── SiteFooter.tsx
│   │   ├── PageContainer.tsx
│   │   └── PageLayout.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Badge.tsx         # Covers DomainTag / Badge & eyebrow pills
│   │   ├── Card.tsx
│   │   ├── SectionHeading.tsx
│   │   ├── EmptyState.tsx
│   │   ├── FAQAccordion.tsx
│   │   └── JoinBanner.tsx
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── TechnologyStrip.tsx
│   │   ├── ActivityCard.tsx
│   │   └── InaugurationSpotlight.tsx
│   ├── events/
│   │   ├── EventCard.tsx
│   │   ├── EventFilter.tsx
│   │   └── CountdownTimer.tsx
│   ├── projects/
│   │   └── ProjectCard.tsx
│   └── team/
│       └── TeamMemberCard.tsx
├── data/
│   ├── siteConfig.ts    # Community info, nav, verified links, registration destination
│   ├── events.ts        # Inaugural Session + confirmed future events
│   ├── projects.ts      # Approved student projects
│   ├── team.ts          # Approved Core Team & Domain Leads
│   ├── resources.ts     # Categorized learning resources
│   └── faq.ts           # Join & Community FAQs
├── pages/
│   ├── Home.tsx
│   ├── About.tsx
│   ├── Events.tsx
│   ├── EventDetail.tsx
│   ├── Projects.tsx
│   ├── ProjectDetail.tsx
│   ├── Team.tsx
│   ├── Join.tsx
│   ├── Resources.tsx
│   ├── Contact.tsx
│   └── NotFound.tsx
├── styles/
│   └── theme.css        # CSS variables, typography, reduced-motion, focus rules
├── types/
│   └── content.ts       # TypeScript interfaces for Event, Project, TeamMember, Resource
└── utils/
    └── countdown.ts     # Pure Asia/Kolkata timezone countdown state & math helpers
```

---

## 4. Technical Implementation Strategy

1. **Stack & Dependencies (Minimal, SRS Section 9.3 Aligned):**
   - **Core:** `react`, `react-dom`, `typescript`, `vite`, `@vitejs/plugin-react`
   - **Routing:** `react-router-dom` (BrowserRouter with clean URLs; `vercel.json` or SPA rewrite rule if deployed on Vercel)
   - **Styling:** `tailwindcss` (v3 or v4) configured to consume CSS custom properties in `src/styles/theme.css` so all 10 SRS hex tokens and spacing rules stay centralized.
   - **Icons:** `lucide-react` as the single consistent flat vector icon library (replaces all emojis).
   - **Testing (QA):** `vitest` + `@testing-library/react` (lightweight unit/component verification, especially for timezone-independent `CountdownTimer` transitions).
   - *Avoid:* UI component bloat (MUI/Chakra), heavy animation libraries (GSAP/Three.js), or emoji icons.

2. **Timezone-Aware Countdown Strategy (`src/utils/countdown.ts`):**
   - Parse explicit ISO-8601 timestamps with offset (`startDateTime: "2026-11-28T09:30:00+05:30"`, `endDateTime: "2026-11-28T12:30:00+05:30"`).
   - Compare `Date.now()` against `Date.parse(startDateTime)` and `Date.parse(endDateTime)`. Because ISO strings with `+05:30` resolve to exact UTC epoch milliseconds, calculation is **100% independent of visitor timezone**.
   - States returned:
     - `now < startMs`: `{ status: "upcoming", days, hours, minutes, seconds }` (clamped `>= 0`, ticks every 1000ms)
     - `startMs <= now <= endMs`: `{ status: "live", message: "The inauguration is happening now." }`
     - `now > endMs`: `{ status: "completed", message: "Event completed" }` (timer blocks hidden/removed)
   - Component reads `startDateTime`, `endDateTime`, and optional custom status messages from event props—zero hardcoded dates inside the component.

3. **Data Organization & Content Safety:**
   - All entities typed in `src/types/content.ts`.
   - Placeholder/sample items must never silently render as real Community data; use empty arrays (`[]`) or an explicit `DEV_PLACEHOLDER` build guard if previewing layouts locally during development, and remove/replace before release.

4. **Asset & Poster Handling:**
   - Export/store the inauguration poster at `src/assets/posters/inaugural-session-2026.webp` (with PNG/JPG fallback if needed) and render inside an uncropped container (`object-contain`, explicit aspect ratio, readable zoom/view on `/events/:slug`).
   - Do not fabricate official Microsoft/VIIT logos; keep clean SVG placeholder slots or text brand lockup until approved logo files are provided.

5. **Accessibility & Performance:**
   - Skip-to-content link, `<header>`, `<main>`, `<footer>`, single `<h1>` per page, logical `<h2>`/`<h3>` hierarchy.
   - `focus-visible` outlines visible on both dark (`#063D73`) and light (`#FFFFFF`/`#F4F1ED`) surfaces.
   - `@media (prefers-reduced-motion: reduce)` disables marquee movement and transitions.
   - Lazy-load secondary page routes via `React.lazy` + `Suspense` if bundle grows; set `loading="lazy"` on below-the-fold images and eager load hero/poster.

---

## 5. Phased Development Roadmap

### Phase 1: Project Initialization & Requirements Setup
- **Objective:** Scaffold clean React + TypeScript + Vite + Tailwind CSS project without touching `MSLC_Website_SRS_Antigravity.pdf`.
- **Files Created:** `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/types/content.ts`, empty/initial `src/data/*.ts`, `vercel.json` (SPA fallback).
- **Dependencies:** Confirmed answers on existing repo vs. greenfield init.
- **Expected Result:** Dev server and production build run cleanly (`npm run build`).
- **Testing & Completion:** Typecheck (`tsc --noEmit`) and `vite build` succeed with zero errors.

### Phase 2: Design System & Global Styling
- **Objective:** Implement SRS color tokens, typography, spacing scale, reduced-motion rules, and core UI primitives.
- **Components:** `Button`, `Badge` (`DomainTag`), `Card`, `SectionHeading`, `EmptyState`, `PageContainer`.
- **Files:** `src/styles/theme.css`, `tailwind.config.*`, `src/components/ui/*`, `src/components/layout/PageContainer.tsx`.
- **Expected Result:** Consistent flat blue-first primitives passing contrast checks (especially `#18283A` on `#FFB900`).
- **Testing & Completion:** Visual & contrast verification of all button/badge variants at desktop and `320px`.

### Phase 3: Shared Navigation & Layout Shell
- **Objective:** Build persistent header, accessible mobile menu, footer, and route shell for all 10 routes.
- **Components:** `SiteHeader`, `MobileMenu`, `SiteFooter`, `PageLayout`, `NotFound`.
- **Files:** `src/components/layout/*`, `src/App.tsx`, `src/data/siteConfig.ts`.
- **Dependencies:** Phase 2 + confirmation on nav links (`Join` + `Join Community` & `Resources`/`Contact` placement) and official logo/brand name.
- **Testing & Completion:** Keyboard Tab/Enter/Escape navigation works; zero horizontal overflow at `320px`, `768px`, `1440px`.

### Phase 4: Home Page & Inauguration Spotlight / Countdown
- **Objective:** Build all 10 Home sections matching the Appendix A mockup and SRS Section 5.1, plus the timezone-aware `CountdownTimer` and `InaugurationSpotlight`.
- **Components:** `HeroSection`, `TechnologyStrip`, `ActivityCard`, `CountdownTimer`, `InaugurationSpotlight`, `EventCard`, `ProjectCard`, `TeamMemberCard`, `JoinBanner`.
- **Files:** `src/pages/Home.tsx`, `src/utils/countdown.ts`, `src/data/events.ts`, `src/assets/posters/*`, `src/assets/images/*`.
- **Dependencies:** Phase 3 + supplied poster asset + hero illustration.
- **Testing & Completion:** Unit tests for `countdown.ts` covering before-start, exact-start (`09:30 IST`), during-event (`live`), after-end (`12:30 IST` -> `"Event completed"`), and non-IST simulated browser timezones.

### Phase 5: About Page
- **Objective:** Build `/about` covering Community overview, mission, vision, learning/building approach, tech domains, activities, values, and `JoinBanner`.
- **Files:** `src/pages/About.tsx`.
- **Dependencies:** Phase 3 + confirmed mission/vision copy.
- **Testing & Completion:** Route loads, responsive grid stacks cleanly, Join CTA navigates properly.

### Phase 6: Events & Event Details Pages
- **Objective:** Build `/events` (category filters, featured inauguration, upcoming list, past archive) and `/events/:slug` (full uncropped poster, agenda, venue/time, conditional countdown, verified RSVP).
- **Components:** `EventFilter`, `EventCard`, `CountdownTimer`.
- **Files:** `src/pages/Events.tsx`, `src/pages/EventDetail.tsx`.
- **Dependencies:** Phase 4.
- **Testing & Completion:** Category filtering updates list accurately; `/events/inaugural-session-2026` displays full uncropped poster; empty states work for empty categories/upcoming lists; invalid slug handles cleanly.

### Phase 7: Projects & Project Details Pages
- **Objective:** Build `/projects` (category filters, gallery, empty state) and `/projects/:slug` (problem, solution, features, tech stack, contributors, verified GitHub/demo links).
- **Components:** `ProjectCard`.
- **Files:** `src/pages/Projects.tsx`, `src/pages/ProjectDetail.tsx`, `src/data/projects.ts`.
- **Dependencies:** Phase 3 + approved project entries (or empty state).
- **Testing & Completion:** Empty state renders cleanly when `projects` array is empty; detail route safely hides missing optional demo/repo links.

### Phase 8: Team Page
- **Objective:** Build `/team` grouped into Core Team and Domain Leads with flexible, data-driven `TeamMemberCard` grids.
- **Components:** `TeamMemberCard`.
- **Files:** `src/pages/Team.tsx`, `src/data/team.ts`.
- **Dependencies:** Phase 3 + approved member roster/photos.
- **Testing & Completion:** Adding/removing members in `team.ts` requires zero component edits; unverified social links are omitted; missing photos do not crash cards.

### Phase 9: Join, Resources & Contact Pages
- **Objective:** Build `/join` (eligibility, benefits, steps, `FAQAccordion`, verified form/link with validation & feedback), `/resources` (5 categorized tracks with verified external links), and `/contact` (verified email, social links, collaboration info).
- **Components:** `FAQAccordion`.
- **Files:** `src/pages/Join.tsx`, `src/pages/Resources.tsx`, `src/pages/Contact.tsx`, `src/data/resources.ts`, `src/data/faq.ts`.
- **Dependencies:** Phase 3 + verified registration destination/endpoint, verified contact email/social handles, and verified learning links.
- **Testing & Completion:** Form validation displays clear error/success states; external links include `target="_blank" rel="noopener noreferrer"`; FAQ accordion supports keyboard interaction.

### Phase 10: Responsive, Accessibility, Performance & Final QA
- **Objective:** Full cross-viewport, accessibility, SEO, asset optimization, and SRS acceptance testing.
- **Tasks:**
  - Verify `320px`, `768px`, `1440px` layouts on all 10 routes (zero horizontal scroll).
  - Verify keyboard navigation, visible focus states, alt texts, contrast ratios, and `prefers-reduced-motion`.
  - Add per-page `<title>` and meta descriptions + Open Graph metadata.
  - Optimize images to WebP/AVIF while keeping poster text legible.
  - Verify zero sample/mockup data remains presented as real Community content.
  - Cross-browser test on Chrome, Edge, Firefox, and Safari.
- **Completion Criteria:** 100% of SRS Section 11 QA & Release Acceptance checks pass.
