# The Web Labs

The studio website. Next.js 16 (App Router), React 19, CSS Modules.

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
3. Read `src/content/services.ts` and `src/content/process.ts`. They describe what clients get,
   so every line should be something you really do.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/content` | All facts and most copy |
| `src/app` | Routes: home, services, lab, contact, 404 |
| `src/components` | Page sections and interface parts |
| `src/components/lab` | The lab catalogue and its demos |
| `src/lib/springs.ts` | Spring settings, shared by the site and quoted in the lab |

## Motion

- Intros and word reveals are CSS, so they start before JavaScript loads.
- GSAP ScrollTrigger drives the hero exit and the "How a site gets made" scene.
- Motion handles springs, dragging and layout changes. Lenis smooths wheel scrolling.
- The footer has a motion switch. It starts from the visitor's system setting and remembers
  their choice. New animation should check `useReducedMotion()` from
  `src/lib/motion-preference.ts`, or use CSS, which the switch already covers.

The logo in `src/components/logo.tsx` is a vector trace of `public/Logo_light_1.png`.
