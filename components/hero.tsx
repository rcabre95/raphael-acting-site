import { LookControls } from "@/components/look-controls";
import { type Actor, headshotForLook, tagline } from "@/lib/actor";

export function Hero({ actor }: { actor: Actor }) {
  const rep = actor.representation;
  const hasRep = rep && Object.values(rep).some(Boolean);

  return (
    <section aria-labelledby="name" className="grid gap-8 pt-6 pb-14 sm:pt-10 md:grid-cols-[5fr_6fr] md:items-center md:gap-12 md:pb-20">
      <LookControls
        headshots={{
          commercial: headshotForLook("commercial", actor.headshots),
          theatrical: headshotForLook("theatrical", actor.headshots),
        }}
      />

      <div>
        <h1 id="name" className="text-h1">{actor.name}</h1>
        <p className="mt-3 text-lede text-muted">{tagline}</p>

        <address className="mt-10 grid gap-6 not-italic sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
          {hasRep && (
            <div>
              <p className="label mb-2">Representation</p>
              {rep.agency && <p className="font-medium">{rep.agency}</p>}
              {rep.agent && <p>{rep.agent}</p>}
              {rep.email && (
                <p>
                  <a className="link" href={`mailto:${rep.email}`}>
                    {rep.email}
                  </a>
                </p>
              )}
              {rep.phone && (
                <p>
                  <a className="link" href={`tel:${rep.phone.replace(/[^\d+]/g, "")}`}>
                    {rep.phone}
                  </a>
                </p>
              )}
            </div>
          )}
          <div>
            <p className="label mb-2">{hasRep ? "Direct" : "Contact"}</p>
            <p>
              <a className="link" href={`mailto:${actor.email}`}>
                {actor.email}
              </a>
            </p>
          </div>
        </address>
      </div>
    </section>
  );
}
