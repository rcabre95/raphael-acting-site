import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Media } from "@/components/media";

describe("Media (reel + VO demo)", () => {
  it("renders nothing when neither reelUrl nor voDemoUrl is set", () => {
    expect(renderToStaticMarkup(<Media />)).toBe("");
    expect(renderToStaticMarkup(<Media reelUrl="" voDemoUrl="" />)).toBe("");
  });

  it("renders only the reel when only reelUrl is set", () => {
    const html = renderToStaticMarkup(<Media reelUrl="https://vimeo.com/123456789" />);
    expect(html).toContain("<iframe");
    expect(html).toContain('loading="lazy"');
    expect(html).toContain(">Reel</h2>");
    expect(html).not.toContain("<audio");
  });

  it("renders only the audio player when only voDemoUrl is set", () => {
    const html = renderToStaticMarkup(<Media voDemoUrl="/vo-demo.mp3" />);
    expect(html).toContain("<audio");
    expect(html).toContain(">VO Demo</h2>");
    expect(html).not.toContain("<iframe");
  });

  it("renders both with a combined heading when both are set", () => {
    const html = renderToStaticMarkup(
      <Media reelUrl="https://youtu.be/dQw4w9WgXcQ" voDemoUrl="/vo-demo.mp3" />,
    );
    expect(html).toContain("<iframe");
    expect(html).toContain("<audio");
    expect(html).toContain("Reel &amp; VO Demo");
  });
});
