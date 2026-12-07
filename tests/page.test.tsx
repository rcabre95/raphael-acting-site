import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Home from "@/app/page";
import { Image } from "@/components/image";
import { Resume } from "@/components/resume";
import { actor, headshotForLook } from "@/lib/actor";

const html = renderToStaticMarkup(<Home />);

describe("Home page", () => {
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

describe("Resume stats line", () => {
  const base = { credits: {}, training: [], specialSkills: [] };

  it("renders the casting format, with a screen-reader label for height", () => {
    const html = renderToStaticMarkup(
      <Resume
        resume={{ ...base, unionStatus: "Non-union", height: "6'0\"", hair: "Black", eyes: "Brown", voiceType: "Baritone" }}
      />,
    );
    const visible = html
      .replace(/<span class="sr-only">[^<]*<\/span>/g, "")
      .replace(/<[^>]+>/g, "")
      .replace(/&#x27;/g, "'")
      .replace(/&quot;/g, '"');
    expect(visible).toContain(`Non-union·6'0"·Hair: Black·Eyes: Brown·Voice: Baritone`);
    expect(html).toContain('<span class="sr-only">Height: </span>');
  });

  it("skips unset fields and renders no list when none are set", () => {
    const html = renderToStaticMarkup(<Resume resume={{ ...base, eyes: "Brown" }} />);
    expect(html).toContain("Eyes: Brown");
    expect(html).not.toContain("Hair:");
    expect(renderToStaticMarkup(<Resume resume={base} />)).not.toContain('aria-label="Stats"');
  });
});

describe("Real content", () => {
  it("hides empty credit categories", () => {
    expect(html).toContain(">Film/TV</h3>");
    expect(html).not.toContain(">Theatre</h3>");
    expect(html).not.toContain(">Commercial</h3>");
  });

  it("renders credit titles as <cite> (italic)", () => {
    expect(html).toContain("<cite");
    expect(html).toMatch(/<cite[^>]*>Divorce Party<\/cite>/);
  });

  it("never shows a phone number", () => {
    expect(html).not.toContain("tel:");
    expect(actor.representation?.phone).toBeUndefined();
  });

  it("shows representation before the direct email", () => {
    const agency = html.indexOf("bookings@sceagency.com");
    const direct = html.indexOf("hello@raphaelcabrera.com");
    expect(agency).toBeGreaterThan(-1);
    expect(agency).toBeLessThan(direct);
  });

  it("renders only set profile links, Instagram with its handle and platform name", () => {
    expect(html).toContain(
      '<span class="sr-only">Instagram: </span>@itsraphaelcabrera</a>',
    );
    for (const name of ["Actors Access", "Casting Networks", "IMDb"]) {
      expect(html).not.toContain(`>${name}<`);
    }
  });

  it("renders each training entry as course, then 'Instructor (School)', in order", () => {
    const rows = [...html.matchAll(
      /<span class="font-medium">([^<]+)<\/span><span class="text-muted sm:col-span-2">([^<]+)<\/span>/g,
    )].map((m) => `${m[1]} | ${m[2]}`);
    expect(rows).toEqual([
      "Core Acting Program: Level 1 | Joshua Moaney (Acting Studio Chicago)",
      "Core Acting Program: Level 2 | Jennie Moreau (Acting Studio Chicago)",
      "Core Acting Program: Level 3 | Sarafina Vecchio (Acting Studio Chicago)",
      "Core Acting Program: Level 4 | Christy Arington (Acting Studio Chicago)",
      "Beginning Voiceover | Norm Boucher (Acting Studio Chicago)",
    ]);
  });

  it("matches the agency resume: character name, eye color, passport", () => {
    expect(html).toContain("Jack (Supporting)");
    expect(html).toContain("Eyes: Dark Brown");
    expect(html).toContain("Valid US passport");
  });

  it("does not mention playing age", () => {
    expect(html).not.toMatch(/playing age|age range/i);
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
