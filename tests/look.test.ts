// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { lookInitScript, otherLook, parseLook } from "@/lib/look";

describe("parseLook", () => {
  it.each([
    ["#commercial", "commercial"],
    ["#theatrical", "theatrical"],
    ["theatrical", "theatrical"],
  ])("valid: %s -> %s", (hash, look) => {
    expect(parseLook(hash)).toBe(look);
  });

  it.each([
    ["", "empty"],
    ["#", "bare #"],
    ["#main", "skip link target"],
    ["#resume", "section anchor"],
    ["#Theatrical", "wrong case"],
    ["#theatrical-extra", "suffix"],
    ["#voice", "unknown look"],
  ])("invalid: %s (%s) -> null", (hash) => {
    expect(parseLook(hash)).toBeNull();
  });

  it("otherLook flips", () => {
    expect(otherLook("commercial")).toBe("theatrical");
    expect(otherLook("theatrical")).toBe("commercial");
  });
});

describe("inline init script (runs before first paint)", () => {
  afterEach(() => {
    document.documentElement.removeAttribute("data-look");
    history.replaceState(null, "", "/");
  });

  it.each(["", "#commercial", "#theatrical", "#main", "#resume", "#bogus"])(
    "agrees with parseLook for hash %j",
    (hash) => {
      history.replaceState(null, "", `/${hash}`);
      new Function(lookInitScript)();
      expect(document.documentElement.getAttribute("data-look")).toBe(
        parseLook(hash) ?? "commercial",
      );
    },
  );
});
