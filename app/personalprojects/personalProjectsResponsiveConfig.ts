// app/personalprojects/personalProjectsResponsiveConfig.ts

export const personalProjectsRc = {
  main: "relative min-h-screen overflow-hidden bg-black text-white",

  centerWrap:
    "flex min-h-screen items-center justify-center px-5 pb-28 pt-24 sm:px-6 md:px-8 lg:px-10",

  nav: "w-full max-w-7xl",

  grid:
    "grid w-full place-items-center gap-8 sm:grid-cols-2 sm:gap-10 md:gap-12 lg:grid-cols-4 lg:gap-16",

  link:
    "group flex flex-col items-center gap-2 rounded-2xl px-2 py-3 text-center transition duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-white/60",

  label:
    "mt-2 text-xs text-white/70 sm:text-sm md:text-base",
} as const;