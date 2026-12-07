import type { ReactNode } from "react";

/** A labelled page section: the h2 names the landmark for screen readers. */
export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="border-t border-rule py-14 sm:py-20">
      <h2 id={headingId} className="mb-8 text-h2">
        {title}
      </h2>
      {children}
    </section>
  );
}
