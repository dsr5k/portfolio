# Deepak Singh Rajput — engineering portfolio

A static Next.js portfolio and case study for the Ride Operations Lakehouse. Content is grounded in the linked project sources; project and benchmark limitations are stated in the case study.

## Local development

Requires Node.js 20.9 or later (Node 22 LTS recommended).

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint`, `npm run typecheck`, and `npm run build` before submitting changes. The static export is written to `out/`.

## Maintain content

- `content/site.ts` contains the contact links and architecture stages; `content/evidence.ts` contains evidence-linked skills and benchmark rows.
- `app/projects/ride-operations-lakehouse/page.tsx` contains the case study. The dashboard screenshot in `public/incident.png` is from the linked repository's `docs/incident.png`.
- The resume and education sections are intentionally absent: add the actual PDF as `public/resume.pdf`, verify its details, then add a page and working view/download links. See `docs/TODO.md`.
- `public/social-preview.png` is the social preview image. Set the real deployment URL before adding canonical URLs, robots, or a sitemap.

## Deploy

Import the repository into Vercel with its Next.js defaults, or serve the `out/` directory with a static host. Configure `NEXT_PUBLIC_SITE_URL` with the full production URL (including `https://`) for social metadata; Vercel deployment URLs are used as a fallback. Configure a domain and check the deployed routes and metadata after deployment.
