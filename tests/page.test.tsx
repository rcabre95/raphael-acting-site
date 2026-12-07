import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Home from "@/app/page";
import { Image } from "@/components/image";
import { Resume } from "@/components/resume";
import { actor, headshotForLook } from "@/lib/actor";

describe("Home page", () => {
  const html = renderToStaticMarkup(<Home />);

  it("has exactly one h1, the actor's name", () => {
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
    expect(html).toMatch(new RegExp(`<h1[^>]*>${actor.name}</h1>`));
  });

  it("omits the reel/VO section while the seed data leaves both unset", () => {
    expect(actor.reelUrl).toBeUndefined();
    expect(actor.voDemoUrl).toBeUndefined();
    expect(html).not.toContain('id="reel"');
    expect(html).not.toMatch(/coming soon/i);
  });

  it("gives every headshot a non-empty alt", () => {
    for (const shot of actor.headshots) expect(shot.alt.trim()).not.toBe("");
  });
});

describe("Image wrapper", () => {
  it("throws on empty alt without decorative", () => {
    expect(() =>
      renderToStaticMarkup(<Image src="/x.jpg" alt="" width={10} height={10} />),
    ).toThrow(/empty alt/);
  });

  it("throws on missing alt", () => {
    /* eslint-disable jsx-a11y/alt-text -- alt intentionally missing to test the runtime guard. */
    // @ts-expect-error: alt is required; this simulates untyped input.
    const render = () => renderToStaticMarkup(<Image src="/x.jpg" width={10} height={10} />);
    /* eslint-enable jsx-a11y/alt-text */
    expect(render).toThrow(/missing alt/);
  });

  it("allows empty alt when marked decorative", () => {
    const html = renderToStaticMarkup(<Image src="/x.jpg" alt="" decorative width={10} height={10} />);
    expect(html).toContain('alt=""');
  });
});

describe("Resume header", () => {
  const base = { credits: {}, training: [], specialSkills: [] };

  it("renders only the fields that are set", () => {
    const html = renderToStaticMarkup(<Resume resume={{ ...base, unionStatus: "SAG-AFTRA", eyes: "Brown" }} />);
    expect(html).toContain("<dt class=\"label\">Union</dt><dd>SAG-AFTRA</dd>");
    expect(html).toContain("<dd>Brown</dd>");
    expect(html).not.toContain(">Height<");
    expect(html).not.toContain(">Hair<");
  });

  it("renders no list when none are set", () => {
    expect(renderToStaticMarkup(<Resume resume={base} />)).not.toContain("<dl");
  });
});

describe("headshotForLook", () => {
  it("returns the tagged headshot", () => {
    expect(headshotForLook("theatrical").look).toBe("theatrical");
  });

  it("throws when a look has no tagged headshot (fails the build)", () => {
    expect(() => headshotForLook("theatrical", [{ src: "/a.jpg", alt: "a", label: "A" }])).toThrow(
      /exactly one/,
    );
  });
});
