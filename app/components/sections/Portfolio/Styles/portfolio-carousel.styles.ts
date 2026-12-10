export const portfolioCarouselStyles = {
  desktopWrap:
    "relative hidden min-h-[620px] items-center justify-center lg:flex",

  navButton:
    "absolute top-1/2 z-40 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#A45CFF]/55 bg-[#A45CFF]/5 text-[#C49AFF] shadow-[0_0_20px_rgba(164,92,255,0.3)] backdrop-blur-md transition hover:border-[#FF2A8A]/70 hover:bg-[#FF2A8A]/10 hover:text-[#FF7DB8]",

  navButtonLeft:
    "left-0",

  navButtonRight:
    "right-0",

  navIcon:
    "h-5 w-5",

  cardStage:
    "relative flex h-[540px] w-full items-center justify-center",

  cardBase:
    "absolute transition-all duration-500 ease-out",

  cardFeatured:
    "z-30 h-[500px] w-[360px] translate-x-0 scale-100 rotate-0 opacity-100",

  cardRight:
    "z-20 h-[390px] w-[250px] translate-x-[clamp(160px,calc(43vw-280px),270px)] scale-95 rotate-[5deg] opacity-70",

  cardLeft:
    "z-20 h-[390px] w-[250px] -translate-x-[clamp(160px,calc(43vw-280px),270px)] scale-95 rotate-[-5deg] opacity-70",

  dotsWrap:
    "absolute bottom-10 left-1/2 z-40 flex -translate-x-1/2 gap-3",

  dot:
    "h-2.5 w-2.5 rounded-full transition",

  dotActive:
    "bg-[#31E626] shadow-[0_0_14px_rgba(49,230,38,0.85)]",

  dotInactive:
    "bg-[#A45CFF]/25 hover:bg-[#FF2A8A]/60",

  article:
    "group overflow-hidden rounded-[2rem] border border-[#A45CFF]/40 bg-[#111126]/65 p-6 shadow-[0_0_32px_rgba(164,92,255,0.18),0_0_48px_rgba(38,136,255,0.08),inset_0_0_34px_rgba(255,42,138,0.04)] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-[#FF2A8A]/65 hover:shadow-[0_0_45px_rgba(255,42,138,0.22),0_0_70px_rgba(38,136,255,0.12)]",

  articleInner:
    "relative z-20 flex h-full flex-col",

  articleTop:
    "flex items-start justify-between gap-4",

  title:
    "font-mono uppercase tracking-[0.08em]",

  titleLetter:
    "inline-block",

  titleFeatured:
    "text-2xl",

  titleNormal:
    "text-lg",

  subtitle:
    "mt-3 max-w-[14rem] text-sm leading-5 text-white/65",

  menuIcon:
    "mt-1 flex h-8 w-8 items-center justify-center rounded-full border border-[#2688FF]/25 text-[#8FC1FF]",

  imageWrap:
    "relative my-8 flex flex-1 items-center justify-center overflow-hidden rounded-[1.5rem] border border-[#A45CFF]/20 bg-black/20 shadow-[inset_0_0_24px_rgba(164,92,255,0.08)]",

  image:
    "h-full w-full object-contain p-4 opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100",

  imageOverlay:
    "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_35%,rgba(255,42,138,0.14),transparent_40%),radial-gradient(circle_at_65%_55%,rgba(38,136,255,0.12),transparent_45%),linear-gradient(to_bottom,transparent,rgba(7,9,28,0.48))]",

  bottomRow:
    "mt-auto flex items-center justify-between",

  tag:
    "text-[10px] uppercase tracking-[0.25em] text-white/40",

  value:
    "mt-1 font-mono text-xl text-[#31E626]",

  link:
    "inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-[#8FC1FF]/90 transition hover:text-[#FF7DB8]",

  linkIcon:
    "h-4 w-4",

  articleOverlay:
    "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(164,92,255,0.13),transparent_45%),linear-gradient(135deg,rgba(255,42,138,0.05),transparent_45%)]",
} as const;