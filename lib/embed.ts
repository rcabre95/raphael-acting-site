/**
 * Turn a YouTube or Vimeo URL, in any of the forms people paste, into an
 * embeddable player URL. Throws on anything else so a bad reelUrl fails the
 * build instead of shipping a broken player.
 */
export function toEmbedUrl(input: string): string {
  let url: URL;
  try {
    url = new URL(input);
  } catch {
    throw new Error(`reelUrl "${input}" is not a valid URL.`);
  }
  const host = url.hostname.replace(/^(www\.|m\.)/, "");
  const parts = url.pathname.split("/").filter(Boolean);

  // YouTube: watch?v=ID, youtu.be/ID, /embed/ID, /shorts/ID, /live/ID
  let youtubeId: string | null = null;
  if (host === "youtu.be") youtubeId = parts[0] ?? null;
  if (host === "youtube.com" || host === "youtube-nocookie.com") {
    youtubeId =
      parts[0] === "watch"
        ? url.searchParams.get("v")
        : ["embed", "shorts", "live"].includes(parts[0] ?? "")
          ? (parts[1] ?? null)
          : null;
  }
  if (youtubeId && /^[\w-]{6,}$/.test(youtubeId)) {
    return `https://www.youtube-nocookie.com/embed/${youtubeId}`;
  }

  // Vimeo: vimeo.com/ID, vimeo.com/ID/HASH (unlisted), player.vimeo.com/video/ID?h=HASH
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const rest = host === "player.vimeo.com" && parts[0] === "video" ? parts.slice(1) : parts;
    const [id, hash] = rest;
    if (id && /^\d+$/.test(id)) {
      const h = url.searchParams.get("h") ?? hash;
      const params = new URLSearchParams({ dnt: "1" });
      if (h) params.set("h", h);
      return `https://player.vimeo.com/video/${id}?${params}`;
    }
  }

  throw new Error(`reelUrl "${input}" is not a recognized YouTube or Vimeo URL.`);
}
