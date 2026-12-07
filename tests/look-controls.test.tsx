// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LookControls } from "@/components/look-controls";
import { headshotForLook } from "@/lib/actor";
import { lookInitScript } from "@/lib/look";

const css = readFileSync(resolve(process.cwd(), "app/globals.css"), "utf8");

/** The real selector list from globals.css that puts a card in front. */
const frontSelector = (() => {
  const match = css.match(/([^{}]*)\{\s*z-index:\s*1;\s*transform:\s*none;/);
  if (!match) throw new Error("front-card rule not found in globals.css");
  return match[1].replace(/\/\*[\s\S]*?\*\//g, "").trim();
})();

const headshots = {
  commercial: headshotForLook("commercial"),
  theatrical: headshotForLook("theatrical"),
};

function frontCard() {
  const fronts = [...document.querySelectorAll(".stack-card")].filter((el) =>
    el.matches(frontSelector),
  );
  expect(fronts).toHaveLength(1);
  return fronts[0].getAttribute("data-card");
}

const pressed = (name: string) =>
  screen.getByRole("button", { name }).getAttribute("aria-pressed");

beforeEach(() => {
  history.replaceState(null, "", "/");
  new Function(lookInitScript)(); // what the <head> script does on a real load
});

afterEach(() => {
  cleanup();
  document.documentElement.removeAttribute("data-look");
});

describe("LookControls", () => {
  it("defaults to commercial: commercial pressed and in front", () => {
    render(<LookControls headshots={headshots} />);
    expect(pressed("Commercial")).toBe("true");
    expect(pressed("Theatrical")).toBe("false");
    expect(frontCard()).toBe("commercial");
  });

  it("toggle swaps the active card, updates the hash, and keeps focus", () => {
    render(<LookControls headshots={headshots} />);
    const theatrical = screen.getByRole("button", { name: "Theatrical" });
    const lengthBefore = history.length;
    theatrical.focus();
    fireEvent.click(theatrical);

    expect(pressed("Theatrical")).toBe("true");
    expect(pressed("Commercial")).toBe("false");
    expect(frontCard()).toBe("theatrical");
    expect(location.hash).toBe("#theatrical");
    expect(history.length).toBe(lengthBefore); // replaceState, no new entry
    expect(document.activeElement).toBe(theatrical);
  });

  it("back card is a named button that swaps and hands focus to the new back card", () => {
    render(<LookControls headshots={headshots} />);
    fireEvent.click(screen.getByRole("button", { name: "Show theatrical headshot" }));

    expect(frontCard()).toBe("theatrical");
    expect(pressed("Theatrical")).toBe("true");
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Show commercial headshot" }),
    );
  });

  it("follows hashchange for the two looks and ignores other hashes", async () => {
    render(<LookControls headshots={headshots} />);

    await act(async () => {
      location.hash = "#theatrical";
      await new Promise((r) => window.addEventListener("hashchange", r, { once: true }));
    });
    expect(pressed("Theatrical")).toBe("true");

    await act(async () => {
      location.hash = "#main"; // skip link
      await new Promise((r) => window.addEventListener("hashchange", r, { once: true }));
    });
    expect(pressed("Theatrical")).toBe("true");
    expect(frontCard()).toBe("theatrical");
  });

  it("starts in the theatrical look when loaded with #theatrical", () => {
    history.replaceState(null, "", "/#theatrical");
    new Function(lookInitScript)();
    render(<LookControls headshots={headshots} />);
    expect(pressed("Theatrical")).toBe("true");
    expect(frontCard()).toBe("theatrical");
  });

  it("without JS (no data-look) commercial is in front and controls are hidden by CSS", () => {
    document.documentElement.removeAttribute("data-look");
    render(<LookControls headshots={headshots} />);
    expect(frontCard()).toBe("commercial");
    expect(css).toMatch(/:root:not\(\[data-look\]\) \.js-only\s*\{\s*display: none;/);
    expect(css).toMatch(/:root:not\(\[data-look\]\) \.stack-show,/);
  });
});

describe("reduced motion", () => {
  it("globals.css drops all transitions (palette and card swap) under prefers-reduced-motion", () => {
    const block = css.match(/@media \(prefers-reduced-motion: reduce\)\s*\{([\s\S]*?\})\s*\}/);
    expect(block?.[1]).toMatch(/:root,\s*\*,[\s\S]*transition: none !important;/);
  });

  it("the palette and card swap transitions are ~200ms otherwise", () => {
    expect(css).toMatch(/--bg 200ms/);
    expect(css).toMatch(/\.stack-card \{[\s\S]*?transform 200ms/);
  });

  it("toggle buttons opt out of their color transition", () => {
    render(<LookControls headshots={headshots} />);
    expect(screen.getByRole("button", { name: "Commercial" }).className).toContain(
      "motion-reduce:transition-none",
    );
  });
});

describe("HomeLink", () => {
  it("keeps the active look in the home link", async () => {
    const { HomeLink } = await import("@/components/home-link");
    render(<HomeLink>Home</HomeLink>);
    expect(screen.getByRole("link", { name: "Home" }).getAttribute("href")).toBe("/");
    render(<LookControls headshots={headshots} />);
    fireEvent.click(screen.getByRole("button", { name: "Theatrical" }));
    expect(screen.getByRole("link", { name: "Home" }).getAttribute("href")).toBe("/#theatrical");
  });
});
