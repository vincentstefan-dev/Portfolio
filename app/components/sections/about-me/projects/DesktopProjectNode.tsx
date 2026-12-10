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
      className={`group relative z-10 block rounded-[24px] border bg-white/5 text-left backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_48px_rgba(34,211,238,0.25)] ${
      project.size === "featured" ? "w-[250px] min-h-[410px] p-7" : "w-[185px] min-h-[390px] p-5"      } ${
        isSelected
          ? colors.selected
          : "border-white/10 shadow-[0_0_22px_rgba(59,130,246,0.16)]"
      }`}
    >
      <span
        className={`absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-sm transition group-hover:scale-110 ${colors.badge}`}
      >
        ↗
      </span>

      <TiltImage
        src={project.img}
        alt={project.title}
        isFeatured={project.size === "featured"}
      />

      <p
        className={`mt-2 text-[10px] font-bold uppercase tracking-[0.08em] ${colors.label}`}
      >
        {project.type}
      </p>

      <h3
        className={`mt-2 font-semibold text-white ${
          project.size === "featured" ? "text-xl" : "text-base"
        }`}
      >
        {project.title}
      </h3>

      <p className="mt-3 text-xs leading-5 text-white/55">{project.text}</p>
    </button>
  );
}
