"use client";

import { useRef, useSyncExternalStore } from "react";
import { Image } from "@/components/image";
import type { Headshot } from "@/lib/actor";
import {
  getLook,
  getServerLook,
  type Look,
  looks,
  otherLook,
  setLook,
  subscribeLook,
} from "@/lib/look";

const lookLabel: Record<Look, string> = { commercial: "Commercial", theatrical: "Theatrical" };

/** The active look, kept in sync with html[data-look] (and the URL hash). */
export function useLook(): Look {
  return useSyncExternalStore(subscribeLook, getLook, getServerLook);
}

/**
 * Hero card stack plus the Commercial / Theatrical toggle.
 *
 * Which card is in front is CSS (globals.css, .stack-card), keyed off
 * html[data-look]; this component only changes the look. Without JS the
 * commercial card is in front, the back card is decoration, and the toggle is
 * hidden.
 */
export function LookControls({ headshots }: { headshots: Record<Look, Headshot> }) {
  const look = useLook();
  const showButtons = useRef<Partial<Record<Look, HTMLButtonElement | null>>>({});

  /**
   * Clicking the back card brings it forward, which hides its own button. Move
   * focus to the button that replaced it in the same spot (the card now in
   * back), so keyboard users stay on the stack and can swap straight back.
   */
  function showFromStack(target: Look) {
    setLook(target);
    showButtons.current[otherLook(target)]?.focus();
  }

  return (
    <div>
      {/* Room on the top and right for the back card to poke out without overflowing. */}
      <div className="mt-[5%] mr-[8%]">
        <div className="relative aspect-[2/3]">
          {looks.map((l) => {
            const shot = headshots[l];
            const front = l === "commercial"; // server-side guess; CSS decides at runtime
            return (
              <div key={l} className="stack-card" data-card={l}>
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  // Commercial is the default look: preload it as the LCP image.
                  // The other card is visible behind it, so load it eagerly too.
                  {...(front ? { preload: true, fetchPriority: "high" } : { loading: "eager" })}
                  // Below md the stack is the column width minus its 8% right margin.
                  sizes="(min-width: 1152px) 460px, (min-width: 768px) 40vw, 92vw"
                  className="object-cover"
                />
                <button
                  type="button"
                  className="stack-show"
                  aria-label={`Show ${l} headshot`}
                  ref={(el) => {
                    showButtons.current[l] = el;
                  }}
                  onClick={() => showFromStack(l)}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div role="group" aria-label="Headshot look" className="js-only mt-5 inline-flex border border-accent">
        {looks.map((l) => (
          <button
            key={l}
            type="button"
            aria-pressed={look === l}
            onClick={() => setLook(l)}
            className="px-4 py-1.5 text-meta tracking-wide text-accent transition-colors hover:bg-surface aria-pressed:bg-accent aria-pressed:text-bg motion-reduce:transition-none"
          >
            {lookLabel[l]}
          </button>
        ))}
      </div>
    </div>
  );
}
