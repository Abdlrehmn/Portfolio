# Architecture

## Runtime layout

- `src/app/layout.tsx` owns global metadata, viewport configuration, and the shared stylesheet.
- `src/app/page.tsx` composes the homepage from section components. It remains a Server Component.
- `src/app/error.tsx` handles unexpected route errors with a retry action. `src/app/global-error.tsx` provides an independent fallback if the root layout fails. `src/app/not-found.tsx` handles unknown routes.
- `src/app/robots.ts` and `src/app/sitemap.ts` generate crawler files. The sitemap uses `NEXT_PUBLIC_SITE_URL` when configured.

## Component boundaries

- `src/components/sections` contains focused page sections. Keep editable portfolio facts in `src/data` rather than embedding them in presentation code.
- `src/components/layout` contains navigation and footer UI shared by the homepage.
- `src/components/animations` contains reusable motion wrappers. Server-rendered text stays visible before hydration and when reduced motion is enabled.
- `src/components/visuals` contains the abstract Three.js scene. It is loaded client-side, guarded by an error boundary, and layered over a CSS illustration that works without WebGL.
- `src/components/ui` contains reusable interface elements used in multiple sections.

Keep components as Server Components by default. Add `"use client"` only for browser state, effects, event handlers, or WebGL. Avoid moving the entire page behind a client boundary.

## Data and assets

`src/data` is the source of truth for profile, contact, experience, skills, projects, and social links. Shared shapes belong in `src/types/portfolio.ts`. Static files belong in `public`; reference them from the site with root-relative paths such as `/images/projects/example.webp`.

Do not commit secrets or private environment files. `NEXT_PUBLIC_SITE_URL` is a public URL setting, not a secret.

## Quality checks

Before merging changes, run typecheck, lint, and production build. For UI changes, inspect the production app at desktop, tablet, and mobile sizes; check keyboard navigation, reduced motion, form feedback, external links, browser errors, and horizontal overflow.
