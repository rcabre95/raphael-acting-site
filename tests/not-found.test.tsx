import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import NotFound, { metadata } from "@/app/not-found";

describe("404 page", () => {
  const html = renderToStaticMarkup(<NotFound />);

  it("has one h1, 'Page not found', inside main", () => {
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
    expect(html).toMatch(/<main id="main"[^>]*>[\s\S]*<h1[^>]*>Page not found<\/h1>/);
    expect(metadata.title).toBe("Page not found · Raphael Cabrera");
  });

  it("links to the software site and back home", () => {
    expect(html).toContain(
      'Looking for my software work? It lives at <a class="link" href="https://work.raphaelcabrera.com">work.raphaelcabrera.com</a>',
    );
    // Server HTML (and no-JS) links to "/"; the client swaps in "/#theatrical" for that look.
    expect(html).toMatch(/<a href="\/" class="link">.*Back to Raphael Cabrera<\/a>/);
  });
});
