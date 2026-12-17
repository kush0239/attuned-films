# Attuned Films website

Next.js (App Router) + TypeScript + Tailwind. Every page is static HTML, and video streams from YouTube.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000 (live reload while editing)
npm run build      # check everything compiles before you push
```

Pushing to `main` deploys automatically once the repo is connected to Vercel.

## Where things live

| To change… | Edit |
| --- | --- |
| Projects / case studies | `src/data/projects.ts` |
| Client logo strip | `src/data/logos.ts` + `public/images/logos/` |
| Services | `src/data/services.ts` |
| FAQ (services page + Google) | `src/data/faq.ts` |
| Email, phone, socials, business name | `src/data/site.ts` |
| Homepage layout / copy | `src/app/page.tsx` |
| About page copy | `src/app/about/page.tsx` |
| Colours & fonts | `src/app/globals.css`, `src/app/layout.tsx` |

## Add a new project (≈5 min)

1. Create `public/images/projects/<slug>/` with `cover.jpg` plus stills (`01.jpg`, `02.jpg`…).
   Export stills at about 2000px wide, JPEG quality 75–80. Next.js generates the smaller sizes.
2. In `src/data/projects.ts`, copy the `_template` block into the `projects` list.
3. Fill in the fields. Delete any optional field you don't need, and that section won't show.
4. YouTube ID = the 11 characters after `watch?v=`.
5. Set `featured: true` to show it on the homepage.
6. `npm run dev`, check `/work/<slug>`, then push.

Don't rename a slug after launch. If you have to, add a redirect in `next.config.ts`.

## Add a logo

Black logo on a white or transparent background → `public/images/logos/name.png` → add one line in `src/data/logos.ts`.

