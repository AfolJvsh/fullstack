<!-- .github/copilot-instructions.md - guidance for AI coding agents -->
# Repository Overview

This is a Next.js 13 (App Router) TypeScript project scaffolded with `create-next-app`.

- **App entry:** `app/page.tsx` and `app/layout.tsx` (app-directory routing)
- **Configuration:** `next.config.ts` (turbopack dev cache enabled)
- **Scripts:** defined in `package.json`: `dev`, `build`, `start`, `lint` (use `npm run <script>`)
- **Styling:** `app/globals.css`, `postcss.config.mjs`, Tailwind (`tailwindcss` present in devDependencies)
- **Static assets:** `public/` (images referenced in `app/page.tsx`)

# What to prioritize

- Keep changes minimal and focused. This repo is a small app scaffold — avoid broad refactors.
- Preserve the App Router structure: prefer editing files under `app/` rather than moving to `pages/`.
- When adding routes/components, follow the existing file-per-route and layout conventions (`app/<route>/page.tsx`, `app/layout.tsx`).

# Developer workflows (commands)

- Dev server: `npm run dev` (starts Next dev server on port 3000)
- Build: `npm run build`
- Start (production): `npm run start`
- Lint: `npm run lint` (calls `eslint`)

# Patterns & conventions (concrete examples)

- Fonts: uses `next/font/google` in `app/layout.tsx` (see `Geist` and `Geist_Mono` usage). Keep font variables applied on the `<body>`.
- Images: use the Next `Image` component with files from `public/` (see `app/page.tsx` for `/next.svg` and `/vercel.svg`).
- Global styles: put site-wide CSS in `app/globals.css`. Tailwind utility classes are used across components.
- TypeScript: prefer typed props and `Metadata` exports (see `app/layout.tsx`). Keep `tsconfig.json` rules intact.

# Integration points & notable config

- `next.config.ts`: Turbopack cache is enabled for dev (`turbopackFileSystemCacheForDev`). Avoid changing experimental flags without tests.
- ESLint and Tailwind are configured via `eslint.config.mjs` and `postcss.config.mjs` — run lint and verify style build when changing CSS or tailwind config.

# Typical tasks and examples

- Adding a simple route:

  1. Create `app/newroute/page.tsx` exporting a default React component.
  2. Update `app/layout.tsx` only if global layout changes are required.

- Adding a UI component:

  - Place in `app/components/` or alongside the route folder; use TypeScript and export typed props.
  - Use Tailwind classes and import `app/globals.css` if additional global utilities are needed.

# When to run tests / build locally

- Before proposing changes that affect build or runtime (e.g., `next.config.ts`, PostCSS/Tailwind, or dependencies), run `npm run build` locally to validate.

# Files to inspect for context

- `package.json` — scripts and dependency versions
- `next.config.ts` — framework flags
- `app/layout.tsx`, `app/page.tsx` — routing, fonts, and examples
- `app/globals.css`, `postcss.config.mjs` — styling pipeline

# Notes for AI agents

- Be conservative: this is a small sample app. Prefer minimal, reversible changes with a clear rationale.
- Use exact file references in suggestions (e.g., "Edit `app/page.tsx` to..."), and include commands to reproduce (e.g., `npm run dev`).
- If you modify build or lint settings, include how to validate (`npm run build`, `npm run lint`) and any follow-up steps.

---

If anything here is unclear or you'd like more detail (CI, deployment, or larger architectural notes), tell me which area to expand.
