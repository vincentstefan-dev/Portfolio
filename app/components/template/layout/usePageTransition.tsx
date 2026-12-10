"use client";

import { useEffect, useState } from "react";

export function usePageTransition() {
  const [isBlurred, setIsBlurred] = useState(true);

  useEffect(() => {
    let frame = 0;
    let timeout = 0;

    function cancelTransition() {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    }

    function revealPage() {
      cancelTransition();
      frame = window.requestAnimationFrame(() => {
        frame = window.requestAnimationFrame(() => {
          timeout = window.setTimeout(() => setIsBlurred(false), 50);
        });
      });
    }

    function handlePageShow(event: PageTransitionEvent) {
      if (event.persisted) {
        setIsBlurred(true);
        revealPage();
      }
    }

    revealPage();
    window.addEventListener("pageshow", handlePageShow);
    return () => {
      cancelTransition();
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, []);

  return isBlurred;
}
