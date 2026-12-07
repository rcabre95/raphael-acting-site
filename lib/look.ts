/**
 * Site-wide "look" (commercial / theatrical).
 *
 * Source of truth: the `data-look` attribute on <html>. It is set before first
 * paint by `lookInitScript` (inlined in <head>) and afterwards only through
 * `setLook`. CSS keys palettes and the hero card stack off it, so the server
 * HTML is identical for both looks.
 *
 * No `data-look` attribute at all means the script never ran (JS disabled):
 * CSS then shows the commercial look and hides the JS-only controls.
 */

export const looks = ["commercial", "theatrical"] as const;
export type Look = (typeof looks)[number];
export const defaultLook: Look = "commercial";

/**
 * "#theatrical" -> "theatrical". Anything else (empty, "#main", section
 * anchors, unknown values) -> null, meaning "leave the look unchanged".
 */
export function parseLook(hash: string): Look | null {
  const value = hash.startsWith("#") ? hash.slice(1) : hash;
  return (looks as readonly string[]).includes(value) ? (value as Look) : null;
}

export function otherLook(look: Look): Look {
  return look === "commercial" ? "theatrical" : "commercial";
}

/**
 * Inline <head> script: same rule as parseLook, applied before first paint.
 * Kept dependency-free and tiny; tests run it against parseLook's cases.
 */
export const lookInitScript = `(function(){var d=document.documentElement,l=${JSON.stringify(
  defaultLook,
)};try{var h=location.hash.slice(1);if(${JSON.stringify(looks)}.indexOf(h)>-1)l=h}catch(e){}d.setAttribute("data-look",l)})()`;

/* ---- Client-side store (used via useSyncExternalStore) ---- */

const listeners = new Set<() => void>();

function readLook(): Look {
  return parseLook(document.documentElement.getAttribute("data-look") ?? "") ?? defaultLook;
}

function applyLook(look: Look) {
  document.documentElement.setAttribute("data-look", look);
  listeners.forEach((l) => l());
}

function onHashChange() {
  const look = parseLook(location.hash);
  if (look && look !== readLook()) applyLook(look);
}

export function subscribeLook(listener: () => void): () => void {
  if (listeners.size === 0) window.addEventListener("hashchange", onHashChange);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("hashchange", onHashChange);
  };
}

export const getLook = readLook;
export const getServerLook = (): Look => defaultLook;

/** Switch looks and reflect it in the URL without adding a history entry. */
export function setLook(look: Look) {
  // Keep history.state: the Next.js router stores its own state there.
  history.replaceState(history.state, "", `#${look}`);
  applyLook(look);
}
