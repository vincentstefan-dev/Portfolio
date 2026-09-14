export const portfolioProjectsShowcaseStyles = {
  /* ========================================
     SECTION
  ======================================== */

  section:
    "relative isolate min-h-screen overflow-hidden bg-transparent text-white",

  /* ========================================
     BACKGROUND

     Removed the pink / blue / purple
     radial-gradient haze so the section
     stays flat and transparent.
  ======================================== */

  background:
    "pointer-events-none absolute inset-0",
} as const;