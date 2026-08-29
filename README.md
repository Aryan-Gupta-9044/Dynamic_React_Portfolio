# Aryan Gupta — Portfolio

A production-ready, data-driven portfolio built with **React + Vite**. Dark/light theme,
interactive canvas hero with a rotating-role headline and role selector, role-filtered
projects, an orbiting-highlight tech stack, a PDF+image certificate gallery with full
zoom/pan/keyboard navigation, and a content/UI-separated architecture so you never touch a
component to update your own information.

## What's real, and where it came from

Everything in this build is backed by a real source — nothing was invented:

- **Resume** (`public/resume/Aryan_Gupta_Resume.pdf`): read directly for CGPA, both email
  addresses, education history, the IEEE CONIT 2026 research publication, all 5 virtual
  internships, NPTEL scores, skills, and — notably — the **GitHub repo URLs embedded as
  hyperlinks inside the PDF itself** for 3 of the 5 projects.
- **The two additional repos** you named (Ledger-AI_Budget_Advisor,
  Customer-Voice-Intelligence-Agent) were cloned and their descriptions summarized from their
  actual READMEs.
- **All 18 certificates** in `public/certificates/` were opened and read (PDF text extraction,
  or a rendered page-1 image for scanned certs) to get accurate titles, issuers, and dates —
  none of the metadata is guessed from filenames.
- **Instagram link** used exactly as supplied.

The only thing not found anywhere in the source material was a second "extra" email beyond the
two on the resume (`aryan9044gupta@gmail.com` and `ag4409@srmist.edu.in`) — only those two
exist, so only those two are shown.

## Project structure

```
src/
├── components/       # UI only — no personal data lives here
├── data/
│   ├── profile.js       # name, headline, CGPA, education, internships, research
│   ├── projects.js      # 5 real projects (role-tagged) + DSA/DAA coursework
│   ├── roles.js         # SDE / AI-ML / Full Stack / DSA — shared role definitions
│   ├── techstack.js     # categorized, role-tagged skills
│   ├── certificates.js  # all 18 certificates, PDF- and image-aware
│   ├── achievements.js  # research publication + NPTEL results
│   └── links.js         # GitHub, LinkedIn, Instagram
├── hooks/             # theme, reduced-motion, scroll-reveal, role context, spotlight
├── styles/            # tokens.css (design system) + layout.css (components)
└── App.jsx
```

### Adding a project
Add an object to `projects` in `src/data/projects.js`, including a `roles` array
(`"sde" | "ai-ml" | "fullstack" | "dsa"`) so it shows up under the right filter.

### Adding a certificate
1. Drop the file in `public/certificates/<category>/` — PDF, PNG, JPG, or JPEG all work.
2. If it's a PDF, generate a first-page thumbnail so the grid doesn't show a raw PDF:
   ```bash
   pdftoppm -jpeg -r 120 -f 1 -l 1 public/certificates/<category>/file.pdf \
     public/certificates/<category>/thumbs/file
   ```
3. Add an entry to `certificates` in `src/data/certificates.js`:
   ```js
   {
     category: "Global",
     type: "pdf", // or "image"
     title: "Certificate Name",
     issuer: "Organization",
     date: "2026",
     thumbnail: "/certificates/global/thumbs/file.jpg",
     file: "/certificates/global/file.pdf",
   }
   ```
   New categories: add the name to `certificateCategories` in the same file.

### Adding an achievement
Add an object to `achievements` in `src/data/achievements.js`.

## Visual system (v3)

Every section now has its own identity within one shared "AI system" visual
language, instead of the flat single-background look from earlier versions:

| Section      | Identity              | Key visual                                   |
| ------------ | ---------------------- | --------------------------------------------- |
| Home         | AI Neural Core          | Cursor-reactive canvas node network            |
| About        | System Profile          | Scanning glass panel with identity readout     |
| Education    | Neural Timeline         | Scroll-activated glowing timeline nodes + CGPA ring |
| Tech Stack   | Tech Orbit              | Floating technology nodes around a core        |
| Projects     | Project Lab / Terminal  | Numbered `PROJECT_0N` cards, terminal bar      |
| Certificates | Credential Vault        | HUD corner-bracket cards, full gallery viewer  |
| Achievements | Mission Log             | Scroll-activated numbered mission timeline     |
| Links        | Network Hub             | Central node connected to profile satellites   |
| Contact      | Connection Terminal     | `STATUS: READY TO CONNECT` terminal framing    |

Tying it together: a fixed `SiteBackground` (animated grid + drifting glows +
noise) sits behind every section, and a global `CursorGlow` makes the whole
page — not just individual cards — subtly react to the pointer. Both are
pure CSS-variable/transform-driven, skip themselves on touch devices, and
respect `prefers-reduced-motion`.

## Key interactive systems

- **Role selector** (`src/hooks/useRole.jsx`): picking SDE / AI-ML / Full Stack / DSA in the
  hero filters the Projects grid and softly highlights matching Tech Stack chips. Pure React
  context, no extra dependency.
- **Certificate gallery** (`CertificateModal.jsx`): opens directly to a near-fullscreen viewer
  (no two-step "preview → open" flow). Images support scroll-wheel zoom, drag-to-pan, and
  double-click to reset; PDFs render through the browser's native PDF viewer (full scroll/zoom,
  not a tiny iframe) with an "open in new tab" fallback. Arrow keys and on-screen buttons move
  between certificates without closing the viewer.
- **Spotlight cards** (`src/hooks/useSpotlight.js`): project, certificate, links, and contact
  cards get a cursor-following glow via CSS custom properties updated on pointer move — no
  re-renders, so it stays cheap with many cards on screen. No-ops harmlessly on touch.
- **CGPA ring** (`CgpaRing.jsx`): animated SVG progress ring, draws in when scrolled into view.
- Scroll-progress bar, active-section nav highlighting, and dark/light theme (persisted to
  `localStorage`, falling back to `prefers-color-scheme`) round out the rest.

All animation respects `prefers-reduced-motion`.

## Local development

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

## Deploying to Vercel

**Option A — Vercel CLI**
```bash
npm install -g vercel
vercel login
vercel            # first deploy — framework: Vite, build: npm run build, output: dist
vercel --prod     # promote to production
```

**Option B — Vercel dashboard (recommended)**
1. Push this project to a GitHub repo.
2. vercel.com → **Add New Project** → import that repo (Vite auto-detected).
3. Click **Deploy**.
4. Every future push to `main` auto-deploys; PRs get preview URLs.

`vercel.json` is already included for SPA routing. No environment variables are required.

## Verified before delivery

- Clean install + `npm run build` succeeds with no errors.
- All 36 certificate file paths (18 certs × thumbnail + full file) resolve on disk.
- All 5 project GitHub links are real, live repositories.
- `oxlint` run over `src/` — no errors (a few stylistic hook warnings only, safe to ignore).
