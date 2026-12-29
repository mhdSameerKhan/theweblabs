# The Web Labs

The company website for a software house. Next.js 16 (App Router), React 19, CSS Modules.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Before it goes live

1. Copy `.env.example` to `.env.local` and fill it in. The contact form sends email through
   [Resend](https://resend.com). Until the three mail settings exist, visitors see a
   "did not send" message and the server logs why.
2. Add your email address and social links in `src/content/site.ts`. Empty values stay hidden.
3. Read `src/content/services.ts`, `process.ts` and `company.ts`. They describe what clients get,
   the technology you use and how you can be hired, so every line should be true for you.
4. Replace the sample portfolio. See below.

## Portfolio

All eight projects in `src/content/projects.ts` are made up. Each has `concept: true`, which
shows a "Concept" label on its card and page. To add a real project:

1. Put a screenshot in `public`, for example `public/work/acme.png`.
2. Copy an entry, fill it in, set `image: "/work/acme.png"`, and leave out `concept`.
3. Delete the samples you no longer want.

The page, the filter, the search, the sitemap and the home page row all read from that file. The
home page shows the first six. Six samples also have a working demo on the home page, listed in
`src/components/demos/index.ts`. If you delete one of those projects, its demo stays and only the
link to the project goes away.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/content` | All facts and most copy |
| `src/app` | Routes: home, services, portfolio, project pages, contact, 404 |
| `src/components` | Page sections and interface parts |
| `src/components/portfolio` | Cards, drawn covers, filter, saved list |
| `src/components/demos` | One working demo per service |
| `src/lib/springs.ts` | Spring settings shared across the site |

## Motion

- Intros and word reveals are CSS, so they start before JavaScript loads.
- GSAP ScrollTrigger drives the hero exit and the "How we build it" scene.
- Motion handles springs, dragging and layout changes. Lenis smooths wheel scrolling.
- Motion is always on, for every visitor, including people whose device asks for less of it.
- Hearts save a project to a list kept in the browser. The contact form offers that list, and
  "Hold to clear" empties it.

The logo in `src/components/logo.tsx` is a vector trace of `public/Logo_light_1.png`.
