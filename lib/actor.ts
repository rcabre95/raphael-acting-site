/**
 * All site content lives here. Edit this file to update the page.
 *
 * Optional fields: leave them out (or set them to undefined) and the page
 * skips them. Nothing renders a "coming soon" placeholder.
 *
 * PLACEHOLDER values are marked. Search this file for "PLACEHOLDER" before launch.
 */

export type Headshot = {
  /** Path under public/, e.g. "/headshots/commercial.jpg". 4:5 portrait crop. */
  src: string;
  /** Describe the photo for someone who can't see it: framing, expression, wardrobe. */
  alt: string;
  /** Short look name shown under the photo, e.g. "Commercial" or "Theatrical". */
  label: string;
};

export type Representation = {
  agency?: string;
  agent?: string;
  email?: string;
  phone?: string;
};

export const creditCategories = ["Film", "TV", "Theatre", "Commercial"] as const;
export type CreditCategory = (typeof creditCategories)[number];

export type Credit = {
  project: string;
  role: string;
  /** Production company, theatre, or director, as it should read on the resume. */
  company: string;
};

export type Training = {
  /** School, studio, or program. */
  school: string;
  /** What was studied, levels completed, or the instructor. */
  detail: string;
};

export type Resume = {
  /** Groups render in the order of `creditCategories`. Empty or missing groups are skipped. */
  credits: Partial<Record<CreditCategory, Credit[]>>;
  training: Training[];
  specialSkills: string[];
};

export type Links = {
  actorsAccess?: string;
  castingNetworks?: string;
  imdb?: string;
  instagram?: string;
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
  /** The first headshot is the primary one: hero image and Open Graph image. */
  headshots: [Headshot, ...Headshot[]];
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

  // PLACEHOLDER: all representation values.
  representation: {
    agency: "Placeholder Talent Agency",
    agent: "Agent Name",
    email: "agent@example.com",
    phone: "(312) 555-0100",
  },

  // PLACEHOLDER: images in public/headshots/ and their alt text.
  headshots: [
    {
      src: "/headshots/commercial.jpg",
      alt: "PLACEHOLDER: Raphael Cabrera smiling at the camera, light blue shirt, neutral background.",
      label: "Commercial",
    },
    {
      src: "/headshots/theatrical.jpg",
      alt: "PLACEHOLDER: Raphael Cabrera with a serious expression, dark jacket, low-key lighting.",
      label: "Theatrical",
    },
    {
      src: "/headshots/voice.jpg",
      alt: "PLACEHOLDER: Raphael Cabrera in a studio setting, relaxed half smile.",
      label: "Voice / Character",
    },
  ],

  // PLACEHOLDER: every credit, training entry, and skill.
  resume: {
    credits: {
      Film: [
        { project: "Placeholder Feature", role: "Supporting", company: "Dir. Jane Director" },
        { project: "Placeholder Short", role: "Lead", company: "Dir. John Director" },
      ],
      TV: [{ project: "Placeholder Series", role: "Co-Star", company: "Network / Studio" }],
      Theatre: [
        { project: "Placeholder Play", role: "Character Name", company: "Placeholder Theatre Co." },
        { project: "Another Play", role: "Ensemble", company: "Storefront Theatre" },
      ],
      Commercial: [{ project: "Placeholder Brand", role: "Principal", company: "Placeholder Agency" }],
    },
    training: [
      { school: "Placeholder Acting Studio", detail: "On-Camera Technique, Levels 1–3" },
      { school: "Placeholder Improv Theater", detail: "Improv Program, Levels A–E" },
      { school: "Placeholder Voice Studio", detail: "Commercial & Animation VO" },
    ],
    specialSkills: ["Placeholder skill", "Bilingual (placeholder)", "Dialects (placeholder)"],
  },

  // PLACEHOLDER
  bio: "Placeholder bio. Raphael is a Chicago-based actor and voice actor working in film, theatre, and commercial. Replace this with two or three sentences in your own voice.",

  // PLACEHOLDER: set the ones you have; remove the rest.
  links: {
    actorsAccess: "https://resumes.actorsaccess.com/placeholder",
    castingNetworks: "https://app.castingnetworks.com/talent/public-profile/placeholder",
    imdb: undefined,
    instagram: "https://www.instagram.com/placeholder",
  },

  // Unset until real media exists. The Reel / VO section is hidden while both are unset.
  reelUrl: undefined,
  voDemoUrl: undefined,
};

/** The line under the name, also the start of the meta description. */
export const tagline = `${actor.role} · ${actor.location}`;

/** The primary headshot: hero image and Open Graph image. */
export const primaryHeadshot = actor.headshots[0];
