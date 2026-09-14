export const portfolioLogoStyles = {
  /* ========================================
     SECTION

     Desktop is exactly one viewport.
     The composition itself keeps its
     original proportions.
  ======================================== */

  section:
    "relative flex w-full items-center justify-center overflow-hidden px-6 py-16 text-[#F3F8FF] sm:px-10 sm:py-20 lg:h-[100svh] lg:min-h-0 lg:px-14 lg:py-0",

  /* ========================================
     DECORATIVE IMAGE
  ======================================== */

  decorativeImageWrap:
    "pointer-events-none absolute left-[30%] top-[8%] z-[5] hidden w-[58px] md:block lg:w-[72px] xl:w-[88px]",

  decorativeImage:
    "block h-auto w-full select-none object-contain",

  /* ========================================
     MAIN GRID

     IMPORTANT:
     All original dimensions are preserved.

     On shorter desktop screens we scale
     the WHOLE composition uniformly instead
     of shrinking every element separately.
  ======================================== */

  grid:
    "relative z-10 grid w-full max-w-7xl origin-center items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:transition-transform lg:duration-300 [@media(min-width:1024px)_and_(max-height:950px)]:scale-[0.92] [@media(min-width:1024px)_and_(max-height:850px)]:scale-[0.84] [@media(min-width:1024px)_and_(max-height:760px)]:scale-[0.76] [@media(min-width:1024px)_and_(max-height:680px)]:scale-[0.68]",

  /* ========================================
     LEFT TEXT COLUMN
  ======================================== */

  textColumn:
    "relative z-10 max-w-xl text-left",

  /* ========================================
     LEFT DECORATIVE RAIL
  ======================================== */

  leftDecorLine:
    "pointer-events-none absolute -left-8 top-0 hidden h-full w-px bg-[#A45CFF]/20 shadow-[0_0_18px_rgba(164,92,255,0.3)] md:block",

  leftDecorDotTop:
    "pointer-events-none absolute -left-[2.15rem] top-0 hidden h-2 w-2 rounded-full bg-[#FF9F1C] shadow-[0_0_14px_rgba(255,159,28,0.75)] md:block",

  leftDecorDotMiddle:
    "pointer-events-none absolute -left-[2.15rem] top-[36%] hidden h-2 w-2 rounded-full bg-[#FF2A8A]/80 shadow-[0_0_12px_rgba(255,42,138,0.55)] md:block",

  leftDecorDotBottom:
    "pointer-events-none absolute -left-[2.15rem] bottom-0 hidden h-2 w-2 rounded-full bg-[#2688FF]/60 md:block",

  /* ========================================
     KICKER
  ======================================== */

  kickerRow:
    "mb-4 flex items-center gap-4 lg:mb-5",

  kicker:
    "font-mono text-xs font-bold uppercase tracking-[0.42em] text-[#FF9F1C] drop-shadow-[0_0_14px_rgba(255,159,28,0.45)]",

  kickerLine:
    "hidden h-px w-20 bg-[#FF9F1C]/35 shadow-[0_0_12px_rgba(255,159,28,0.25)] sm:block",

  /* ========================================
     TITLE
  ======================================== */

  title:
    "neon-sign font-mono text-[58px] font-medium uppercase leading-none tracking-[-0.08em] !text-[#A45CFF] drop-shadow-[0_0_18px_rgba(164,92,255,0.6)] sm:text-[82px] md:text-[96px] lg:text-[112px]",

  titleLetter:
    "inline-block mr-[0.045em]",

  /* ========================================
     TITLE DIVIDER
  ======================================== */

  titleDivider:
    "mt-6 flex items-center gap-4 lg:mt-8",

  titleDividerLine:
    "h-px w-32 bg-[#FF2A8A]/50 shadow-[0_0_18px_rgba(255,42,138,0.4)] sm:w-40",

  titleDividerDot:
    "h-1.5 w-1.5 rounded-full bg-[#31E626] shadow-[0_0_12px_rgba(49,230,38,0.7)]",

  /* ========================================
     TAGS
  ======================================== */

  tags:
    "mt-6 flex flex-wrap gap-2 lg:mt-8",

  miniTag:
    "rounded-full border border-[#2688FF]/30 bg-[#2688FF]/5 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-white/85 shadow-[0_0_14px_rgba(38,136,255,0.1)]",

  /* ========================================
     PARAGRAPH ONE
  ======================================== */

  paragraph:
    "mt-6 text-base font-medium leading-7 text-[#F3F8FF]/80 sm:text-lg lg:mt-8",

  /* ========================================
     PARAGRAPH TWO
  ======================================== */

  paragraphSecond:
    "mt-5 text-base font-medium leading-7 text-[#F3F8FF]/80 sm:text-lg",

  /* ========================================
     CORE MESSAGE BOX
  ======================================== */

  coreBox:
    "mt-7 rounded-2xl border border-[#A45CFF]/20 bg-[#05070A]/35 p-5 shadow-[0_0_26px_rgba(164,92,255,0.12),inset_0_0_18px_rgba(255,42,138,0.03)] backdrop-blur-md lg:mt-8",

  coreKicker:
    "mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.32em] text-[#FF2A8A] drop-shadow-[0_0_10px_rgba(255,42,138,0.45)]",

  coreText:
    "text-base font-medium leading-7 text-[#F3F8FF]/80 sm:text-lg",

  /* ========================================
     RIGHT LOGO COLUMN
  ======================================== */

  logoColumn:
    "relative z-10 flex w-full flex-col items-center justify-center text-center",

  /* ========================================
     ROTATING LOGO

     ORIGINAL SIZE PRESERVED
  ======================================== */

  logoFrame:
    "relative flex h-[15rem] w-full max-w-[21rem] shrink-0 items-center justify-center overflow-visible sm:h-[22rem] sm:max-w-[32rem] lg:h-[34rem] lg:max-w-[48rem]",

  logoImage:
    "block h-full w-full object-contain drop-shadow-[0_0_32px_rgba(164,92,255,0.45)] lg:drop-shadow-[0_0_42px_rgba(255,42,138,0.35)]",

  /* ========================================
     WORDMARK

     ORIGINAL SIZE PRESERVED
  ======================================== */

  wordmarkFrame:
    "mt-0 flex h-[7rem] w-full max-w-[23rem] shrink-0 items-center justify-center overflow-visible sm:h-[10rem] sm:max-w-[36rem] lg:mt-2 lg:h-[20rem] lg:max-w-[72rem]",

  wordmarkImage:
    "block h-full w-full scale-100 object-contain drop-shadow-[0_0_28px_rgba(38,136,255,0.4)] sm:scale-110 lg:scale-125 lg:drop-shadow-[0_0_42px_rgba(164,92,255,0.5)]",
} as const;