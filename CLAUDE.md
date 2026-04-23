# CLAUDE.md — Project Context & Full Handoff Document

> This file is the source of truth for any coding agent working on this project.
> Read this before touching anything. Last updated: 2026-04-23.

---

## Who owns this project

**Owner:** Marek (kurtak.m@gmail.com)
**Platform this was built on:** Z.ai GLM (Congo Interactive template)
**Coding agents used:** GLM 5.1 (Z.ai subscription), Claude (Anthropic) via Claude Code CLI / VS Code extension

---

## What exists now — two projects

There are **two separate Next.js projects** in sibling folders. They are independent deployments that link to each other.

### Project 1: Congo Interactive Map (THIS folder)

**Folder:** `C:\Marek - Harddisk\Claude code\Z.ai GLM\Congo Interactive Mp`

A fully functional interactive topographic map of the Congo River system. It is **deploy-ready** but **not yet deployed**.

**What it does:**
- Interactive Leaflet map showing the entire 4,700 km Congo River
- Navigable vs. non-navigable river sections (blue solid vs. red dashed)
- 4 railway bypasses with detailed info panels (orange, clickable)
- 14 key cities and ports with popup info
- 13 mining locations across 5 regions (Katanga Copperbelt, Kivu, Kasai, Orientale) with production data, operator info, and logistics corridor descriptions
- 1 logistics corridor rendered (SNCC Katanga Railway from Lubumbashi to Bukama)
- Stats bar, legend, layer switcher (topographic/satellite)

**Tech stack:**
- Next.js 16, TypeScript, React 19
- Tailwind CSS v4, shadcn/ui component library
- Leaflet (maps), Framer Motion
- Prisma (PostgreSQL, though the map doesn't use the DB — it's leftover scaffolding)
- Zustand, TanStack Query, next-auth, next-intl (all installed but unused by the map)

**Key file locations:**

| File | Purpose |
|------|---------|
| `src/app/page.tsx` | Main map page — full-screen Leaflet map with overlays |
| `src/app/layout.tsx` | Root layout — fonts, metadata |
| `src/app/globals.css` | Tailwind + Leaflet CSS overrides + animations |
| `src/components/congo/CongoMap.tsx` | Main map component — all Leaflet rendering logic |
| `src/components/congo/MapController.tsx` | Dynamic import wrapper (ssr: false) for CongoMap |
| `src/components/congo/BypassInfoPanel.tsx` | Slide-in detail panel for railway bypasses |
| `src/components/congo/Legend.tsx` | Expandable map legend |
| `src/data/congo-river-data.ts` | ALL geographic data — river sections, tributaries, railways, cities, mines, logistics corridors |
| `src/lib/db.ts` | Prisma client singleton (unused by map but present) |
| `prisma/schema.prisma` | Database schema — switched to PostgreSQL, has User/Post models |
| `next.config.ts` | Vercel-ready (no `output: "standalone"`) |
| `.env` | DATABASE_URL placeholder (needs real Neon string) |

**What was changed to make it deploy-ready (done by Claude on 2026-04-23):**
1. Removed `output: "standalone"` from `next.config.ts` (was for Docker, breaks Vercel)
2. Simplified build script in `package.json` from Docker-specific `cp` chain to just `next build`
3. Fixed `dev` script — removed Unix `tee` command that doesn't exist on Windows PowerShell
4. Switched Prisma from `"sqlite"` to `"postgresql"` in `prisma/schema.prisma`
5. Updated `.env` DATABASE_URL to PostgreSQL placeholder
6. Changed favicon from Z.ai CDN to local `/logo.svg`
7. Extended `upper-congo` river section to reach Kindu (was 28 km short)
8. Extended `lualaba-kongolo-bukama` river section to reach Bukama through Upemba Depression (was 120 km short at Lake Kisale)
9. Added `MiningLocation` and `LogisticsCorridor` interfaces + data (13 mines, 1 corridor)
10. Added mine markers (diamond-shaped, color-coded by mineral type) and logistics corridor rendering to `CongoMap.tsx`
11. Updated `Legend.tsx` with mining and logistics corridor legend entries
12. Updated stats bar on `page.tsx` to show mining sites and logistics corridors counts
13. Removed unrealistic straight-line corridors (Lobito to Angola coast, Kivu to Kenya coast, crude Kasai overlay)

**Build verification:** `npm run build` passes cleanly. `npm run dev` works at http://localhost:3000.

**To deploy this project:**
1. Replace `.env` DATABASE_URL with real Neon PostgreSQL connection string
2. Create GitHub repo, push
3. Import into Vercel, set env vars (DATABASE_URL, NEXTAUTH_SECRET, NEXTAUTH_URL)
4. Deploy

---

### Project 2: Marek Portfolio Website

**Folder:** `C:\Marek - Harddisk\Claude code\Z.ai GLM\marek-portfolio`

A minimalist dark-themed portfolio website that showcases Marek's projects. The Congo map is embedded as an iframe on a dedicated route.

**What it does:**
- Landing page with animated hero ("Marek"), project showcase, about teaser
- Projects listing page with glassmorphism cards
- Congo map page — full-screen iframe embed (with fallback placeholder when URL not configured)
- About page with bio, skills, contact info
- Fixed navbar with blur-on-scroll, mobile hamburger menu
- Footer with email contact

