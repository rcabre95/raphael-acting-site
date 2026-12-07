import { Image } from "@/components/image";
import { Section } from "@/components/section";
import type { Actor } from "@/lib/actor";

/** Download filename, e.g. "raphael-cabrera-commercial.jpg". */
function downloadName(name: string, label: string, src: string) {
  const ext = src.split(".").pop() ?? "jpg";
  const slug = `${name} ${label}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${slug}.${ext}`;
}

export function Headshots({ actor }: { actor: Actor }) {
  return (
    <Section id="headshots" title="Headshots">
      <ul className="grid gap-8 sm:grid-cols-3 sm:gap-5">
        {actor.headshots.map((shot) => (
          <li key={shot.src}>
            <figure>
              <div className="relative aspect-[2/3] overflow-hidden bg-surface">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(min-width: 1152px) 370px, (min-width: 640px) 31vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                <span className="label">{shot.label}</span>
                {/* Links to the original full-resolution file, not the optimized copy. */}
                <a
                  className="link text-meta"
                  href={shot.src}
                  download={downloadName(actor.name, shot.label, shot.src)}
                >
                  Download<span className="sr-only"> {shot.label} headshot</span>
                </a>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
