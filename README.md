# Robotics Club, VIT Chennai — Redesigned About Page

A production-ready **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4** project faithfully matching [`rcvitc.in`](https://rcvitc.in/)'s dark steel-blue `Archivo` design system.

Both `/` and `/about` render the full single-page experience.

## Project Structure

```text
src/
  app/
    about/page.tsx               # /about route
    api/
      timeline/route.ts          # GET /api/timeline?era=<id|all>
      departments/route.ts       # GET /api/departments
      achievements/route.ts      # GET /api/achievements
      contact/route.ts           # POST /api/contact (form validation + honeypot)
    globals.css                  # Exact rcvitc.in design tokens & utility classes
    layout.tsx                   # Archivo variable font, SiteHeader, SiteFooter
    page.tsx                     # Root route (renders AboutPageView)
  components/
    about/                       # Page sections (Hero, Story, Timeline, Departments, etc.)
    layout/                      # SiteHeader, SiteFooter, ContactForm
    ui/                          # Button, Card, Typography, FilterPill, CopyButton,
                                 # ScrambleHeading, SplitFlapCounter
  data/
    timeline.json                # Verified club milestones
    departments.json             # Core divisions from rcvitc.in/team
    achievements.json            # Stats, competitions, partners & awards note
  lib/
    cn.ts                        # Lightweight className joiner
    content.ts                   # Typed data loaders shared by SSR and API routes
  types/
    about.ts                     # Shared domain interfaces
    index.ts                     # Barrel exports
```

## Dependencies (Minimal by Design)
- `next`, `react`, `react-dom` — App Router framework & React 19
- `lucide-react` — Crisp UI icons
- `tailwindcss` + `@tailwindcss/postcss` — Tailwind CSS v4 reproducing exact `rcvitc.in` tokens
- `typescript` + `@types/*` — Strict type safety
- **No `framer-motion` needed:** Animations use lightweight GPU transforms (`ScrambleHeading`, `SplitFlapCounter`, scroll-linked timeline spine + SVG rover marker, CSS `grid-template-rows` accordions, 3D tilt card) and respect `prefers-reduced-motion`.

## Running Locally

```powershell
# Install dependencies (if cloning fresh)
npm.cmd install

# Development server
npm.cmd run dev

# Production build & start
npm.cmd run build
npm.cmd run start
```

> On Windows PowerShell, use `npm.cmd` if execution policy blocks `npm.ps1` (or run `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` once).

Open [http://localhost:3000/about](http://localhost:3000/about) or [http://localhost:3000](http://localhost:3000).

## Items to Verify With Club Leadership
1. **Founding year & early origin story** (`src/data/timeline.json`) — not published on `rcvitc.in`.
2. **Earliest event year** (`src/data/timeline.json`) — *Make-a-thon on 3D Printing in Robotics* is undated on `/events`.
3. **5 vs 6 Departments** (`src/data/departments.json`) — `/` displays **`5` Departments**, while `/team` lists **6** Core divisions.
4. **Department responsibilities & tools** — confirm exact bullets with club leads.
5. **Awards & competition wins** (`src/data/achievements.json`) — confirm official podium/win totals.
6. **Recruitment schedule & lab location** — confirm semester intake dates and room/building name.
