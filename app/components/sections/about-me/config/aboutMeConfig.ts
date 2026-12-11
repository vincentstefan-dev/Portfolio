// Styles for AboutSection (hero / intro).

export const aboutMeRc = {
  // Main section wrapper: controls full section size, padding, overflow, and base text color.
  section:
    "relative min-h-svh w-full overflow-hidden px-5 py-14 sm:py-20 text-white sm:px-8 md:px-10 lg:px-12 lg:py-[clamp(1.5rem,5svh,3.5rem)] xl:px-16",

  // Background visual layer: grid texture and glowing radial gradients.
  background: {
    // Full absolute background container.
    wrapper: "pointer-events-none absolute inset-0 opacity-40",

    // Cyan grid pattern.
    grid: "absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.08)_1px,transparent_1px)] bg-[size:42px_42px]",

  },

  // Right vertical index rail, only visible on xl screens.
  rail: {
    wrapper:
      "pointer-events-none absolute right-8 top-1/2 z-[35] hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex",
    dotActive:
      "h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.9)]",
    lineTop: "h-20 w-px bg-gradient-to-b from-cyan-300/60 to-transparent",
    text: "font-mono text-[10px] uppercase tracking-[0.3em] text-blue-100/40 [writing-mode:vertical-rl]",
    lineBottom:
      "h-20 w-px bg-gradient-to-b from-transparent to-cyan-300/60",
    dotInactive: "h-2 w-2 rounded-full border border-cyan-300/60",
  },

    // Large decorative background images shown only on desktop.
    decorativeImages: {
      // Rear decorative image.
      backWrapper:
        "pointer-events-none absolute right-[-25%] top-[clamp(-8rem,calc(30svh-18rem),0rem)] z-[12] hidden lg:block",
      backImage:
        "h-[720px] w-auto object-contain opacity-50 mix-blend-luminosity drop-shadow-[0_0_30px_rgba(96,165,250,0.22)] xl:h-[860px]",

      // Front decorative image.
      frontWrapper:
        "pointer-events-none absolute right-[-20%] top-[-20px] z-[12] hidden lg:block",
      frontImage:
        "h-[1000px] w-auto object-contain opacity-55 mix-blend-luminosity drop-shadow-[0_0_45px_rgba(59,130,246,0.25)] xl:h-[1050px]",
    },

  // Main profile image setup, separated between desktop and mobile.
// Main profile image setup, separated between desktop and mobile.
    profile: {
      desktopWrapper:
        "pointer-events-none absolute bottom-0 right-[6%] z-10 hidden lg:block",
      desktopInner: "relative h-[1100px] w-[1100px]",
      desktopImage:
        "absolute bottom-[-20px] left-1/2 z-20 h-[720px] -translate-x-1/2 object-contain opacity-65 drop-shadow-[0_0_60px_rgba(59,130,246,0.35)]",

      mobileWrapper:
        "pointer-events-none relative z-10 -mt-2 flex justify-center lg:hidden",
      mobileImage:
        "h-[230px] w-auto object-contain opacity-75 drop-shadow-[0_0_45px_rgba(59,130,246,0.35)]",
    },

  // Main content layout.
  layout: {
    // Overall section grid: one column on mobile, two-column layout on desktop.
    grid: "relative z-40 mx-auto grid min-h-0 w-full max-w-[1800px] grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(360px,500px)_1fr] lg:min-h-[calc(100svh-2*clamp(1.5rem,5svh,3.5rem))] lg:items-stretch",

    // Left column: headline, paragraph, CTA buttons, mobile profile image.
    leftColumn: "flex max-w-[520px] flex-col justify-start",

    // Right column: skill/project/contact cards.
    rightColumn:
      "relative z-50 flex min-w-0 flex-col justify-end lg:pl-8 xl:pl-14",
  },

  // Text styling for the main intro copy.
  text: {
    eyebrow: "mb-5 text-sm uppercase lg:mb-3 tracking-[0.42em] text-blue-200/60",
    title:
      "text-[clamp(2rem,11vw,3rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-white sm:text-[56px] lg:text-[clamp(2.25rem,6.2svh,3.5rem)]",
    divider:
      "mt-7 h-[3px] w-28 rounded-full lg:mt-4 bg-blue-400 shadow-[0_0_18px_rgba(96,165,250,0.9)]",
    subtitle: "mt-9 text-2xl font-semibold text-white lg:mt-5",
    paragraph: "mt-5 text-base leading-8 text-white/70 lg:mt-3 lg:leading-6",
  },

  // CTA button layout and styles.
  cta: {
    row: "mt-8 flex flex-wrap items-center gap-5 lg:mt-5",
    primary:
      "inline-flex items-center gap-3 rounded-xl border border-blue-400/35 bg-blue-500/10 px-7 py-3 text-sm text-white/85 backdrop-blur-md transition hover:-translate-y-1 hover:bg-blue-400/20 hover:shadow-[0_0_25px_rgba(59,130,246,0.35)]",
    secondary:
      "inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-7 py-3 text-sm text-white/60 backdrop-blur-md transition hover:-translate-y-1 hover:border-blue-300/35 hover:bg-blue-300/10 hover:text-white hover:shadow-[0_0_22px_rgba(96,165,250,0.22)]",
  },

  // Bottom/right info cards.
  cards: {
    // Card grid: stacked on mobile, three columns from md upward.
    grid: "grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3",

    // Regular card.
    card: "rounded-2xl border border-blue-300/20 bg-blue-950/30 p-4 backdrop-blur-md xl:p-5",

    // Center-aligned card, used for the online links card.
    cardCentered:
      "rounded-2xl border border-blue-300/20 bg-blue-950/30 p-4 text-center backdrop-blur-md lg:col-span-2 xl:col-span-1 xl:p-5",

    icon: "mb-3 h-7 w-7 text-blue-300",
    iconCentered: "mx-auto mb-3 h-7 w-7 text-blue-300",
    title: "text-xl font-semibold",
    body: "mt-3 text-[15px] leading-6 text-white/60",
    smallBody: "mt-3 text-[14.6px] leading-6 text-white/60",
    flowerWrapper: "mt-4 flex justify-center",
  },
};
