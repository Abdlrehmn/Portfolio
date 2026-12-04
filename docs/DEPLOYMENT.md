# Deployment

This is a Node.js Next.js application. Deploy it to a host that supports the Next.js runtime; it is not configured as a static export.

## Environment

Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS origin, for example `https://portfolio.example.com`, without a path. This setting is used to generate canonical metadata, sitemap entries, and absolute social-card URLs. The value is public and must not contain credentials or tokens.

## Build and run

```sh
npm ci
npm run typecheck
npm run lint
npm run build
npm run start
```

The production server listens on port 3000 by default. Set `PORT` in the hosting environment if the platform assigns a different port. Terminate HTTPS at the hosting provider or trusted reverse proxy; do not enable HSTS until HTTPS is correctly configured for the domain and any included subdomains.

## Hosting notes

- Use a supported Node.js version (20.9 or newer) and pin the package manager/runtime in the host configuration where possible.
- Configure the public origin before building so metadata and the sitemap include the correct canonical URLs.
- Keep `.env.local` and provider secrets out of version control. Only `.env.example` belongs in the repository.
- Preserve the response security headers configured in `next.config.ts` when adding a proxy or CDN. Confirm that the host does not remove or weaken them.
- The contact form currently opens an email draft in the visitor's email app. It does not submit data to the deployment or send mail itself.
- After deployment, check `/`, `/robots.txt`, and `/sitemap.xml`; test the form validation and mobile menu in a real browser.