# raphaelcabrera.com

Acting site. One static page, Next.js (App Router) + Tailwind v4, deployed on Vercel.

```sh
npm run dev        # http://localhost:3000
npm test           # vitest: reel/VO visibility, embed URLs, alt guard, one h1
npm run typecheck  # next typegen && tsc
npm run lint
npm run build      # / must show as ○ (Static)
```

## Editing content

Everything on the page comes from `lib/actor.ts`. Optional fields (representation, links, `reelUrl`, `voDemoUrl`) are skipped when unset; nothing shows a "coming soon".

- **Headshots:** put files in `public/headshots/`, 2:3 portrait (e.g. 1751×2625). Tag exactly one with `look: "commercial"` and one with `look: "theatrical"`: those form the hero card stack, and the commercial one is the Open Graph image. Every headshot appears in the grid with a download link to the original file.
- **Reel:** any YouTube or Vimeo URL (watch, share, unlisted, or embed form). An unrecognized URL fails the build.
- **VO demo:** drop an MP3 in `public/` and set `voDemoUrl: "/vo-demo.mp3"`.
- **Resume PDF:** replace `public/resume.pdf` (same filename).

Design tokens (colors, type scale, widths) live in `app/globals.css`.

## Images

Use `components/image.tsx`, not `next/image`. `alt` is required; for a purely decorative image pass `alt=""` with `decorative`. A missing or empty alt fails lint and the build.

## Before launch

- Replace `public/resume.pdf` with the real resume (same filename).
