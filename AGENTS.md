# MVP (Coach Hub) — Project Instructions

## What we’re building
A wholesome web app for a Canadian high school football program.

Major modules:
- Playbook maker (flagship)
- Team chat (channels/group chats)
- Depth chart + substitutions + injury tracker
- Schedule (practices w/ practice-plan breakdown, games, standings)
- Film area (later)
Coach-only (later): gameplanner, callsheet, analyzers

## Design
Theme: Midnight + Field (dark-first).
- Minimal bright color; use color for meaning only:
  - green = primary action/published/ready
  - gold = highlight/pinned (rare)
  - red = restricted/warn
Playbook editor:
- Half-field default view.

## Stack / commands
- Vite + React + TypeScript
- Tailwind v4
- react-router-dom
- TanStack Query
- Zustand
- npm is the package manager.

Setup: `npm install`
Dev: `npm run dev`
Build: `npm run build`
Preview: `npm run preview`

## Codebase structure (current)
- src/app: providers, router, shell
- src/pages: route pages
- src/components: shared UI
- src/lib: utilities (supabase client, etc.)

## Working rules
- Prefer small, incremental changes.
- Don’t add new deps unless necessary; ask before adding any.
- Avoid “mega” files; keep pages and components split cleanly.
- Keep UI clean, readable, and fast; no heavy animations by default.
