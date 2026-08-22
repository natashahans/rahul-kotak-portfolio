# Rahul Kotak Portfolio

A CMS-managed portfolio for Rahul Kotak, Visual Art Director and Senior AI Filmmaker.

## Ownership and services

- Website: Next.js
- Content management and media: Sanity Free
- Hosting target: Cloudflare Workers Free
- Domain: `rahulkotak.com`
- Editor: `/studio`

The public website has a complete built-in fallback, so it remains usable before Sanity is connected. Once configured, published Sanity content replaces that fallback automatically.

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Add the Sanity project ID and dataset.
4. Run `npm run dev`.
5. Open `/studio` to edit content.

## Free Sanity setup

1. Create a free project at Sanity.
2. Use the `production` dataset.
3. Add the project ID to `NEXT_PUBLIC_SANITY_PROJECT_ID`.
4. Add `http://localhost:3000` and the final production domain as allowed CORS origins in Sanity Manage.
5. Open `/studio`, sign in, create one **Portfolio content** document, and populate it.
6. Upload replacement videos to their matching project records before deleting local fallback media.

Sanity controls the announcement, hero, clients, projects, production context, services, testimonials, About section, contact details and SEO.

## Video mapping

| File | Project |
| --- | --- |
| `hero-video.mp4` | Hero showreel |
| `project-01.mp4` | Nusuk Falak |
| `project-02.mp4` | Riiffs Parfums — Mezzo fragrance film |
| `project-03.mp4` | Ramon Bejar — Dream Hashimi |
| `project-04.mp4` | Christian Provenzano |
| `project-05.mp4` | Doré |
| `project-06.mp4` | Riiffs Parfums — product visualization |
| `project-07.mp4` | Zenith |
| `project-08.mp4` | Snowhite Arabia |
| `project-09.mp4` | Sospiro Mezzo |
| `project-10.mp4` | Sospiro brand campaign |

Do not delete `public/videos` until every Sanity record has a successfully uploaded video and the production site has been checked.

## Validation and deployment

- `npm run build`
- `npm run lint`
- `npm run preview:cloudflare`
- `npm run deploy:cloudflare`

Add the Sanity environment variables in Cloudflare before deployment. Connect both `rahulkotak.com` and `www.rahulkotak.com`, then redirect one version to the other.

Free service remains subject to provider quotas and policy changes. Monitor Sanity asset/bandwidth use and Cloudflare request use after launch.
