export const portfolioIdentityStyles = {
  section:
    "relative w-full overflow-hidden py-14 text-white lg:min-h-screen lg:py-0",

  rail:
    "pointer-events-none absolute left-8 top-10 hidden h-[86vh] w-px bg-white/10 md:block",

  railDotTop:
    "absolute -left-[5px] top-10 h-2.5 w-2.5 rounded-full bg-[#FF9F1C] shadow-[0_0_18px_rgba(255,159,28,0.8)]",

  railDotBottom:
    "absolute -left-[5px] bottom-8 h-2.5 w-2.5 rounded-full bg-[#FF2A8A] shadow-[0_0_18px_rgba(255,42,138,0.8)]",

  railDots:
    "absolute left-[-2px] top-[48%] flex flex-col gap-3",

  railDotOne:
    "h-1 w-1 rounded-full bg-[#A45CFF]/90",

  railDotTwo:
    "h-1 w-1 rounded-full bg-[#2688FF]/70",

  railDotThree:
    "h-1 w-1 rounded-full bg-[#31E626]/60",

  railDotFour:
    "h-1 w-1 rounded-full bg-[#FF2A8A]/45",

  inner:
    "relative z-10 mx-auto flex w-full max-w-[1500px] items-center px-6 py-0 sm:px-8 md:px-16 lg:min-h-screen lg:px-24 lg:py-24",

  grid:
    "grid w-full grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:gap-16",

  kicker:
    "mb-5 text-xs uppercase tracking-[0.55em] text-[#FF9F1C]/75 lg:mb-8",

  title:
    "max-w-[980px] overflow-visible text-left text-[clamp(2.25rem,10vw,3.45rem)] font-black leading-[1.08] tracking-[-0.055em] lg:text-[clamp(2.45rem,calc(4vw-2px),4.65rem)] lg:leading-[1.22]",

  titleLineOne:
    "block overflow-visible whitespace-normal py-[0.08em] drop-shadow-[0_0_22px_rgba(255,42,138,0.25)] sm:whitespace-nowrap",

  titleGradientOne:
    "bg-gradient-to-r from-[#FF9F1C] via-[#FF2A8A] to-[#A45CFF] bg-clip-text text-transparent",

  rainbowWord:
    "inline-block overflow-visible animate-rainbow-text pb-[0.14em] font-semibold leading-[1.2]",

  titleLineTwo:
    "block overflow-visible bg-gradient-to-r from-[#31E626] via-white to-[#2688FF] bg-clip-text py-[0.08em] text-transparent drop-shadow-[0_0_22px_rgba(38,136,255,0.2)]",

  titleLineThree:
    "block overflow-visible bg-gradient-to-r from-[#A45CFF] via-[#FF2A8A] to-[#FF3048] bg-clip-text py-[0.08em] text-transparent drop-shadow-[0_0_25px_rgba(164,92,255,0.32)]",

  listWrap:
    "relative",

  listGlow:
    "absolute -inset-10 rounded-full bg-[#A45CFF]/8 blur-[70px] lg:-inset-20 lg:blur-[90px]",

  list:
    "relative ml-1 space-y-5 text-[clamp(1.15rem,6vw,1.65rem)] font-light tracking-[-0.04em] text-white/90 lg:ml-2 lg:space-y-7 lg:text-[clamp(1.25rem,1.65vw,2rem)]",

  listItem:
    "flex items-center gap-4 lg:gap-6",

  listDot:
    "h-2.5 w-2.5 shrink-0 rounded-full bg-[#31E626] shadow-[0_0_18px_rgba(49,230,38,0.75)]",
} as const;