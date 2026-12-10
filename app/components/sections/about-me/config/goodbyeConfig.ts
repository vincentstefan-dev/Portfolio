// Styles for GoodbyeSection.

export const goodbyeRc = {
  // Main goodbye section wrapper.
  section:
    "relative min-h-screen overflow-hidden border-t border-cyan-300/10 px-5 py-16 text-white sm:px-8 md:px-10 md:py-24 lg:px-16",

  // Inner max-width shell.
  shell: "relative z-10 mx-auto max-w-7xl",

  // Background grid, corner brackets, and decorative symbols.
  background: {
    gridWrapper: "pointer-events-none absolute inset-0 opacity-35 md:opacity-40",
    grid: "absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.08)_1px,transparent_1px)] bg-[size:42px_42px]",
    cornerTopLeft:
      "pointer-events-none absolute left-5 top-5 h-5 w-5 border-l border-t border-cyan-300/35 md:left-10 md:top-10 md:h-6 md:w-6",
    cornerTopRight:
      "pointer-events-none absolute right-5 top-5 h-5 w-5 border-r border-t border-cyan-300/35 md:right-10 md:top-10 md:h-6 md:w-6",
    cornerBottomLeft:
      "pointer-events-none absolute bottom-5 left-5 h-5 w-5 border-b border-l border-cyan-300/35 md:bottom-10 md:left-10 md:h-6 md:w-6",
    cornerBottomRight:
      "pointer-events-none absolute bottom-5 right-5 h-5 w-5 border-b border-r border-cyan-300/35 md:bottom-10 md:right-10 md:h-6 md:w-6",
    smallDot:
      "pointer-events-none absolute left-[6%] top-[32%] hidden h-2 w-2 rounded-full border border-cyan-300/50 md:block",
    star:
      "pointer-events-none absolute right-[12%] top-[9%] text-2xl text-cyan-300/60 md:right-[16%] md:top-[12%] md:text-3xl",
    sparkle:
      "pointer-events-none absolute left-[38%] top-[22%] hidden text-3xl text-cyan-200/60 md:block",
  },

  // Mobile layout: intro panel, contact panel, blob panel.
  mobile: {
    wrapper: "block space-y-6 lg:hidden",
    introPanel:
      "rounded-[1.75rem] border border-cyan-300/20 bg-cyan-950/15 p-5 shadow-[0_0_35px_rgba(34,211,238,0.12)] backdrop-blur-md sm:p-7",
    blobPanel:
      "rounded-[1.75rem] border border-cyan-300/15 bg-cyan-950/10 p-5 backdrop-blur-md",
  },

  // Desktop layout.
  desktop: {
    wrapper: "hidden items-center gap-16 lg:grid lg:grid-cols-[1.05fr_0.95fr]",
    blobWrapper: "hidden lg:block",
  },

  // Intro text/content styles.
  intro: {
    wrapper: "",
    eyebrow:
      "mb-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-cyan-100/70 sm:text-xs md:mb-8 md:tracking-[0.45em]",
    eyebrowDot:
      "h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.9)]",
    title:
      "max-w-2xl text-[48px] font-black leading-[0.9] tracking-[-0.06em] text-white drop-shadow-[0_0_28px_rgba(255,255,255,0.12)] min-[390px]:text-[56px] sm:text-7xl md:text-8xl lg:text-9xl",
    titleDot: "text-cyan-300",
    subtitle:
      "mt-8 max-w-2xl text-xl font-semibold leading-tight tracking-[-0.03em] text-cyan-300 sm:text-2xl md:mt-10 md:text-3xl",
    body:
      "mt-6 max-w-xl space-y-4 text-[15px] leading-7 text-white/75 sm:text-base md:mt-8 md:space-y-5 md:text-lg",
    ctaArea: "mt-8 flex flex-col items-center gap-4 md:mt-10",
    ctaRow: "flex flex-col items-center gap-4 sm:flex-row",
    whatsapp:
      "group flex h-14 items-center justify-center gap-3 rounded-2xl border border-cyan-300/40 bg-cyan-950/20 px-6 text-base font-semibold text-white backdrop-blur-md transition duration-300 hover:scale-[1.02] hover:border-cyan-300/80 hover:bg-cyan-300/10 sm:h-16 sm:gap-4 sm:px-8 sm:text-lg",
    whatsappIcon:
      "flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-200 sm:h-11 sm:w-11",
    locationPill:
      "inline-flex max-w-full items-center gap-3 rounded-full border border-cyan-300/20 bg-cyan-950/20 px-4 py-3 text-xs text-white/65 backdrop-blur-md sm:gap-4 sm:px-6 sm:text-sm",
    locationIcon: "h-4 w-4 shrink-0 text-cyan-300",
    locationText: "truncate",
    locationDot:
      "h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]",
  },

  // Firework portal overlay.
  fireworks: {
    portal: "pointer-events-none fixed inset-0 z-[2147483647]",
  },

  // Contact panel and contact rows.
  contact: {
    wrapper: "relative",
    panel:
      "relative overflow-hidden rounded-[1.5rem] border border-cyan-300/25 bg-cyan-950/20 shadow-[0_0_45px_rgba(34,211,238,0.14)] backdrop-blur-xl sm:rounded-[2rem] md:border-cyan-300/35 md:shadow-[0_0_60px_rgba(34,211,238,0.18)]",
    glow:
      "absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.18),transparent_45%)]",
    header:
      "relative flex items-center justify-between border-b border-cyan-300/10 p-4 sm:p-6 md:p-7",
    badge:
      "inline-flex items-center gap-3 rounded-full border border-cyan-300/20 bg-cyan-950/40 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-cyan-100/70 sm:px-5 sm:text-xs sm:tracking-[0.25em]",
    badgeDot: "h-2 w-2 rounded-full bg-emerald-400",
    fireworkButton:
      "firework-trigger-debug group/firework relative z-20 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-cyan-300/35 bg-cyan-300/10 text-cyan-100 transition duration-300 hover:scale-110 hover:border-cyan-200 hover:bg-cyan-300/20 active:scale-95 sm:h-12 sm:w-12",
    fireworkIcon:
      "relative z-10 h-5 w-5 transition duration-300 group-hover/firework:translate-x-0.5 group-hover/firework:-translate-y-0.5",
    rows: "relative divide-y divide-cyan-300/10",
    footer: "relative p-4 sm:p-6 md:p-7",
    footerBox:
      "flex items-center justify-between gap-4 rounded-2xl border border-cyan-300/15 bg-cyan-950/30 px-4 py-4 text-xs text-cyan-100/70 sm:px-5 sm:text-sm",
    footerContent: "flex min-w-0 items-center gap-3 sm:gap-4",
    footerIcon: "h-4 w-4 shrink-0 text-cyan-300",
    footerText: "leading-5",
    footerHeart: "h-5 w-5 shrink-0 object-contain opacity-90",
  },

  // Individual contact rows.
  contactRow: {
    link:
      "group flex items-center justify-between gap-4 p-4 transition duration-300 hover:bg-cyan-300/5 sm:p-6 md:p-7",
    left: "flex min-w-0 items-center gap-4 sm:gap-5",
    iconBox:
      "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/10 bg-cyan-300/10 text-cyan-100 shadow-[inset_0_0_20px_rgba(34,211,238,0.08)] sm:h-14 sm:w-14",
    textBox: "min-w-0",
    label: "text-base font-semibold text-white sm:text-lg",
    value: "mt-1 truncate font-mono text-xs text-cyan-300 sm:text-sm",
    arrow:
      "h-5 w-5 shrink-0 text-white/70 transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-cyan-200",
  },

  // Bottom blob/status area.
  blob: {
    imageWrapper:
      "pointer-events-none relative z-10 mx-auto flex max-w-7xl justify-center lg:mt-16",
    image:
      "w-[210px] opacity-90 drop-shadow-[0_0_28px_rgba(34,211,238,0.45)] sm:w-[260px] md:w-[360px] md:opacity-95",
    status:
      "relative z-10 mx-auto mt-8 flex max-w-4xl flex-col items-center justify-center gap-4 text-center text-[10px] uppercase tracking-[0.28em] text-cyan-100/60 sm:flex-row sm:gap-8 sm:text-xs sm:tracking-[0.35em]",
    line: "hidden h-px w-40 items-center justify-center bg-cyan-300/30 sm:flex md:w-72",
    lineDot:
      "h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.9)]",
    seeYou: "inline-flex items-center gap-2",
    mishiIcon: "h-5 w-5 object-contain",
  },
};
