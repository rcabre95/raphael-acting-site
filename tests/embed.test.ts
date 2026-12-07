import { describe, expect, it } from "vitest";
import { toEmbedUrl } from "@/lib/embed";

describe("toEmbedUrl", () => {
  it.each([
    ["https://www.youtube.com/watch?v=dQw4w9WgXcQ", "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"],
    ["https://youtu.be/dQw4w9WgXcQ?si=abc", "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"],
    ["https://m.youtube.com/shorts/dQw4w9WgXcQ", "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"],
    ["https://www.youtube.com/embed/dQw4w9WgXcQ", "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"],
    ["https://vimeo.com/123456789", "https://player.vimeo.com/video/123456789?dnt=1"],
    ["https://vimeo.com/123456789/abcdef1234", "https://player.vimeo.com/video/123456789?dnt=1&h=abcdef1234"],
    ["https://player.vimeo.com/video/123456789?h=abc", "https://player.vimeo.com/video/123456789?dnt=1&h=abc"],
  ])("%s", (input, expected) => {
    expect(toEmbedUrl(input)).toBe(expected);
  });

  it.each(["not a url", "https://example.com/reel.mp4", "https://vimeo.com/channels/staffpicks"])(
    "throws on %s",
    (input) => {
      expect(() => toEmbedUrl(input)).toThrow();
    },
  );
});
