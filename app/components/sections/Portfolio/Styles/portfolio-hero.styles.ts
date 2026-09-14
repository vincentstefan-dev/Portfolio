export const portfolioHeroStyles = {
  /* ========================================
     SECTION

     MOBILE / TABLET:
     Natural content height.

     DESKTOP:
     Existing desktop height preserved.
  ======================================== */

  section:
    "relative overflow-hidden px-6 py-6 text-white sm:px-10 sm:py-8 lg:min-h-[120vh] lg:px-14",

  /* ========================================
     BACKGROUND
  ======================================== */

  background:
    "pointer-events-none absolute inset-0",

  grid:
    "absolute inset-0 bg-[linear-gradient(rgba(38,136,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(164,92,255,0.045)_1px,transparent_1px)] bg-[size:44px_44px] opacity-[0.16]",

  glowDot:
    "absolute h-3 w-3 rounded-full bg-gradient-to-br from-[#FF9F1C] via-[#FF2A8A] to-[#2688FF] shadow-[0_0_10px_rgba(255,42,138,0.9),0_0_32px_rgba(164,92,255,0.65),0_0_65px_rgba(38,136,255,0.45)]",

  /* ========================================
     LOGO
  ======================================== */

  logoLink:
    "relative z-20 inline-block",

  logoImage:
    "h-16 w-auto object-contain sm:h-20 lg:h-22",

  /* ========================================
     MAIN CONTENT

     MOBILE / TABLET:
     Natural height.

     DESKTOP:
     Existing viewport sizing preserved.
  ======================================== */

  main:
    "relative z-10 mx-auto flex max-w-7xl items-start justify-center pt-10 sm:pt-16 md:items-center md:pt-0 lg:min-h-[calc(100vh-8rem)]",

  /* ========================================
     MAIN HERO LAYOUT
  ======================================== */

  layout:
    "grid w-full items-center gap-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-10 xl:gap-14",

  textBlock:
    "min-w-0 w-full max-w-[680px] text-left",

  /* ========================================
     HERO TITLE
  ======================================== */

  title:
    "neon-sign w-full text-[44px] uppercase leading-[0.94] tracking-[-0.035em] sm:text-[56px] md:text-[64px] lg:text-[clamp(56px,4.2vw,74px)] xl:text-[clamp(62px,4.25vw,80px)]",

  /* ========================================
     INTRODUCTION
  ======================================== */

  introWrap:
    "mt-6 flex items-start gap-4 sm:mt-8 sm:gap-6",

  introLine:
    "relative mt-1 h-16 w-px bg-[#A45CFF] shadow-[0_0_16px_rgba(164,92,255,0.8)] sm:h-20",

  introStar:
    "absolute -left-2.5 -top-7 text-2xl text-[#FF9F1C] drop-shadow-[0_0_12px_rgba(255,159,28,0.9)]",

  introText:
    "max-w-md text-base leading-7 text-white/85 sm:text-lg",

  /* ========================================
     CTA BUTTONS
  ======================================== */

  ctaWrap:
    "mt-8 flex flex-col justify-start gap-4 sm:mt-9 sm:flex-row",

  primaryCta:
    "inline-flex h-14 w-full items-center justify-center gap-5 rounded-full border border-[#FF2A8A]/80 bg-[#FF2A8A]/5 px-7 text-xs font-bold uppercase tracking-[0.22em] text-[#FF7DB8] shadow-[0_0_18px_rgba(255,42,138,0.5),inset_0_0_18px_rgba(255,42,138,0.08)] transition hover:bg-[#FF2A8A]/15 hover:text-white sm:w-auto sm:px-9 sm:text-sm",

  secondaryCta:
    "inline-flex h-14 w-full items-center justify-center gap-5 rounded-full border border-[#2688FF]/55 bg-[#2688FF]/5 px-7 text-xs font-bold uppercase tracking-[0.22em] text-[#8FC1FF] shadow-[0_0_16px_rgba(38,136,255,0.3)] transition hover:border-[#2688FF] hover:bg-[#2688FF]/15 hover:text-white sm:w-auto sm:px-9 sm:text-sm",

  ctaIcon:
    "h-5 w-5",

  aboutIcon:
    "h-4 w-4 text-[#2688FF]",
} as const;