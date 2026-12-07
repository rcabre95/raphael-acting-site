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

- **Headshots:** put files in `public/headshots/`, 4:5 portrait. The first entry is the hero and the Open Graph image. The download link serves the original file.
- **Reel:** any YouTube or Vimeo URL (watch, share, unlisted, or embed form). An unrecognized URL fails the build.
- **VO demo:** drop an MP3 in `public/` and set `voDemoUrl: "/vo-demo.mp3"`.
- **Resume PDF:** replace `public/resume.pdf` (same filename).

Design tokens (colors, type scale, widths) live in `app/globals.css`.

## Images

Use `components/image.tsx`, not `next/image`. `alt` is required; for a purely decorative image pass `alt=""` with `decorative`. A missing or empty alt fails lint and the build.

## Before launch

- Search `lib/actor.ts` for `PLACEHOLDER` and replace every value.
- Replace the three placeholder JPGs in `public/headshots/` and `public/resume.pdf`.
