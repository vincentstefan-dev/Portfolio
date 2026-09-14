export const portfolioPageStyles = {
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
} as const;