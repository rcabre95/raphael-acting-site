import { Section } from "@/components/section";
import { toEmbedUrl } from "@/lib/embed";

type MediaProps = { reelUrl?: string; voDemoUrl?: string };

function title({ reelUrl, voDemoUrl }: MediaProps) {
  if (reelUrl && voDemoUrl) return "Reel & VO Demo";
  return reelUrl ? "Reel" : "VO Demo";
}

/**
 * Reel and VO demo. Each renders only when its URL is set; with neither set
 * the whole section (heading included) is omitted. Covered by tests/media.test.tsx.
 */
export function Media({ reelUrl, voDemoUrl }: MediaProps) {
  if (!reelUrl && !voDemoUrl) return null;

  return (
    <Section id="reel" title={title({ reelUrl, voDemoUrl })}>
      <div className="grid gap-10">
        {reelUrl && (
          <div className="relative aspect-video overflow-hidden bg-surface">
            <iframe
              src={toEmbedUrl(reelUrl)}
              title="Demo reel"
              loading="lazy"
              allow="fullscreen; picture-in-picture; encrypted-media"
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        )}
        {voDemoUrl && (
          <div className="max-w-measure">
            <p id="vo-demo-label" className="label mb-3">
              Voiceover demo
            </p>
            <audio
              controls
              preload="none"
              src={voDemoUrl}
              aria-labelledby="vo-demo-label"
              className="w-full"
            >
              <a className="link" href={voDemoUrl}>
                Download the voiceover demo
              </a>
            </audio>
          </div>
        )}
      </div>
    </Section>
  );
}