**Tech stack:**
- Next.js 16, TypeScript, React 19
- Tailwind CSS v4, shadcn/ui (badge, card, separator, button)
- Framer Motion (scroll animations, hero animation)
- Lucide React (icons)

**Design:**
- Dark background (#0a0a0a)
- White text, amber accent color (#f59e0b / amber-400)
- Glassmorphism cards with subtle borders
- Smooth Framer Motion scroll-reveal animations
- Responsive (mobile hamburger menu)

**Key file locations:**

| File | Purpose |
|------|---------|
| `src/app/page.tsx` | Landing page — hero + featured projects + about teaser |
| `src/app/layout.tsx` | Root layout — dark theme, navbar, footer |
| `src/app/globals.css` | Dark theme CSS variables, animations, scrollbar styles |
| `src/app/projects/page.tsx` | Projects listing grid |
| `src/app/projects/congo-river-map/page.tsx` | Congo map iframe embed + fullscreen toggle + placeholder |
| `src/app/about/page.tsx` | About Marek page |
| `src/components/navbar.tsx` | Fixed navbar with blur-on-scroll, mobile menu |
| `src/components/footer.tsx` | Footer with email |
| `src/components/hero.tsx` | Animated hero section |
| `src/components/project-card.tsx` | Reusable project card with hover effects |
| `src/components/section-heading.tsx` | Reusable section heading with label + title |
| `src/data/projects.ts` | Project data array — add new projects here |
| `src/lib/utils.ts` | cn() utility |
| `.env.local` | NEXT_PUBLIC_CONGO_MAP_URL (set to Congo app's Vercel URL after deployment) |

**How to add a new project:**
1. Add an entry to `src/data/projects.ts` (follow the existing Congo entry pattern)
2. Create a new route folder at `src/app/projects/your-project-slug/page.tsx`
3. The card appears automatically on both the landing page and `/projects`

**Build verification:** `npm run build` passes. All 5 routes compile.

**To run:** `cd "C:\Marek - Harddisk\Claude code\Z.ai GLM\marek-portfolio"` then `npm run dev`

**To deploy:**
1. Push to GitHub
2. Import into Vercel
3. Set `NEXT_PUBLIC_CONGO_MAP_URL` to the Congo app's deployed URL
4. Deploy

---

## How the two projects relate

```
marek-portfolio (portfolio site)          Congo Interactive Mp (map app)
===============================          ============================
  /                      → Landing          Standalone interactive map
  /projects              → Listing          deployed at its own URL
  /projects/congo-river  → iframe ──────►   e.g. congo-map.vercel.app
  /about                 → About page
```

- Both are **separate Vercel deployments** with their own URLs
- The portfolio embeds the Congo map via **iframe** pointing to the Congo app's URL
- `NEXT_PUBLIC_CONGO_MAP_URL` env var in the portfolio project points to the Congo deployment
- Until deployed, the Congo page shows a styled placeholder

---

## Infrastructure (shared)

| Service | Status | Details |
|---------|--------|---------|
| GitHub | ✅ Active | Account: kurtak.m@gmail.com |
| Vercel | ✅ Account created | Connected with GitHub login |
| Neon (PostgreSQL) | ✅ Project created | Project name: "Marek-webpage", branch: "production", region: AWS Europe Central 1 (Frankfurt) |

---

## What still needs to be done

### Immediate (deployment)
1. **Push Congo project to GitHub** — create repo, push from `Congo Interactive Mp` folder
2. **Deploy Congo project on Vercel** — set env vars (DATABASE_URL from Neon, NEXTAUTH_SECRET, NEXTAUTH_URL)
3. **Push portfolio to GitHub** — create repo, push from `marek-portfolio` folder
4. **Deploy portfolio on Vercel** — set NEXT_PUBLIC_CONGO_MAP_URL to the Congo app's Vercel URL
5. **Test the iframe** — verify Congo map loads inside the portfolio page

### Future projects
- Add more entries to `marek-portfolio/src/data/projects.ts`
- Create route folders for each new project
- The portfolio scaffold is ready — just add data and pages

### Nice-to-have
- Custom domain (~$10-15/year via Namecheap/Cloudflare)
- Add more mining/infrastructure data to the Congo map
- Add presentation/document hosting to the portfolio (for PDFs, slides, etc.)

---

## Important constraints

- **Never commit secrets** — `.env` / `.env.local` are gitignored
- **Windows PowerShell** — Marek uses PowerShell. Use `;` not `&&` for command chaining, or run commands one at a time. The `tee` command doesn't exist on Windows.
- **The `/skills/` folder** in the Congo project is gitignored — Z.ai skill definitions, not part of the deployed app
- **TypeScript errors ignored** in Congo project (`ignoreBuildErrors: true`) — intentional
- **Neon free tier** scales to zero — cold starts may be slow (~1-2s), this is normal

---

## Quick reference — running locally

**Congo Map** (port 3000):
```
cd "C:\Marek - Harddisk\Claude code\Z.ai GLM\Congo Interactive Mp"
npm run dev
```
Opens at http://localhost:3000

**Portfolio** (port 3024):
```
cd "C:\Marek - Harddisk\Claude code\Z.ai GLM\marek-portfolio"
npm run dev
```
Opens at http://localhost:3024

Both can run simultaneously — they're on different ports.
