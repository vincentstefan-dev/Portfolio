export const portfolioDescriptionStyles = {
  /* ========================================
     SECTION

     MOBILE:
     normal flowing height

     DESKTOP:
     fixed to one viewport
  ======================================== */

  section:
    "relative overflow-hidden bg-transparent px-6 py-14 text-[#F3F8FF] sm:px-10 sm:py-20 lg:h-[100svh] lg:min-h-0 lg:px-16 lg:py-8 xl:py-10",

  /* ========================================
     INNER
  ======================================== */

  inner:
    "relative z-10 mx-auto max-w-7xl lg:h-[calc(100svh-4rem)] lg:min-h-0 xl:h-[calc(100svh-5rem)]",

  /* ========================================
     TEXT CONTENT
  ======================================== */

  textContent:
    "relative z-20 max-w-3xl lg:flex lg:h-full lg:max-w-[52%] lg:flex-col lg:justify-center",

  /* ========================================
     INFO BLOCK
  ======================================== */

  infoBlock:
    "mb-7 lg:mb-[clamp(0.8rem,2vh,1.6rem)]",

  /* ========================================
     MULTICOLOR BUNGEE HEADINGS
  ======================================== */

  infoTitle:
    "mb-3 text-3xl uppercase leading-[0.92] tracking-[-0.035em] sm:text-4xl lg:mb-2 lg:text-[clamp(1.55rem,3vh,2.25rem)]",

  /*
    Adds a small gap between every
    individual colored letter block.
  */
  infoTitleLetter:
    "inline-block mr-[0.045em]",

  /* ========================================
     BODY TEXT
  ======================================== */

  infoBody:
    "max-w-3xl text-base font-medium leading-[1.18] text-[#F3F8FF]/85 sm:text-lg lg:text-[clamp(0.72rem,1.55vh,1rem)] lg:leading-[1.16]",

  /* ========================================
     TAGS
  ======================================== */

  tagWrap:
    "mt-4 flex flex-wrap gap-2 lg:mt-3 lg:gap-1.5",

  tag:
    "rounded-md bg-[#FF2A8A] px-3 py-1 text-sm font-black uppercase tracking-[-0.02em] text-white shadow-[0_0_18px_rgba(255,42,138,0.22)] lg:px-2.5 lg:py-1 lg:text-[clamp(0.62rem,1.2vh,0.82rem)]",

  /* ========================================
     BLOG
  ======================================== */

  blogParagraph:
    "mt-5 lg:mt-3",

  blogLink:
    "inline-block hover:opacity-80",

  blogLinkText:
    "inline-block overflow-visible animate-rainbow-text pb-[0.14em] font-semibold leading-[1.2]",

  /* ========================================
     MOBILE PORTRAIT CAROUSEL
  ======================================== */

  mobileWindowsArea:
    "relative z-20 mt-10 lg:hidden",

  mobileWindowButtons:
    "mb-5 flex justify-center gap-4",

  mobileWindowButton:
    "flex h-12 w-12 items-center justify-center rounded-full border border-[#A45CFF]/45 bg-[#07111f]/60 text-[#C49AFF] shadow-[0_0_25px_rgba(164,92,255,0.18)] backdrop-blur-md transition hover:border-[#FF2A8A] hover:bg-[#FF2A8A]/10 hover:text-[#FF7DB8]",

  mobileWindowButtonIcon:
    "h-5 w-5",

  mobileWindowsTrack:
    "flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",

  mobileWindowSlide:
    "flex min-w-full snap-center justify-center px-1",

  mobileWindowDots:
    "mt-6 flex justify-center gap-2",

  mobileWindowDot:
    "h-2 rounded-full transition",

  mobileWindowDotActive:
    "w-8 bg-[#31E626] shadow-[0_0_16px_rgba(49,230,38,0.75)]",

  mobileWindowDotInactive:
    "w-2 bg-[#2688FF]/30 hover:bg-[#FF2A8A]/60",

  /* ========================================
     DESKTOP PORTRAIT WINDOWS
  ======================================== */

  windowsWrap:
    "pointer-events-none absolute inset-0 z-10 hidden lg:block",

  /* ========================================
     XP WINDOW
  ======================================== */

  xpWindow:
    "overflow-hidden rounded-[6px] border border-[#08348f] bg-[#ece9d8] shadow-[4px_6px_0_rgba(0,0,0,0.28),0_0_18px_rgba(164,92,255,0.14)] transition-transform duration-300 ease-out hover:scale-[2.04] lg:absolute lg:w-[clamp(175px,11.5vw,220px)]",

  xpWindowMobile:
    "relative w-full max-w-[330px]",

  /* ========================================
     XP TITLE BAR
  ======================================== */

  xpTitleBar:
    "flex h-5 items-center justify-between bg-gradient-to-b from-[#3f8cff] via-[#1456d8] to-[#073b9f] px-1.5 text-white lg:h-5 xl:h-6",

  xpTitleLeft:
    "flex min-w-0 items-center gap-1",

  xpFolderIcon:
    "h-2.5 w-2.5 shrink-0 rounded-sm bg-[#f7d24c] shadow-[inset_-1px_-1px_0_rgba(0,0,0,0.28)]",

  xpTitleText:
    "truncate text-[8px] font-bold leading-none drop-shadow xl:text-[9px]",

  xpControls:
    "flex shrink-0 items-center gap-0.5",

  xpControlBlue:
    "grid h-3 w-3 place-items-center rounded-sm bg-[#2f73e8] text-[7px] font-black leading-none shadow-[inset_1px_1px_0_rgba(255,255,255,0.45)] xl:h-3.5 xl:w-3.5 xl:text-[8px]",

  xpControlBlueSmall:
    "grid h-3 w-3 place-items-center rounded-sm bg-[#2f73e8] text-[6px] font-black leading-none shadow-[inset_1px_1px_0_rgba(255,255,255,0.45)] xl:h-3.5 xl:w-3.5 xl:text-[7px]",

  xpControlRed:
    "grid h-3 w-3 place-items-center rounded-sm bg-[#e54835] text-[7px] font-black leading-none shadow-[inset_1px_1px_0_rgba(255,255,255,0.45)] xl:h-3.5 xl:w-3.5 xl:text-[8px]",

  /* ========================================
     XP BODY
  ======================================== */

  xpBody:
    "border-x-2 border-b-2 border-[#1b55b9] bg-[#ece9d8] p-1",

  xpImageFrame:
    "relative aspect-[3/4] overflow-hidden border border-[#8a867a] bg-white",

  xpImage:
    "object-cover object-center",
} as const;