import Image from "next/image";
import { SplitHeading } from "@/app/components/motion/PointerEffect";
import type { ProjectItem } from "./types";
import { getColorClasses } from "./colors";

export default function MobileProjectCard({
  project,
  isSelected,
  onSelect,
}: {
  project: ProjectItem;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const colors = getColorClasses(project.color);

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-expanded={isSelected}
      className={`group relative z-10 block w-full rounded-2xl border bg-slate-950/65 p-3 text-left transition-colors hover:bg-slate-900/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 ${
        isSelected
          ? colors.selected
          : "border-white/10 shadow-[0_0_28px_rgba(59,130,246,0.16)]"
      }`}
    >
      <span
        className={`absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 transition group-hover:scale-110 ${colors.badge}`}
      >
        <span aria-hidden="true">{isSelected ? "↓" : "↗"}</span>
      </span>

      <div className="flex items-center gap-3">
        <div className="flex h-24 w-[clamp(5rem,27vw,10rem)] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-blue-950/25 p-2">
          <Image width={160} height={120} sizes="160px"
            src={project.img}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain drop-shadow-[0_0_24px_rgba(34,211,238,0.18)]"
          />
        </div>

        <div className="min-w-0 pr-8">
          <p
            className={`mt-1 text-xs font-bold uppercase tracking-[0.08em] ${colors.label}`}
          >
            {project.type}
          </p>

          <SplitHeading as="h3" className={`mt-3 break-words text-base leading-tight [font-family:var(--about-project-heading)] sm:text-xl ${colors.label}`}>
            {project.title}
          </SplitHeading>

        </div>
      </div>
    </button>
  );
}
