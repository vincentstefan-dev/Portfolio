export const portfolioSelectedProjectsStyles = {
  /* ========================================
     SECTION

     MOBILE / TABLET:
     Natural content height.

     DESKTOP:
     Minimum one viewport, unchanged.
  ======================================== */

  section:
    "relative overflow-hidden px-6 pb-10 pt-6 text-white sm:px-10 sm:pb-12 sm:pt-8 lg:min-h-[100svh] lg:px-16 lg:py-8 xl:py-10",

  background:
    "pointer-events-none absolute inset-0",

  /* ========================================
     BACKGROUND
  ======================================== */

  glow:
    "absolute left-1/2 top-[35%] h-[420px] w-[580px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A45CFF]/8 blur-[60px] lg:top-[46%] lg:h-[560px] lg:w-[780px] lg:blur-[75px]",

  starOne:
    "absolute left-[15%] top-[42%] h-1 w-1 rounded-full bg-[#FF9F1C] shadow-[0_0_10px_rgba(255,159,28,0.75)]",

  starTwo:
    "absolute right-[20%] top-[31%] h-1 w-1 rounded-full bg-[#FF2A8A] shadow-[0_0_10px_rgba(255,42,138,0.7)]",

  starThree:
    "absolute bottom-[23%] left-[52%] h-1.5 w-1.5 rounded-full bg-[#31E626] shadow-[0_0_12px_rgba(49,230,38,0.65)]",

  /* ========================================
     SECTION CONTENT

     MOBILE:
     Natural document flow.

     DESKTOP:
     Existing centered viewport composition.
  ======================================== */

  inner:
    "relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-start lg:min-h-[calc(100svh-4rem)] lg:justify-center",

  header:
    "mx-auto mb-6 max-w-5xl text-center lg:mb-7 xl:mb-8",

  /* ========================================
     TITLE
  ======================================== */

  title:
    "text-4xl uppercase leading-[0.88] tracking-[-0.04em] sm:text-6xl lg:text-[clamp(3.5rem,4.8vw,5.7rem)]",

  titleLetter:
    "inline-block",

  subtitle:
    "mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-100/80 sm:text-base lg:mt-3",

  /* ========================================
     CAROUSEL AREA
  ======================================== */

  cardsArea:
    "relative mx-auto w-full max-w-6xl",

  /* ========================================
     DESKTOP CAROUSEL STAGE
  ======================================== */

  desktopStage:
    "relative hidden h-[clamp(380px,50vh,470px)] w-full lg:block",

  /* ========================================
     DESKTOP ARROWS
  ======================================== */

  desktopArrow:
    "absolute top-1/2 z-30 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-[#A45CFF]/40 bg-[#07111f]/90 text-[#C49AFF] shadow-[0_0_16px_rgba(164,92,255,0.16)] transition-[transform,border-color,background-color,color] duration-200 ease-out hover:scale-105 hover:border-[#FF2A8A] hover:bg-[#FF2A8A]/10 hover:text-[#FF7DB8] lg:flex xl:h-16 xl:w-16",

  desktopArrowLeft:
    "left-[-3.75rem] xl:left-[-4.5rem]",

  desktopArrowRight:
    "right-[-3.75rem] xl:right-[-4.5rem]",

  desktopArrowIcon:
    "h-5 w-5 xl:h-6 xl:w-6",

  /* ========================================
     MOBILE ARROWS
  ======================================== */

  mobileArrows:
    "mb-6 flex justify-center gap-4 lg:hidden",

  mobileArrow:
    "flex h-12 w-12 items-center justify-center rounded-full border border-[#2688FF]/40 bg-[#07111f]/90 text-[#8FC1FF] shadow-[0_0_12px_rgba(38,136,255,0.16)] transition-[transform,border-color,background-color,color] duration-200 ease-out hover:scale-105 hover:border-[#FF2A8A] hover:bg-[#FF2A8A]/10 hover:text-[#FF7DB8]",

  mobileArrowIcon:
    "h-5 w-5",

  /* ========================================
     MOBILE CAROUSEL
  ======================================== */

  mobileCarousel:
    "lg:hidden",

  mobileTrack:
    "flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",

  mobileSlide:
    "min-w-full snap-center px-1",

  /* ========================================
     HOVER SHELL
  ======================================== */

  cardHoverShell:
    "relative h-full w-full",

  /* ========================================
     PROJECT CARD

     MOBILE:
     Existing 460px card height preserved.

     TABLET:
     Existing 500px height preserved.

     DESKTOP:
     Existing responsive viewport height.
  ======================================== */

  cardBase:
    "group relative block h-[460px] w-full overflow-hidden rounded-[1.65rem] border border-[#A45CFF]/30 bg-[#07111f] shadow-[0_0_22px_rgba(164,92,255,0.12)] transition-[border-color,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#FF2A8A]/70 sm:h-[500px] lg:h-[clamp(355px,46vh,440px)]",

  /* ========================================
     CARD IMAGE
  ======================================== */

  imageWrap:
    "absolute inset-0 flex items-center justify-center p-7 lg:p-6 xl:p-8",

  image:
    "object-contain opacity-95 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:opacity-100",

  /* ========================================
     CARD OVERLAYS
  ======================================== */

  overlayDarkTop:
    "absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.10)_0%,transparent_28%,rgba(3,7,18,0.38)_62%,rgba(3,7,18,0.94)_100%)]",

  overlayDarkBottom:
    "hidden",

  overlayCyan:
    "absolute inset-0 bg-[radial-gradient(circle_at_35%_35%,rgba(255,42,138,0.08),transparent_40%),radial-gradient(circle_at_65%_45%,rgba(38,136,255,0.07),transparent_42%)]",

  cardBorder:
    "pointer-events-none absolute inset-0 rounded-[1.65rem] border border-[#A45CFF]/20 transition-colors duration-500 ease-out group-hover:border-[#FF2A8A]/30",

  /* ========================================
     CARD NUMBER
  ======================================== */

  number:
    "absolute left-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-[#FF9F1C]/30 bg-black/60 text-[0.65rem] font-black text-[#FFBF62] shadow-[0_0_10px_rgba(255,159,28,0.3)] transition-[transform,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:border-[#FF9F1C]/60 xl:left-6 xl:top-6",

  /* ========================================
     CARD CONTENT
  ======================================== */

  content:
    "absolute bottom-0 left-0 right-0 p-5 xl:p-7",

  cardTitle:
    "max-w-[16rem] text-2xl font-black leading-[0.92] tracking-[-0.06em] text-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 sm:text-3xl xl:text-4xl",

  category:
    "mt-3 text-xs font-medium text-slate-200/85 transition-[color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:text-white/90 xl:mt-4",

  divider:
    "mt-5 h-px w-full origin-left bg-[#A45CFF]/20 transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-[1.03] group-hover:bg-[#FF2A8A]/30 xl:mt-7",

  caseStudyRow:
    "mt-5 flex items-center justify-between xl:mt-7",

  caseStudyText:
    "text-[0.64rem] font-black uppercase tracking-[0.32em] text-[#8FC1FF] transition-colors duration-300 ease-out group-hover:text-[#FF7DB8] xl:text-[0.68rem] xl:tracking-[0.42em]",

  caseStudyIcon:
    "h-4 w-4 text-[#FF2A8A] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2",

  /* ========================================
     CAROUSEL DOTS
  ======================================== */

  dots:
    "mt-4 flex justify-center gap-2 lg:mt-5 xl:mt-6",

  dot:
    "h-2 rounded-full transition-[width,background-color,transform] duration-300 ease-out hover:scale-125",

  dotActive:
    "w-8 bg-[#31E626] shadow-[0_0_8px_rgba(49,230,38,0.55)]",

  dotInactive:
    "w-2 bg-[#A45CFF]/30 hover:bg-[#FF2A8A]/60",
} as const;