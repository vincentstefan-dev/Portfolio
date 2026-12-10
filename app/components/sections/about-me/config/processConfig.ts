// Styles for ProcessSection.

export const processRc = {
  // Main process section wrapper.
  section:
    "relative min-h-screen w-full overflow-hidden border border-cyan-400/20 text-white",

  // Background visual layers.
  background: {


    // Technical grid overlay.
    grid: "pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(rgba(34,211,238,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.08)_1px,transparent_1px)] bg-[size:42px_42px] opacity-70",
  },

  // Discount popup placement.
  discount: {
    desktop: "absolute left-4 top-4 z-30 hidden font-mono lg:block",
    mobile: "mx-auto mt-10 flex justify-center lg:hidden",
  },

  // Inner section shell.
  shell:
    "relative z-10 mx-auto max-w-[1450px] px-5 py-16 sm:px-8 md:px-10 md:py-24 lg:px-6",

  // Header block.
  header: {
    wrapper: "text-center",
    eyebrow: "font-mono text-xs text-blue-400 sm:text-sm",
    title:
      "mt-5 text-[50px] font-semibold leading-[0.95] tracking-[-0.04em] text-white sm:text-[60px] md:text-[72px]",
    divider:
      "mx-auto mt-5 h-[3px] w-20 rounded-full bg-blue-400 shadow-[0_0_22px_rgba(96,165,250,0.9)]",
    text: "mx-auto mt-7 max-w-xl text-base leading-7 text-white/55 sm:text-lg sm:leading-8",
  },

  // Mobile card layout.
  mobile: {
    grid: "mt-12 grid grid-cols-1 gap-5 md:hidden",
    card: "relative overflow-hidden rounded-3xl border p-5 shadow-[inset_0_0_28px_rgba(59,130,246,0.06)] backdrop-blur-md",
    cardGlow:
      "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(34,211,238,0.16),transparent_38%)]",
    contentRow: "relative flex items-start gap-4",
    iconBox:
      "flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border bg-white/5 text-2xl backdrop-blur-xl",
    iconSvg: "h-8 w-8 translate-x-[1px] -translate-y-[1px]",
    content: "min-w-0",
    number: "font-mono text-sm",
    title: "mt-2 text-2xl font-semibold text-white",
    text: "mt-3 text-sm leading-7 text-white/60",
    chipBox:
      "relative mt-5 rounded-2xl border border-white/10 bg-black/10 p-3 backdrop-blur-md",
    chipGrid: "flex flex-wrap justify-center gap-2",
    chip: "rounded-full border px-3 py-1.5 text-[11px] font-medium leading-none tracking-wide",
  },

  // Desktop process timeline.
  desktop: {
    wrapper: "relative mt-24 hidden md:block",
    line: "absolute left-[7%] right-[7%] top-[90px] h-[2px] bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-300 shadow-[0_0_18px_rgba(59,130,246,0.7)]",
    grid: "grid grid-cols-4 gap-8 xl:gap-12",
    card: "relative",
    topRow: "mb-8 flex items-center gap-7",
    number: "font-mono text-2xl",
    iconBox:
      "relative flex h-24 w-24 items-center justify-center rounded-[28px] border bg-white/5 text-4xl backdrop-blur-xl",
    iconSvg: "h-10 w-10 translate-x-[1px] -translate-y-[2px]",
    dot: "absolute bottom-[-10px] left-1/2 h-5 w-5 -translate-x-1/2 rounded-full",
    title: "text-2xl font-semibold text-white",
    text: "mt-4 max-w-[260px] text-base leading-7 text-white/60",
    itemBox:
      "mt-8 w-full max-w-[260px] rounded-xl border border-blue-400/20 bg-blue-950/20 p-5 shadow-[inset_0_0_28px_rgba(59,130,246,0.06)] backdrop-blur-md",
    itemStack: "space-y-3 text-sm text-white/65",
  },

  // Bottom divider and final process note.
  footer: {
    divider:
      "mx-auto mt-14 flex max-w-3xl items-center gap-6 text-blue-500/50 md:mt-10 md:gap-8",
    line: "h-px flex-1 bg-blue-400/20",
    star: "text-2xl md:text-3xl",
    text: "mx-auto mt-8 max-w-2xl text-center text-sm leading-7 text-white/35 sm:text-base md:text-lg",
  },
};
