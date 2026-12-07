import type { Metadata } from "next";
import { HomeLink } from "@/components/home-link";
import { actor } from "@/lib/actor";

// Next.js adds <meta name="robots" content="noindex"> to 404 responses.
export const metadata: Metadata = {
  title: `Page not found · ${actor.name}`,
};

/**
 * 404 for any unmatched URL. Renders inside the root layout, so it gets the
 * fonts, skip link, and the look palette (html[data-look]) like the home page.
 */
export default function NotFound() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="mx-auto flex min-h-[70vh] w-full max-w-page flex-col justify-center px-5 py-20 focus:outline-none sm:px-8"
    >
      <p className="label mb-3">404</p>
      <h1 className="text-h1">Page not found</h1>
      <p className="mt-6 max-w-measure text-lede text-muted">
        Looking for my software work? It lives at{" "}
        <a className="link" href="https://work.raphaelcabrera.com">
          work.raphaelcabrera.com
        </a>
      </p>
      <p className="mt-10">
        <HomeLink className="link">
          <span aria-hidden="true">← </span>Back to {actor.name}
        </HomeLink>
      </p>
    </main>
  );
}
