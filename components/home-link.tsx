"use client";

import { useLook } from "@/components/look-controls";
import { defaultLook } from "@/lib/look";

/**
 * Link to the home page that keeps the active look: "/" for the default
 * (commercial), "/#theatrical" otherwise. Server HTML and no-JS use "/".
 */
export function HomeLink({ children, className }: { children: React.ReactNode; className?: string }) {
  const look = useLook();
  return (
    <a href={look === defaultLook ? "/" : `/#${look}`} className={className}>
      {children}
    </a>
  );
}
