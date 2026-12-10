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
      className={`group relative z-10 block w-full rounded-[24px] border bg-white/5 p-5 text-left backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_60px_rgba(34,211,238,0.25)] ${
        isSelected
          ? colors.selected
          : "border-white/10 shadow-[0_0_28px_rgba(59,130,246,0.16)]"
      }`}
    >
      <span
        className={`absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition group-hover:scale-110 ${colors.badge}`}
      >
        ↗
      </span>

      <div className="flex items-start gap-4">
        <div className="flex h-[116px] w-[116px] shrink-0 items-center justify-center overflow-visible rounded-xl">
          <img
            src={project.img}
            alt={project.title}
            className="h-full w-full object-contain drop-shadow-[0_0_24px_rgba(34,211,238,0.18)]"
          />
        </div>

        <div className="min-w-0 pr-8">
          <p
            className={`mt-1 text-xs font-bold uppercase tracking-[0.08em] ${colors.label}`}
          >
            {project.type}
          </p>

          <h3 className="mt-3 text-xl font-semibold leading-tight text-white">
            {project.title}
          </h3>

          <p className="mt-4 text-sm leading-6 text-white/55">
            {project.text}
          </p>
        </div>
      </div>
    </button>
  );
}
