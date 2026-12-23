"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// "/" already is home, and Holocards draws the same logo in its own header.
const HIDDEN_ON = new Set(["/", "/personalprojects/holocards"]);

/** Top-left logo that returns home. It scrolls away with the page so it never covers content. */
export default function SiteLogo() {
  if (HIDDEN_ON.has(usePathname())) return null;

  return (
    <Link
      href="/"
      aria-label="Koyote home"
      className="absolute left-4 top-4 z-[210] flex min-h-11 w-20 items-center transition-transform duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:left-6 sm:top-5 sm:w-24"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logos/home.webp" alt="" width={320} height={172} className="h-auto w-full" />
    </Link>
  );
}
