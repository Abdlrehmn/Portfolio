<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Portfolio project rules

- This is a Next.js App Router project. Keep route files in `src/app`; do not add a Pages Router or a root-level `app` directory.
- Keep React components in `src/components/{animations,layout,sections,ui,visuals}` using lowercase kebab-case filenames and PascalCase component exports.
- Keep editable content in typed `src/data` modules and shared interfaces in `src/types/portfolio.ts`.
- Preserve the existing design tokens and styles in `src/app/globals.css`; use Tailwind utilities for small layout needs without replacing the established design system.
- Client components are for browser state, effects, animation, and WebGL. Decorative WebGL must be isolated so it cannot hide or crash the page content.
- Reveal animations must render meaningful content when JavaScript or IntersectionObserver is unavailable. Respect `prefers-reduced-motion`.
- Keep personal contact details, skills, and project claims factual and user-confirmed.
- Before completing frontend changes, run `npm.cmd run typecheck`, `npm.cmd run lint`, and `npm.cmd run build`. Use the available browser to inspect representative desktop and mobile layouts when feasible.

## Portfolio architecture notes

- Keep shared animation components in `src/components/animations`; keep the optional WebGL scene in `src/components/visuals` and lazy-load it behind its error boundary and CSS artwork fallback.
- Keep all personal contact information in `src/data/contact.ts`; make social-link data reference that module. Do not display LinkedIn until a confirmed URL is supplied.
- Keep skills and projects empty until the owner provides confirmed entries. Keep internship details configurable without inventing dates or achievements.
- Keep project artwork optional and referenced from `public` using typed project data. Use `next/image` for page content images.
- Keep root metadata in `src/app/layout.tsx`, route recovery in `src/app/error.tsx`, and deployment response headers in `next.config.ts`. Do not add a Content Security Policy without validating Next.js inline assets and the external font policy.
- Maintain the static CSS artwork and visible server-rendered page content so WebGL or JavaScript failures cannot blank the page. Respect reduced-motion settings in CSS and interactive components.
- Verify desktop, tablet, and mobile layouts in a browser after significant UI changes; check navigation, form feedback, contact links, console errors, and horizontal overflow.
