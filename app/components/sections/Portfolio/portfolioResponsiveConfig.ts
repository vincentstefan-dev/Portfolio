// app/components/sections/Portfolio/portfolioResponsiveConfig.ts

export const portfolioRc = {
  page: {
    main:
      "relative min-h-screen overflow-x-hidden text-white",

    content:
      "relative z-10",

    backButtonWrap:
      "fixed bottom-6 right-6 z-50",

    backButton:
      "group flex h-11 w-11 items-center justify-center rounded-full backdrop-blur-md transition hover:bg-white/50",

    backIcon:
      "h-5 w-5 text-white transition-transform duration-100 group-hover:scale-110",
  },

  /* =========================================================
     HERO
  ========================================================= */

  neonHero: {
    section:
      "relative min-h-screen overflow-hidden px-6 py-6 text-white sm:px-10 sm:py-8 lg:min-h-[120vh] lg:px-14",

    background:
      "pointer-events-none absolute inset-0",

    grid:
      "absolute inset-0 bg-[linear-gradient(rgba(38,136,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(164,92,255,0.045)_1px,transparent_1px)] bg-[size:44px_44px] opacity-[0.16]",

    glowDot:
      "absolute h-3 w-3 rounded-full bg-gradient-to-br from-[#FF9F1C] via-[#FF2A8A] to-[#2688FF] shadow-[0_0_10px_rgba(255,42,138,0.9),0_0_32px_rgba(164,92,255,0.65),0_0_65px_rgba(38,136,255,0.45)]",

    logoLink:
      "relative z-20 inline-block",

    logoImage:
      "h-16 w-auto object-contain sm:h-20 lg:h-22",

    main:
      "relative z-10 mx-auto flex min-h-[calc(100vh-6rem)] max-w-7xl items-start justify-center pt-10 sm:pt-16 md:items-center md:pt-0 lg:min-h-[calc(100vh-8rem)]",

    layout:
      "grid w-full items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16",

    textBlock:
      "w-full max-w-[760px] text-left",

    title:
      "neon-sign font-mono text-[58px] font-medium uppercase leading-[0.88] tracking-[-0.08em] sm:text-[100px] md:text-[118px] lg:text-[136px]",

    titleWordOne:
      "neon-word neon-word-1 block !text-[#FF9F1C] drop-shadow-[0_0_14px_rgba(255,159,28,0.65)]",

    titleWordTwo:
      "neon-word neon-word-2 block !text-[#FF2A8A] drop-shadow-[0_0_16px_rgba(255,42,138,0.7)]",

    titleWordThree:
      "neon-word neon-word-3 block !text-[#31E626] drop-shadow-[0_0_16px_rgba(49,230,38,0.6)]",

    titleWordFour:
      "neon-word neon-word-4 block !text-[#2688FF] drop-shadow-[0_0_18px_rgba(38,136,255,0.7)]",

    introWrap:
      "mt-6 flex items-start gap-4 sm:mt-8 sm:gap-6",

    introLine:
      "relative mt-1 h-16 w-px bg-[#A45CFF] shadow-[0_0_16px_rgba(164,92,255,0.8)] sm:h-20",

    introStar:
      "absolute -left-2.5 -top-7 text-2xl text-[#FF9F1C] drop-shadow-[0_0_12px_rgba(255,159,28,0.9)]",

    introText:
      "max-w-md text-base leading-7 text-white/85 sm:text-lg",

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
  },

  /* =========================================================
     HERO CAROUSEL
  ========================================================= */

  carousel: {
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
      "z-20 h-[390px] w-[250px] translate-x-[270px] scale-95 rotate-[5deg] opacity-70",

    cardLeft:
      "z-20 h-[390px] w-[250px] -translate-x-[270px] scale-95 rotate-[-5deg] opacity-70",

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
      "font-mono uppercase tracking-[0.08em] text-[#FF9F1C]",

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
  },

  /* =========================================================
     PROJECTS HERO
  ========================================================= */

  projectsHero: {
    section:
      "relative min-h-screen overflow-hidden bg-transparent text-white",

    background:
      "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_45%,rgba(255,42,138,0.10),transparent_36%),radial-gradient(circle_at_70%_35%,rgba(38,136,255,0.11),transparent_38%),radial-gradient(circle_at_50%_70%,rgba(164,92,255,0.08),transparent_34%)]",

    topRailWrap:
      "pointer-events-none absolute left-8 top-8 z-20",

    topRail:
      "mt-5 h-16 border-l border-[#FF9F1C]/70 pl-4",

    topRailMainLine:
      "h-1 w-24 bg-[#FF9F1C]/80 shadow-[0_0_16px_rgba(255,159,28,0.55)]",

    topRailLineLong:
      "mt-3 h-px w-32 bg-white/10",

    topRailLineShort:
      "mt-2 h-px w-20 bg-white/10",

    floatingIconPositionBase:
      "pointer-events-none absolute z-20 hidden lg:flex",

    floatingIconBox:
      "flex h-24 w-24 items-center justify-center rounded-[1.6rem] border border-[#A45CFF]/45 bg-[#05070A]/45 shadow-[0_0_28px_rgba(164,92,255,0.25),inset_0_0_18px_rgba(38,136,255,0.05)] backdrop-blur-md",

    floatingIcon:
      "h-10 w-10 text-[#FF2A8A] drop-shadow-[0_0_14px_rgba(255,42,138,0.7)]",

    centerWrap:
      "relative z-10 flex min-h-screen items-center justify-center px-6 py-24",

    centerInner:
      "relative flex w-full max-w-6xl flex-col items-center",

    titleWrap:
      "relative flex min-h-[250px] w-full items-center justify-center",

    title:
      "flex w-full items-center justify-center text-center font-black leading-none tracking-[-0.1em]",

    titleText:
      "flex w-full max-w-[900px] scale-x-[1.04] flex-col items-center justify-center bg-gradient-to-r from-[#FF9F1C] via-[#FF2A8A] to-[#2688FF] bg-clip-text text-[clamp(3.6rem,10vw,8.8rem)] leading-[0.82] text-transparent drop-shadow-[0_0_24px_rgba(255,42,138,0.38)]",

    titleLineTop:
      "block",

    titleLineBottom:
      "inline-flex items-baseline justify-center gap-[0.08em]",

    exclamation:
      "inline-block translate-y-[0.03em] text-[1.02em] leading-none text-[#31E626] drop-shadow-[0_0_18px_rgba(49,230,38,0.7)]",

    titleGlow:
      "pointer-events-none absolute left-1/2 top-1/2 h-32 w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A45CFF]/10 blur-[80px]",

    ctaWrap:
      "mt-14 flex flex-col items-center justify-center gap-5 md:flex-row",

    primaryCta:
      "group rounded-full border border-[#FF2A8A]/70 bg-[#FF2A8A]/5 px-8 py-4 text-xs font-bold uppercase tracking-[0.35em] text-[#FF8BC1] shadow-[0_0_24px_rgba(255,42,138,0.3),inset_0_0_18px_rgba(255,42,138,0.06)] backdrop-blur-md transition hover:bg-[#FF2A8A]/15 hover:text-white",

    primaryCtaIcon:
      "ml-3 inline-block transition group-hover:translate-x-1",

    secondaryCta:
      "rounded-full border border-[#2688FF]/35 bg-white/5 px-8 py-4 text-xs font-bold uppercase tracking-[0.35em] text-white/80 shadow-[0_0_16px_rgba(38,136,255,0.15)] backdrop-blur-md transition hover:border-[#2688FF]/70 hover:bg-[#2688FF]/10 hover:text-[#A9CFFF]",

    bottomRailWrap:
      "pointer-events-none absolute bottom-8 left-8 z-20",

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
  },

  /* =========================================================
     IDENTITY
  ========================================================= */

  identity: {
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
  },

  /* =========================================================
     ROTATING LOGO
  ========================================================= */

  rotatingLogo: {
    section:
      "relative flex w-full items-center justify-center overflow-hidden px-6 py-16 text-[#F3F8FF] sm:px-10 sm:py-20 lg:min-h-[80vh] lg:overflow-visible lg:px-14",

    grid:
      "relative grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12",

    textColumn:
      "relative z-10 max-w-xl text-left",

    leftDecorLine:
      "pointer-events-none absolute -left-8 top-0 hidden h-full w-px bg-[#A45CFF]/20 shadow-[0_0_18px_rgba(164,92,255,0.3)] md:block",

    leftDecorDotTop:
      "pointer-events-none absolute -left-[2.15rem] top-0 hidden h-2 w-2 rounded-full bg-[#FF9F1C] shadow-[0_0_14px_rgba(255,159,28,0.75)] md:block",

    leftDecorDotMiddle:
      "pointer-events-none absolute -left-[2.15rem] top-[36%] hidden h-2 w-2 rounded-full bg-[#FF2A8A]/80 shadow-[0_0_12px_rgba(255,42,138,0.55)] md:block",

    leftDecorDotBottom:
      "pointer-events-none absolute -left-[2.15rem] bottom-0 hidden h-2 w-2 rounded-full bg-[#2688FF]/60 md:block",

    kickerRow:
      "mb-4 flex items-center gap-4 lg:mb-5",

    kicker:
      "font-mono text-xs font-bold uppercase tracking-[0.42em] text-[#FF9F1C] drop-shadow-[0_0_14px_rgba(255,159,28,0.45)]",

    kickerLine:
      "hidden h-px w-20 bg-[#FF9F1C]/35 shadow-[0_0_12px_rgba(255,159,28,0.25)] sm:block",

    title:
      "neon-sign font-mono text-[58px] font-medium uppercase leading-none tracking-[-0.08em] !text-[#A45CFF] drop-shadow-[0_0_18px_rgba(164,92,255,0.6)] sm:text-[82px] md:text-[96px] lg:text-[112px]",

    titleDivider:
      "mt-6 flex items-center gap-4 lg:mt-8",

    titleDividerLine:
      "h-px w-32 bg-[#FF2A8A]/50 shadow-[0_0_18px_rgba(255,42,138,0.4)] sm:w-40",

    titleDividerDot:
      "h-1.5 w-1.5 rounded-full bg-[#31E626] shadow-[0_0_12px_rgba(49,230,38,0.7)]",

    tags:
      "mt-6 flex flex-wrap gap-2 lg:mt-8",

    miniTag:
      "rounded-full border border-[#2688FF]/30 bg-[#2688FF]/5 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-white/85 shadow-[0_0_14px_rgba(38,136,255,0.1)]",

    paragraph:
      "mt-6 text-base font-medium leading-7 text-[#F3F8FF]/80 sm:text-lg lg:mt-8",

    paragraphSecond:
      "mt-5 text-base font-medium leading-7 text-[#F3F8FF]/80 sm:text-lg",

    coreBox:
      "mt-7 rounded-2xl border border-[#A45CFF]/20 bg-[#05070A]/35 p-5 shadow-[0_0_26px_rgba(164,92,255,0.12),inset_0_0_18px_rgba(255,42,138,0.03)] backdrop-blur-md lg:mt-8",

    coreKicker:
      "mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.32em] text-[#FF2A8A] drop-shadow-[0_0_10px_rgba(255,42,138,0.45)]",

    coreText:
      "text-base font-medium leading-7 text-[#F3F8FF]/80 sm:text-lg",

    logoColumn:
      "relative z-10 flex w-full flex-col items-center justify-center text-center",

    logoFrame:
      "relative flex h-[15rem] w-full max-w-[21rem] shrink-0 items-center justify-center overflow-visible sm:h-[22rem] sm:max-w-[32rem] lg:h-[34rem] lg:max-w-[48rem]",

    logoImage:
      "block h-full w-full object-contain drop-shadow-[0_0_32px_rgba(164,92,255,0.45)] lg:drop-shadow-[0_0_42px_rgba(255,42,138,0.35)]",

    wordmarkFrame:
      "mt-0 flex h-[7rem] w-full max-w-[23rem] shrink-0 items-center justify-center overflow-visible sm:h-[10rem] sm:max-w-[36rem] lg:mt-2 lg:h-[20rem] lg:max-w-[72rem]",

    wordmarkImage:
      "block h-full w-full scale-100 object-contain drop-shadow-[0_0_28px_rgba(38,136,255,0.4)] sm:scale-110 lg:scale-125 lg:drop-shadow-[0_0_42px_rgba(164,92,255,0.5)]",
  },

  /* =========================================================
     PALETTE
  ========================================================= */

  palette: {
    section:
      "relative min-h-screen overflow-hidden bg-transparent px-6 py-24 text-white sm:px-10 lg:px-14",

    background:
      "pointer-events-none absolute inset-0",

    backgroundGlow:
      "absolute inset-0 bg-[radial-gradient(circle_at_35%_45%,rgba(255,42,138,0.08),transparent_34%),radial-gradient(circle_at_70%_55%,rgba(38,136,255,0.09),transparent_34%),radial-gradient(circle_at_50%_65%,rgba(164,92,255,0.07),transparent_32%)]",

    backgroundGrid:
      "absolute inset-0 bg-[linear-gradient(rgba(38,136,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(164,92,255,0.035)_1px,transparent_1px)] bg-[size:44px_44px] opacity-[0.12]",

    orbitOne:
      "absolute left-1/2 top-1/2 h-[520px] w-[1180px] -translate-x-1/2 -translate-y-1/2 rotate-[-10deg] rounded-[50%] border border-[#FF2A8A]/12",

    orbitTwo:
      "absolute left-[52%] top-[52%] h-[360px] w-[980px] -translate-x-1/2 -translate-y-1/2 rotate-[16deg] rounded-[50%] border border-[#2688FF]/15",

    topMarkWrap:
      "pointer-events-none absolute left-8 top-8 z-20 hidden md:block",

    topMark:
      "h-16 border-l border-[#FF9F1C]/70 pl-4",

    topMarkMainLine:
      "h-1 w-24 bg-[#FF9F1C]/70 shadow-[0_0_16px_rgba(255,159,28,0.55)]",

    topMarkLineLong:
      "mt-3 h-px w-32 bg-white/10",

    topMarkLineShort:
      "mt-2 h-px w-20 bg-white/10",

    inner:
      "relative z-10 mx-auto flex min-h-[calc(100vh-12rem)] max-w-7xl flex-col justify-center",

    header:
      "mb-16 max-w-3xl",

    kicker:
      "mb-5 font-mono text-xs uppercase tracking-[0.42em] text-[#FF9F1C]",

    title:
      "max-w-4xl bg-gradient-to-r from-[#FF9F1C] via-[#FF2A8A] to-[#2688FF] bg-clip-text text-[clamp(3rem,8vw,7.4rem)] font-black uppercase leading-[0.86] tracking-[-0.08em] text-transparent drop-shadow-[0_0_26px_rgba(164,92,255,0.25)]",

    shelf:
      "relative",

    shelfLine:
      "absolute -bottom-5 left-0 right-0 h-px bg-[#A45CFF]/25 shadow-[0_0_24px_rgba(164,92,255,0.25)]",

    grid:
      "grid min-h-[430px] grid-cols-2 items-end gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-0",

    article:
      "group relative flex min-h-[360px] cursor-default items-end [perspective:900px]",

    swatchBase:
      "relative flex h-[360px] w-full origin-bottom flex-col justify-between overflow-hidden border border-white/10 px-4 py-6 shadow-[0_18px_60px_rgba(0,0,0,0.42)] transition duration-500 ease-out group-hover:z-30 group-hover:-translate-y-10 group-hover:scale-[1.045] group-hover:rotate-[-1.5deg] group-hover:shadow-[0_0_34px_rgba(164,92,255,0.28),0_30px_80px_rgba(0,0,0,0.65)] sm:h-[390px] sm:px-5 lg:h-[430px] lg:px-5",

    swatchGlow:
      "pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100",

    swatchGlowLeft:
      "absolute inset-y-0 left-0 w-px bg-white/50",

    swatchGlowRight:
      "absolute inset-y-0 right-0 w-px bg-black/30",

    swatchGlowBlur:
      "absolute left-0 top-0 h-full w-16 bg-white/10 blur-2xl",

    swatchTop:
      "relative z-10 flex items-start justify-between gap-4",

    index:
      "font-mono text-[10px] uppercase tracking-[0.32em] opacity-70",

    hex:
      "origin-top-right rotate-90 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.22em] opacity-70",

    swatchText:
      "relative z-10 min-w-0 overflow-hidden",

    colorName:
      "max-w-full text-[clamp(1rem,1.45vw,1.75rem)] font-black uppercase leading-[0.9] tracking-[-0.055em]",

    role:
      "mt-5 max-w-full whitespace-nowrap font-mono text-[9px] uppercase leading-relaxed tracking-[0.2em] opacity-70",

    bottomLine:
      "relative z-10 h-px w-full bg-current opacity-20",

    bottomMarkWrap:
      "pointer-events-none absolute bottom-8 left-8 z-20",

    bottomMark:
      "flex items-center gap-3",

    bottomDotStrong:
      "h-1.5 w-1.5 rounded-full bg-[#FF2A8A] shadow-[0_0_10px_rgba(255,42,138,0.75)]",

    bottomDotMedium:
      "h-1.5 w-1.5 rounded-full bg-[#31E626]/80",

    bottomDotSoft:
      "h-1.5 w-1.5 rounded-full bg-[#2688FF]/60",

    bottomMarkLine:
      "h-px w-28 bg-white/20",
  },

  /* =========================================================
     DESCRIPTION
  ========================================================= */

  description: {
    section:
      "relative overflow-hidden bg-transparent px-6 py-14 text-[#F3F8FF] sm:px-10 sm:py-20 lg:min-h-screen lg:px-16",

    inner:
      "relative z-10 mx-auto max-w-7xl lg:min-h-screen",

    textContent:
      "relative z-20 max-w-3xl lg:max-w-[52%]",

    infoBlock:
      "mb-7",

    infoTitle:
      "mb-3 text-3xl font-black uppercase tracking-[-0.04em] text-[#FF9F1C] drop-shadow-[0_0_16px_rgba(255,159,28,0.32)] sm:text-4xl",

    infoBody:
      "max-w-3xl text-base font-medium leading-[1.18] text-[#F3F8FF]/85 sm:text-lg",

    tagWrap:
      "mt-4 flex flex-wrap gap-2",

    tag:
      "rounded-md bg-[#FF2A8A] px-3 py-1 text-sm font-black uppercase tracking-[-0.02em] text-white shadow-[0_0_18px_rgba(255,42,138,0.22)]",

    blogParagraph:
      "mt-5",

    blogLink:
      "inline-block hover:opacity-80",

    blogLinkText:
      "inline-block overflow-visible animate-rainbow-text pb-[0.14em] font-semibold leading-[1.2]",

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

    windowsWrap:
      "pointer-events-none absolute inset-0 z-10 hidden lg:block",

    xpWindow:
      "overflow-hidden rounded-[6px] border border-[#08348f] bg-[#ece9d8] shadow-[4px_6px_0_rgba(0,0,0,0.28),0_0_18px_rgba(164,92,255,0.14)] transition-transform duration-300 ease-out hover:scale-[2.04] lg:absolute lg:w-[220px] xl:w-[220px]",

    xpWindowMobile:
      "relative w-full max-w-[330px]",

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

    xpBody:
      "border-x-2 border-b-2 border-[#1b55b9] bg-[#ece9d8] p-1",

    xpImageFrame:
      "relative aspect-[3/4] overflow-hidden border border-[#8a867a] bg-white",

    xpImage:
      "object-cover object-center",
  },

  /* =========================================================
     SELECTED PROJECTS
  ========================================================= */

  selectedProjects: {
    section:
      "relative overflow-hidden px-6 pb-16 pt-8 text-white sm:px-10 sm:pt-12 lg:min-h-screen lg:px-16 lg:py-24",

    background:
      "pointer-events-none absolute inset-0",

    glow:
      "absolute left-1/2 top-[35%] h-[520px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A45CFF]/8 blur-[120px] lg:top-[45%] lg:h-[760px] lg:w-[1050px] lg:blur-[150px]",

    starOne:
      "absolute left-[15%] top-[42%] h-1 w-1 rounded-full bg-[#FF9F1C] shadow-[0_0_18px_rgba(255,159,28,0.9)]",

    starTwo:
      "absolute right-[20%] top-[31%] h-1 w-1 rounded-full bg-[#FF2A8A] shadow-[0_0_18px_rgba(255,42,138,0.85)]",

    starThree:
      "absolute left-[52%] bottom-[23%] h-1.5 w-1.5 rounded-full bg-[#31E626] shadow-[0_0_22px_rgba(49,230,38,0.8)]",

    inner:
      "relative z-10 mx-auto flex max-w-7xl flex-col justify-start lg:min-h-[calc(100vh-12rem)] lg:-translate-y-[10px] lg:justify-center",

    header:
      "mx-auto mb-8 max-w-5xl text-center lg:mb-14",

    title:
      "bg-gradient-to-r from-[#FF9F1C] via-[#FF2A8A] to-[#2688FF] bg-clip-text text-4xl font-black uppercase leading-[0.9] tracking-[-0.08em] text-transparent drop-shadow-[0_0_26px_rgba(164,92,255,0.3)] sm:text-6xl lg:text-8xl",

    subtitle:
      "mx-auto mt-4 max-w-2xl text-sm font-medium leading-relaxed text-slate-100/80 sm:text-base lg:mt-5",

    cardsArea:
      "relative mx-auto w-full max-w-6xl",

    desktopArrow:
      "absolute top-1/2 z-20 hidden h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full border border-[#A45CFF]/40 bg-[#07111f]/50 text-[#C49AFF] shadow-[0_0_35px_rgba(164,92,255,0.18)] backdrop-blur-md transition hover:border-[#FF2A8A] hover:bg-[#FF2A8A]/10 hover:text-[#FF7DB8] lg:flex",

    desktopArrowLeft:
      "left-[-4.5rem]",

    desktopArrowRight:
      "right-[-4.5rem]",

    desktopArrowIcon:
      "h-6 w-6",

    mobileArrows:
      "mb-6 flex justify-center gap-4 lg:hidden",

    mobileArrow:
      "flex h-12 w-12 items-center justify-center rounded-full border border-[#2688FF]/40 bg-[#07111f]/60 text-[#8FC1FF] shadow-[0_0_25px_rgba(38,136,255,0.18)] backdrop-blur-md transition hover:border-[#FF2A8A] hover:bg-[#FF2A8A]/10 hover:text-[#FF7DB8]",

    mobileArrowIcon:
      "h-5 w-5",

    mobileCarousel:
      "lg:hidden",

    mobileTrack:
      "flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",

    mobileSlide:
      "min-w-full snap-center px-1",

    grid:
      "hidden gap-7 lg:grid lg:grid-cols-3",

    cardBase:
      "group relative block h-[460px] overflow-hidden rounded-[1.65rem] border border-[#A45CFF]/30 bg-[#07111f] shadow-[0_0_42px_rgba(164,92,255,0.15)] transition duration-300 hover:-translate-y-2 hover:border-[#FF2A8A]/65 hover:shadow-[0_0_48px_rgba(255,42,138,0.22),0_0_70px_rgba(38,136,255,0.12)] sm:h-[500px] lg:h-[480px]",

    cardLeft:
      "lg:rotate-[-2.5deg]",

    cardCenter:
      "lg:-translate-y-3",

    cardRight:
      "lg:rotate-[2.5deg]",

    imageWrap:
      "absolute inset-0 flex items-center justify-center p-8",

    image:
      "object-contain opacity-95 transition duration-700 group-hover:scale-105 group-hover:opacity-100",

    overlayDarkTop:
      "absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/35 to-transparent",

    overlayDarkBottom:
      "absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/80",

    overlayCyan:
      "absolute inset-0 bg-[radial-gradient(circle_at_35%_35%,rgba(255,42,138,0.11),transparent_40%),radial-gradient(circle_at_65%_45%,rgba(38,136,255,0.10),transparent_42%)]",

    cardBorder:
      "pointer-events-none absolute inset-0 rounded-[1.65rem] border border-[#A45CFF]/20",

    number:
      "absolute left-6 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-[#FF9F1C]/30 bg-black/60 text-[0.65rem] font-black text-[#FFBF62] shadow-[0_0_20px_rgba(255,159,28,0.45)]",

    content:
      "absolute bottom-0 left-0 right-0 p-7",

    cardTitle:
      "max-w-[16rem] text-3xl font-black leading-[0.92] tracking-[-0.06em] text-white drop-shadow-[0_0_18px_rgba(255,42,138,0.2)] sm:text-4xl",

    category:
      "mt-4 text-xs font-medium text-slate-200/85",

    divider:
      "mt-7 h-px w-full bg-[#A45CFF]/20",

    caseStudyRow:
      "mt-7 flex items-center justify-between",

    caseStudyText:
      "text-[0.68rem] font-black uppercase tracking-[0.42em] text-[#8FC1FF]",

    caseStudyIcon:
      "h-4 w-4 text-[#FF2A8A] transition group-hover:translate-x-1",

    dots:
      "mt-8 flex justify-center gap-2 lg:mt-10",

    dot:
      "h-2 rounded-full transition",

    dotActive:
      "w-8 bg-[#31E626] shadow-[0_0_16px_rgba(49,230,38,0.75)]",

    dotInactive:
      "w-2 bg-[#A45CFF]/30 hover:bg-[#FF2A8A]/60",
  },

  /* =========================================================
     ICON NAVIGATION
  ========================================================= */

  iconNav: {
    nav:
      "relative flex min-h-[120vh] w-full items-center justify-center px-6 py-24 text-white",

    background:
      "pointer-events-none absolute inset-0",

    glow:
      "absolute left-1/2 top-[42%] h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A45CFF]/8 blur-[100px]",

    orbitOne:
      "absolute left-[22%] top-[30%] h-[32rem] w-[54rem] rotate-[-12deg] rounded-[50%] border border-[#FF2A8A]/10",

    orbitTwo:
      "absolute left-[30%] top-[42%] h-[28rem] w-[50rem] rotate-[10deg] rounded-[50%] border border-[#2688FF]/10",

    grid:
      "absolute inset-0 bg-[linear-gradient(rgba(38,136,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(164,92,255,0.06)_1px,transparent_1px)] bg-[size:48px_48px] opacity-[0.1]",

    visualArea:
      "relative z-10 flex min-h-[100vh] w-full max-w-7xl items-center justify-center",

    cluster:
      "flex flex-wrap items-center justify-center gap-10 md:gap-14 lg:gap-20",

    animatedItem:
      "will-change-transform will-change-opacity",

    link:
      "group block rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FF2A8A]/60",

    item:
      "flex w-24 flex-col items-center justify-center gap-3 rounded-2xl px-2 py-3 text-center transition duration-300 hover:-translate-y-1",

    iconWrap:
      "relative flex h-12 w-12 items-center justify-center",

    image:
      "h-14 w-14 object-contain transition duration-300 group-hover:scale-110",

    lucideIcon:
      "h-12 w-12 text-[#A45CFF] drop-shadow-[0_0_12px_rgba(164,92,255,0.35)] transition duration-300 group-hover:scale-110 group-hover:text-[#FF2A8A]",

    glowOrb:
      "absolute inset-0 rounded-full bg-[#FF2A8A]/0 blur-xl transition duration-300 group-hover:bg-[#FF2A8A]/15",

    label:
      "text-sm font-light tracking-tight text-white/60 transition group-hover:text-white/90",
  },
} as const;