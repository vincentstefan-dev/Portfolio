// Styles for ServicesSection.

export const servicesRc = {
  // Main section wrapper: controls section size, padding, overflow, and base cyan text color.
  section:
    "relative min-h-screen w-full overflow-hidden px-5 py-16 text-cyan-300 sm:px-8 lg:px-4 lg:py-10",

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
      "rounded-[28px] border border-cyan-400/30 bg-cyan-950/20 p-5 font-mono shadow-[0_0_35px_rgba(0,220,255,0.12)] backdrop-blur-xl",

    eyebrow: "text-xs uppercase tracking-[0.22em] text-cyan-200",
    heading: "mt-6 text-2xl leading-snug text-cyan-300",

    // Mobile service card stack.
    cardGrid: "grid grid-cols-1 gap-4",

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
    mishiImage: "h-full w-full object-cover opacity-50",

    // Mobile side-panel stack.
    sidePanelGrid: "grid grid-cols-1 gap-4",
  },

  // Desktop layout, only visible from lg upward.
  desktop: {
    wrapper:
      "hidden min-h-[88vh] grid-cols-[260px_1fr_360px] gap-3 border border-cyan-400/35 p-8 shadow-[0_0_45px_rgba(0,220,255,0.16)] lg:grid",

    // Left desktop sidebar.
    leftAside: "border border-cyan-400/30 p-8 font-mono text-sm",
    leftEyebrow: "mb-6 text-cyan-200",
    leftTextStack: "space-y-4 text-cyan-300/80",

    // Desktop about-me block inside left sidebar.
    aboutBlock: "mt-10 border-t border-cyan-400/25 pt-8",
    aboutHeader: "mb-6 flex items-center justify-between gap-5",
    aboutImageWrapper:
      "relative h-20 w-24 shrink-0 overflow-hidden border border-cyan-400/40 bg-cyan-950/30 shadow-[0_0_24px_rgba(34,211,238,0.15)]",
    aboutImage: "h-full w-full object-cover object-center opacity-90",
    aboutImageOverlay: "absolute inset-0 bg-cyan-400/10",
    aboutLabel:
      "shrink-0 text-right text-cyan-200 drop-shadow-[0_0_10px_rgba(103,232,249,0.55)]",
    aboutText: "leading-6 text-cyan-300/70",
    mishiWrapper: "relative mt-6 w-full overflow-hidden",
    mishiImage: "h-[300px] w-full object-cover opacity-50",

    // Desktop center panel.
    mainPanel:
      "relative overflow-hidden border border-cyan-400/30 p-[60px] font-mono",
    mainGlow:
      "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,0.08),transparent_55%)]",
    mainContent: "relative z-10",
    headline:
      "mx-auto max-w-3xl text-center text-xl leading-[1.6] tracking-[-0.02em] text-cyan-300/70 md:text-2xl",

    // Area where the absolute-positioned service cards sit.
    cardStage: "relative z-10 mt-8 h-[560px]",

    // Right desktop sidebar with three stacked panels.
    rightAside: "grid h-full grid-rows-3 gap-3 font-mono",
  },

  // CTA links.
  cta: {
    project:
      "rainbow-link-glow mt-6 inline-flex items-center justify-center border border-cyan-400/40 bg-cyan-300/10 px-5 py-3 text-sm text-cyan-100 transition hover:bg-cyan-300/20",
  },

  // Shared service card styling.
  serviceCard: {
    // Desktop cards are absolute-positioned inside the center panel.
    desktop:
      "absolute w-[260px] border border-cyan-300/35 bg-cyan-950/20 p-6 text-cyan-200 shadow-[inset_0_0_30px_rgba(34,211,238,0.06),0_0_24px_rgba(34,211,238,0.10)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-200/70 hover:bg-cyan-900/25 hover:shadow-[inset_0_0_35px_rgba(34,211,238,0.10),0_0_40px_rgba(34,211,238,0.22)]",

    // Mobile cards are regular stacked cards.
    mobile:
      "relative rounded-2xl border border-cyan-300/35 bg-cyan-950/20 p-6 font-mono text-cyan-200 shadow-[inset_0_0_30px_rgba(34,211,238,0.06),0_0_24px_rgba(34,211,238,0.10)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-200/70 hover:bg-cyan-900/25 hover:shadow-[inset_0_0_35px_rgba(34,211,238,0.10),0_0_40px_rgba(34,211,238,0.22)]",

    number: "text-xs tracking-[0.25em] text-cyan-400/80",
    title: "mt-5 text-xl font-bold text-cyan-100",
    text: "mt-5 text-sm leading-6 text-cyan-300/70",
  },

  // Desktop absolute positions for each service card.
  cardPositions: {
    build: "left-[5%] top-[0px]",
    design: "right-[5%] top-[3px]",
    strategy: "left-[30%] top-[200px]",
    brandLogic: "left-[2%] top-[400px]",
    experiment: "right-[3%] top-[400px]",
  },

  // Decorative corner lines for service cards.
  corners: {
    topLeft:
      "absolute left-[-1px] top-[-1px] h-4 w-4 border-l border-t border-cyan-200/80",
    topRight:
      "absolute right-[-1px] top-[-1px] h-4 w-4 border-r border-t border-cyan-200/80",
    bottomLeft:
      "absolute bottom-[-1px] left-[-1px] h-4 w-4 border-b border-l border-cyan-200/80",
    bottomRight:
      "absolute bottom-[-1px] right-[-1px] h-4 w-4 border-b border-r border-cyan-200/80",
  },

  // Side information panels used on both mobile and desktop.
  sidePanel: {
    base: "border border-cyan-400/30 font-mono",
    desktop: "h-full p-6",
    mobile: "rounded-2xl bg-cyan-950/20 p-5 backdrop-blur-md",
    title:
      "mb-5 text-xs uppercase tracking-[0.22em] text-cyan-200 lg:text-base lg:tracking-normal",
    items: "space-y-4 text-sm text-cyan-300/75",
  },
};
