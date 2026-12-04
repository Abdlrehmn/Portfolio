# Content guide

## Profile

Edit `src/data/profile.ts` for the name, title, location, current role, education, introduction, and about copy. Keep statements accurate and written in the first person. The experience section currently leaves dates and responsibilities marked as unconfirmed rather than guessing.

## Contact and social links

Edit `src/data/contact.ts` for email, phone, WhatsApp, GitHub, and a future LinkedIn URL. The local phone number and international dialing format are kept together there. `src/data/social-links.ts` reads the verified profile URLs from the contact module. Leave LinkedIn empty until a correct URL is available; empty social links are not shown.

## Skills

Add confirmed tools or technologies to the appropriate category in `src/data/skills.ts`. Do not add a skill just because it appears in the portfolio design.

## Experience

Edit `src/data/experience.ts` to provide confirmed dates and role details. Set `active` to `true` only while the position is current. Do not add unverified responsibilities or achievements.

## Projects and images

Add only finished work to `src/data/projects.ts`. Each project can include a name, concise description, category, technology list, and verified repository or live-demo URL. Optional artwork uses this shape:

```ts
image: {
  src: "/images/projects/project-name.webp",
  alt: "A short description of the project image",
}
```

Place that image at `public/images/projects/project-name.webp`. Keep `alt` text useful, and do not use screenshots or logos without permission to publish them. If a project has no image, the interface uses its abstract artwork fallback.

## Contact form behavior

The form validates name, email, subject, and message, then opens a `mailto:` draft. It has no server-side delivery or message storage. Do not describe it as a working inbox integration unless a backend is implemented and tested.