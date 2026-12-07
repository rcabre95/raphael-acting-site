/**
 * All site content lives here. Edit this file to update the page.
 *
 * Optional fields: leave them out (or set them to undefined) and the page
 * skips them. Nothing renders a "coming soon" placeholder.
 */

import type { Look } from "@/lib/look";

/** All headshots are 2:3 portrait (e.g. 1751×2625); cards crop to 2:3 with object-fit. */
export const headshotAspect = { width: 2, height: 3 } as const;

export type Headshot = {
  /** Path under public/, e.g. "/headshots/commercial.jpg". 2:3 portrait. */
  src: string;
  /** Describe the photo for someone who can't see it: framing, expression, wardrobe. */
  alt: string;
  /** Short look name shown under the photo, e.g. "Commercial" or "Theatrical". */
  label: string;
  /**
   * Tag one headshot per look. The hero card stack shows the tagged pair;
   * untagged headshots appear only in the Headshots grid.
   */
  look?: Look;
};

export type Representation = {
  agency?: string;
  agent?: string;
  email?: string;
  phone?: string;
};

/** Resume groups, in display order. Groups with no credits are not rendered. */
export const creditCategories = ["Film/TV", "Theatre", "Commercial"] as const;
export type CreditCategory = (typeof creditCategories)[number];

export type Credit = {
  /** Title of the work. Rendered as a <cite>, so it displays in italics. */
  project: string;
  role: string;
  /** Production company, theatre, or director, as it should read on the resume. */
  company: string;
};

/** One class or level. Rendered as: course, then "Instructor (School)". */
export type Training = {
  course: string;
  instructor: string;
  school: string;
};

export type Resume = {
  /**
   * Stats line casting expects at the top of a resume, rendered as
   * "Non-union · 6'0" · Hair: Black · Eyes: Brown · Voice: Baritone".
   * Each is optional. Playing age is intentionally not part of the model.
   */
  unionStatus?: string;
  height?: string;
  hair?: string;
  eyes?: string;
  voiceType?: string;
  /** Groups render in the order of `creditCategories`. Empty or missing groups are skipped. */
  credits: Partial<Record<CreditCategory, Credit[]>>;
  training: Training[];
  specialSkills: string[];
};

export type Link = {
  href: string;
  /** Visible link text. Defaults to the platform name, e.g. "IMDb". */
  label?: string;
};

export type Links = {
  actorsAccess?: Link;
  castingNetworks?: Link;
  imdb?: Link;
  instagram?: Link;
};

export type Actor = {
  name: string;
  /** Used in the page title ("<name> · <role>") and, with location, as the hero line. */
  role: string;
  /** Shown after the role: "Actor & Voice Actor · Chicago". */
  location: string;
  /** Canonical production URL. Used for metadata on production deploys. */
  siteUrl: string;
  email: string;
  representation?: Representation;
  /** All looks, shown in the Headshots grid. Tag exactly one per look with `look`. */
  headshots: Headshot[];
  resume: Resume;
  /** Two or three sentences. Also used in the meta description. */
  bio: string;
  links: Links;
  /** A YouTube or Vimeo URL (watch, share, or embed form). Unset hides the section. */
  reelUrl?: string;
  /** A direct audio file URL, e.g. "/vo-demo.mp3" in public/. Unset hides the player. */
  voDemoUrl?: string;
};

export const actor: Actor = {
  name: "Raphael Cabrera",
  role: "Actor & Voice Actor",
  location: "Chicago",
  siteUrl: "https://raphaelcabrera.com",
  email: "hello@raphaelcabrera.com",

  // No agent name or phone: the site never shows a phone number.
  representation: {
    agency: "SCE Agency",
    email: "bookings@sceagency.com",
  },

  headshots: [
    {
      src: "/headshots/commercial.jpg",
      alt: "Raphael Cabrera smiling, in a navy polo against a charcoal backdrop.",
      label: "Commercial",
      look: "commercial",
    },
    {
      src: "/headshots/theatrical.jpg",
      alt: "Raphael Cabrera with a serious expression, in a maroon sweater against a dark green backdrop.",
      label: "Theatrical",
      look: "theatrical",
    },
  ],

  resume: {
    unionStatus: "Non-union",
    height: "6'0\"",
    hair: "Black",
    eyes: "Dark Brown",
    voiceType: "Baritone",
    credits: {
      "Film/TV": [{ project: "Divorce Party", role: "Jack (Supporting)", company: "Yes, And Talent LLC" }],
    },
    training: [
      { course: "Core Acting Program: Level 1", instructor: "Joshua Moaney", school: "Acting Studio Chicago" },
      { course: "Core Acting Program: Level 2", instructor: "Jennie Moreau", school: "Acting Studio Chicago" },
      { course: "Core Acting Program: Level 3", instructor: "Sarafina Vecchio", school: "Acting Studio Chicago" },
      { course: "Core Acting Program: Level 4", instructor: "Christy Arington", school: "Acting Studio Chicago" },
      { course: "Beginning Voiceover", instructor: "Norm Boucher", school: "Acting Studio Chicago" },
    ],
    specialSkills: [
      "Guitar",
      "Bass guitar",
      "Voiceover",
      "Boxing (trained)",
      "Running",
      "Weight training",
      "Certified personal trainer (former)",
      "Food service",
      "Video gaming",
      "Software engineer (professional)",
      "Valid driver's license",
      "Valid US passport",
    ],
  },

  bio: "I'm a Chicago actor and voice actor with a baritone voice and a lot of range between those two headshots. I trained through Acting Studio Chicago's Core Acting Program and its voiceover track. When I'm not on set, I'm playing guitar, lifting weights, or sketching out my next software idea.",

  // Unset profiles are not rendered.
  links: {
    instagram: { href: "https://instagram.com/itsraphaelcabrera", label: "@itsraphaelcabrera" },
  },

  // Unset until real media exists. The Reel / VO section is hidden while both are unset.
  reelUrl: undefined,
  voDemoUrl: undefined,
};

/** The line under the name, also the start of the meta description. */
export const tagline = `${actor.role} · ${actor.location}`;

/** The headshot tagged for a look. Throws (failing the build) if none is tagged. */
export function headshotForLook(look: Look, headshots: Headshot[] = actor.headshots): Headshot {
  const tagged = headshots.filter((h) => h.look === look);
  if (tagged.length !== 1) {
    throw new Error(`Expected exactly one headshot tagged look: "${look}", found ${tagged.length}.`);
  }
  return tagged[0];
}

/** Open Graph image: always the commercial headshot, whatever look is active. */
export const primaryHeadshot = headshotForLook("commercial");
