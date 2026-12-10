import type { ProjectItem } from "./types";

export function getColorClasses(color: ProjectItem["color"]) {
  const map = {
    violet: {
      label: "text-violet-400",
      badge: "bg-violet-500/40 shadow-[0_0_18px_rgba(168,85,247,0.7)]",
      selected:
        "border-violet-400/70 shadow-[0_0_55px_rgba(168,85,247,0.45)]",
      pill: "border-violet-300/20 bg-violet-400/10 text-violet-200",
    },
    pink: {
      label: "text-pink-400",
      badge: "bg-pink-500/40 shadow-[0_0_18px_rgba(236,72,153,0.7)]",
      selected:
        "border-pink-400/70 shadow-[0_0_55px_rgba(236,72,153,0.35)]",
      pill: "border-pink-300/20 bg-pink-400/10 text-pink-200",
    },
      green: {
        label: "text-[#9bbc0f]",
        badge: "bg-[#8bac0f]/35 shadow-[0_0_18px_rgba(155,188,15,0.6)]",
        selected:
          "border-[#9bbc0f]/70 shadow-[0_0_55px_rgba(155,188,15,0.35)]",
        pill: "border-[#9bbc0f]/25 bg-[#8bac0f]/10 text-[#c4df2f]",
      },
    blue: {
      label: "text-blue-400",
      badge: "bg-blue-500/35 shadow-[0_0_18px_rgba(59,130,246,0.7)]",
      selected:
        "border-blue-400/70 shadow-[0_0_55px_rgba(59,130,246,0.35)]",
      pill: "border-blue-300/20 bg-blue-400/10 text-blue-200",
    },
    slate: {
      label: "text-slate-300",
      badge: "bg-slate-500/35 shadow-[0_0_18px_rgba(148,163,184,0.55)]",
      selected:
        "border-slate-300/60 shadow-[0_0_55px_rgba(148,163,184,0.28)]",
      pill: "border-slate-300/20 bg-slate-400/10 text-slate-200",
    },
  };

  return map[color];
}
