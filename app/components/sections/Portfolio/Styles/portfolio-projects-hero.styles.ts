export const portfolioProjectsHeroStyles = {
  /* ========================================
     SECTION

     MOBILE:
     normal minimum screen height

     DESKTOP:
     fixed to one viewport
  ======================================== */

  section:
    "relative isolate min-h-screen overflow-hidden bg-transparent text-white lg:h-[100svh] lg:min-h-0",

  /* ========================================
     BACKGROUND

     Glossy radial color haze removed.
  ======================================== */

  background:
    "pointer-events-none absolute inset-0",

  /* ========================================
     TOP RAIL
  ======================================== */

  topRailWrap:
    "pointer-events-none absolute left-8 top-8 z-30",

  topRail:
    "mt-5 h-16 border-l border-[#FF9F1C]/70 pl-4",

  topRailMainLine:
    "h-1 w-24 bg-[#FF9F1C]/80 shadow-[0_0_16px_rgba(255,159,28,0.55)]",

  topRailLineLong:
    "mt-3 h-px w-32 bg-white/10",

  topRailLineShort:
    "mt-2 h-px w-20 bg-white/10",

  /* ========================================
     DECORATIVE WEBP LAYER
  ======================================== */

  decorationsLayer:
    "pointer-events-none absolute inset-0 z-[8] hidden overflow-hidden md:block",

  /* ========================================
     CENTER AREA
  ======================================== */

  centerWrap:
    "relative z-20 flex min-h-screen items-center justify-center px-6 py-24 lg:h-full lg:min-h-0 lg:py-12",

  centerInner:
    "relative flex w-full max-w-6xl flex-col items-center",

  /* ========================================
     TITLE WRAPPER
  ======================================== */

  titleWrap:
    "relative flex min-h-[250px] w-full items-center justify-center lg:min-h-[clamp(220px,38vh,340px)]",

  /* ========================================
     TITLE GLOW

     Removed to eliminate the purple
     glossy / foggy haze behind title.
  ======================================== */

  titleGlow:
    "hidden",

  /* ========================================
     BOTTOM RAIL
  ======================================== */

  bottomRailWrap:
    "pointer-events-none absolute bottom-8 left-8 z-30",

  bottomRail:
    "mt-4 flex items-center gap-3",

  bottomDotStrong:
    "h-1.5 w-1.5 rounded-full bg-[#FF2A8A] shadow-[0_0_10px_rgba(255,42,138,0.75)]",

  bottomDotMedium:
    "h-1.5 w-1.5 rounded-full bg-[#FF9F1C]/80",

  bottomDotSoft:
    "h-1.5 w-1.5 rounded-full bg-[#2688FF]/60",

  bottomLine:
    "h-px w-28 bg-white/20",
} as const;