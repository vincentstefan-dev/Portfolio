// Styles for ServicesSection.

const glassPanel =
  "rounded-2xl border border-blue-300/20 bg-blue-950/20 shadow-[inset_0_1px_0_rgba(186,230,253,0.12)]";

export const servicesRc = {
  // Main section wrapper: controls section size, padding, overflow, and base cyan text color.
  section:
    "relative min-h-screen w-full overflow-hidden px-5 py-16 text-cyan-300 sm:px-8 lg:px-4 lg:py-3",

  // Background visual layers.
  background: {

    // Cyan technical grid overlay.
    grid: "pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(0,220,255,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(0,220,255,0.16)_1px,transparent_1px)] bg-[size:42px_42px] opacity-40",
  },

  // Inner max-width shell for both mobile and desktop layouts.
  shell: "relative z-10 mx-auto max-w-[1600px]",

  // Mobile and tablet layout, hidden from lg upward.
  mobile: {
    wrapper: "block space-y-5 lg:hidden",

    // Reusable mobile glass panel.
    panel:
      `${glassPanel} p-5 font-mono`,

    eyebrow: "text-xs uppercase tracking-[0.22em] text-cyan-200",
    heading: "mt-6 text-2xl leading-snug text-cyan-300",

    // Mobile about-me mini block.
    aboutHeader: "mb-6 flex items-center justify-between gap-6",
    aboutImageWrapper:
      "relative h-24 w-32 shrink-0 overflow-hidden border border-cyan-400/40 bg-cyan-950/30 shadow-[0_0_24px_rgba(34,211,238,0.15)]",
    aboutImage: "h-full w-full object-cover object-center opacity-90",
    aboutImageOverlay: "absolute inset-0 bg-cyan-400/10",
    aboutLabel:
      "shrink-0 text-right text-sm uppercase tracking-[0.28em] text-cyan-200 drop-shadow-[0_0_10px_rgba(103,232,249,0.55)]",
    aboutText: "max-w-full text-sm leading-7 text-cyan-300/75",

    // Mobile Mishi image.
    mishiWrapper:
      "relative mt-6 max-h-[260px] w-full overflow-hidden rounded-2xl border border-cyan-400/20",

  },

  // Desktop layout, only visible from lg upward.
  desktop: {
    wrapper:
      "hidden min-h-[calc(100svh-1.5rem)] [@media(min-height:36rem)]:h-[calc(100svh-1.5rem)] grid-cols-[minmax(13rem,1fr)_minmax(0,4fr)] gap-2 rounded-[28px] border border-blue-300/25 bg-gradient-to-br from-blue-400/10 via-transparent to-fuchsia-400/10 p-2 xl:p-3 shadow-[0_0_30px_rgba(96,165,250,0.10)] lg:grid",

    // Left desktop sidebar.
    leftAside: `${glassPanel} p-3 font-mono text-xs xl:p-4`,
    leftEyebrow: "mb-2 text-cyan-200",
    leftTextStack: "space-y-2 text-cyan-300/80",

    // Desktop about-me block inside left sidebar.
    aboutBlock: "mt-4 border-t border-cyan-400/25 pt-3",
    aboutHeader: "mb-2 flex flex-wrap items-center justify-between gap-2",
    aboutImageWrapper:
      "relative h-14 w-16 shrink-0 overflow-hidden border border-cyan-400/40 bg-cyan-950/30 shadow-[0_0_24px_rgba(34,211,238,0.15)]",
    aboutImage: "h-full w-full object-cover object-center opacity-90",
    aboutImageOverlay: "absolute inset-0 bg-cyan-400/10",
    aboutLabel:
      "shrink-0 text-right text-cyan-200 drop-shadow-[0_0_10px_rgba(103,232,249,0.55)]",
    aboutText: "leading-5 text-cyan-300/70",
    mishiWrapper: "relative mt-3 w-full",

    // Desktop center panel.
    mainPanel:
      `${glassPanel} relative flex min-h-0 min-w-0 flex-col p-3 font-mono xl:p-5`,
    mainGlow:
      "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,0.08),transparent_55%)]",
    mainContent: "relative z-10",
    headline:
      "mx-auto max-w-3xl text-center text-base leading-snug tracking-[-0.02em] text-cyan-300/70 xl:text-xl",

  },

  // CTA links.
  cta: {
    project:
      "rainbow-link-glow mt-6 inline-flex items-center justify-center border border-cyan-400/40 bg-cyan-300/10 px-5 py-3 text-sm text-cyan-100 transition-colors hover:bg-cyan-300/20 lg:mt-3 lg:px-3 lg:py-2 lg:text-xs",
  },

  // Side information panels used on both mobile and desktop.
  sidePanel: {
    base: `${glassPanel} border-l-violet-300/30 font-mono`,
    mobile: "p-5",
    title:
      "mb-5 text-xs uppercase tracking-[0.22em] text-cyan-200 lg:mb-2 lg:text-xs lg:tracking-normal",
    items: "space-y-4 text-sm text-cyan-300/75 lg:space-y-2 lg:text-xs",
  },
};
