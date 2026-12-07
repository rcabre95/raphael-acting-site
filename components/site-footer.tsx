import type { Actor, Links } from "@/lib/actor";

const platformNames: Record<keyof Links, string> = {
  actorsAccess: "Actors Access",
  castingNetworks: "Casting Networks",
  imdb: "IMDb",
  instagram: "Instagram",
};

export function SiteFooter({ actor }: { actor: Actor }) {
  // Keep the order above; skip any link that isn't set.
  const links = (Object.keys(platformNames) as (keyof Links)[]).flatMap((key) => {
    const link = actor.links[key];
    if (!link?.href) return [];
    const platform = platformNames[key];
    return [{ platform, href: link.href, label: link.label ?? platform }];
  });

  return (
    <footer className="mx-auto w-full max-w-page border-t border-rule px-5 py-10 text-meta text-muted sm:px-8">
      {links.length > 0 && (
        <nav aria-label="Profiles">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((l) => (
              <li key={l.platform}>
                <a className="link" href={l.href} rel="noopener">
                  {/* A custom label like "@handle" doesn't say where it goes; name the platform for screen readers. */}
                  {l.label !== l.platform && <span className="sr-only">{l.platform}: </span>}
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <p className="mt-4">
        <a className="link" href={`mailto:${actor.email}`}>
          {actor.email}
        </a>
      </p>
      <p className="mt-6">
        Also a software engineer:{" "}
        <a className="link" href="https://work.raphaelcabrera.com">
          work.raphaelcabrera.com
        </a>
      </p>
    </footer>
  );
}
