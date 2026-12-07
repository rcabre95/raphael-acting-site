import NextImage, { type ImageProps as NextImageProps } from "next/image";

export type ImageProps = Omit<NextImageProps, "alt"> & {
  /**
   * Required. Describe what the image shows for someone who can't see it.
   * Pass an empty string only for purely decorative images, and say so with
   * `decorative` so the intent is explicit in review.
   */
  alt: string;
  decorative?: boolean;
};

/**
 * Use this instead of next/image directly so alt text is always considered.
 *
 * Same pattern as the work site. TypeScript enforces that `alt` is a string,
 * but an empty string (e.g. a blank `alt` in lib/actor.ts) still type-checks,
 * so this also checks at render time: a missing alt, or an empty alt without
 * `decorative`, throws and fails the static build.
 */
export function Image({ alt, decorative = false, ...props }: ImageProps) {
  const src = typeof props.src === "string" ? props.src : "(imported image)";
  if (typeof alt !== "string") {
    throw new Error(`Image ${src} is missing alt text.`);
  }
  if (alt.trim() === "" && !decorative) {
    throw new Error(
      `Image ${src} has empty alt text. Describe the image, or pass decorative if it conveys nothing.`,
    );
  }
  return <NextImage alt={decorative ? "" : alt} {...props} />;
}
