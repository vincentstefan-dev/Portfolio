"use client";

import { useEffect, useRef } from "react";
import ascii from "./asciiArt.module.css";

const starFrames = [
  "    .    \n    :    \n .--*--. \n    :    \n    .    ",
  "    +    \n  \\ | /  \n -- @ -- \n  / | \\  \n    +    ",
  "    .    \n   \\|/   \n .--+--. \n   /|\\   \n    .    ",
];

export function AsciiArt({ frames, className }: { frames: readonly string[]; className: string }) {
  return (
    <span className={`${ascii.art} ${className}`} aria-hidden="true" data-process-motion>
      {frames.map((frame, index) => (
        <span key={index} className={ascii.frame}>{frame}</span>
      ))}
    </span>
  );
}

export function AsciiLine({ className }: { className: string }) {
  return (
    <span className={`${ascii.line} ${className}`} aria-hidden="true" data-process-motion>
      <span>{"--->  ".repeat(48)}</span>
    </span>
  );
}

export function AsciiStar({ className = "" }: { className?: string }) {
  return <AsciiArt frames={starFrames} className={className} />;
}

export function useAsciiPlayback<T extends HTMLElement = HTMLElement>(revision = 0) {
  const sectionRef = useRef<T>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        target.toggleAttribute("data-in-view", isIntersecting);
      }
    });
    section.querySelectorAll("[data-process-motion]").forEach((art) => observer.observe(art));

    function syncTabVisibility() {
      section?.toggleAttribute("data-process-hidden", document.hidden);
    }

    syncTabVisibility();
    document.addEventListener("visibilitychange", syncTabVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncTabVisibility);
    };
  }, [revision]);

  return sectionRef;
}
