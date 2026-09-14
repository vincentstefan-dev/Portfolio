export const portfolioIconNavStyles = {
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
} as const;