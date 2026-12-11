import { SplitHeading } from "@/app/components/motion/PointerEffect";
import type { ProjectItem } from "./types";
import { getColorClasses } from "./colors";
import TiltImage from "./TiltImage";

export default function DesktopProjectNode({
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
      aria-pressed={isSelected}
      className={`group relative z-10 block h-full w-full overflow-hidden rounded-2xl border bg-slate-950/65 p-3 text-left transition-colors duration-200 hover:bg-slate-900/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 ${
        isSelected ? colors.selected : "border-white/15"
      }`}
    >
      <span
        className={`absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-sm transition group-hover:scale-110 ${colors.badge}`}
      >
        <span aria-hidden="true">↗</span>
      </span>

      <TiltImage
        src={project.img}
        alt={project.title}
      />

      <p
        className={`mt-2 text-[10px] font-bold uppercase tracking-[0.08em] ${colors.label}`}
      >
        {project.type}
      </p>

      <SplitHeading as="h3"
        className={`mt-2 break-words leading-tight [font-family:var(--about-project-heading)] ${colors.label} ${
          project.size === "featured" ? "text-lg" : "text-[clamp(0.65rem,1vw,0.9rem)]"
        }`}
      >
        {project.title}
      </SplitHeading>

    </button>
  );
}
