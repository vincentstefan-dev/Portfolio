export const portfolioExplanationStyles = {
  /* ========================================
     SECTION

     MOBILE:
     Natural content height.

     DESKTOP:
     Full viewport behavior preserved.
  ======================================== */

  section:
    "relative isolate overflow-hidden px-6 py-12 text-white sm:px-10 lg:min-h-[100svh] lg:px-16 lg:py-12 xl:px-20",

  /* ========================================
     DECORATIVE ASSETS
  ======================================== */

  decorations:
    "pointer-events-none absolute inset-0 z-[30] hidden overflow-hidden md:block",

  /* ========================================
     LEFT RAIL
  ======================================== */

  rail:
    "absolute left-5 top-1/2 z-40 hidden h-[58%] w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-[#A45CFF]/45 to-transparent lg:block",

  railDotTop:
    "absolute -left-[4px] top-0 h-[9px] w-[9px] rounded-full bg-[#FF2A8A] shadow-[0_0_12px_rgba(255,42,138,0.7)]",

  railDotBottom:
    "absolute -bottom-[4px] -left-[4px] h-[9px] w-[9px] rounded-full bg-[#2688FF] shadow-[0_0_12px_rgba(38,136,255,0.7)]",

  railDots:
    "absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col gap-4",

  railDotOne:
    "h-1.5 w-1.5 rounded-full bg-[#FF2A8A]",

  railDotTwo:
    "h-1.5 w-1.5 rounded-full bg-[#FFD22E]",

  railDotThree:
    "h-1.5 w-1.5 rounded-full bg-[#31E626]",

  railDotFour:
    "h-1.5 w-1.5 rounded-full bg-[#2688FF]",

  /* ========================================
     INNER CONTENT

     MOBILE:
     Natural content height.

     DESKTOP:
     Original vertical centering preserved.
  ======================================== */

  inner:
    "relative z-20 mx-auto flex w-full max-w-7xl items-center lg:min-h-[calc(100svh-6rem)]",

  /* ========================================
     GRID
  ======================================== */

  grid:
    "grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(260px,0.65fr)] lg:gap-16 xl:gap-24",

  /* ========================================
     TITLE AREA
  ======================================== */

  titleWrap:
    "relative min-w-0",

  kicker:
    "mb-5 text-xs font-black uppercase tracking-[0.36em] text-white/55 sm:text-sm",

  title:
    "relative max-w-[900px] text-[clamp(2.7rem,7vw,7.3rem)] uppercase leading-[0.88] tracking-[-0.045em]",

  titleLetter:
    "inline-block",

  titleLineOne:
    "block",

  titleLineTwo:
    "mt-2 block",

  titleLineThree:
    "mt-2 block",

  /* ========================================
     RIGHT-SIDE INDEX
  ======================================== */

  listWrap:
    "relative mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-end",

  listGlow:
    "pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A45CFF]/10 blur-[70px]",

  list:
    "relative z-10 space-y-5",

  /* ========================================
     STATIC LIST ITEMS

     No hover movement.
     No hover color change.
     No hover border change.
     No transition animation.
  ======================================== */

  listItem:
    "flex items-center gap-4 border-b border-white/10 pb-5 text-sm font-bold uppercase tracking-[0.18em] text-white/80 sm:text-base",

  listDot:
    "h-2.5 w-2.5 shrink-0 rounded-full shadow-[0_0_10px_currentColor]",
} as const;