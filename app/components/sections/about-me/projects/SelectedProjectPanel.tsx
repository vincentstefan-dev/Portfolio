import Link from "next/link";
import type { ProjectItem } from "./types";
import { getColorClasses } from "./colors";
import { projects } from "./projectsData";

export default function SelectedProjectPanel({
  selectedProject,
  selectedIndex,
  onPrevious,
  onNext,
  mobile = false,
}: {
  selectedProject: ProjectItem;
  selectedIndex: number;
  onPrevious: () => void;
  onNext: () => void;
  mobile?: boolean;
}) {
  const colors = getColorClasses(selectedProject.color);

  return (
    <aside
      className={`z-30 rounded-[24px] border border-blue-300/25 bg-blue-950/30 shadow-[0_0_44px_rgba(59,130,246,0.22),inset_0_0_32px_rgba(59,130,246,0.08)] backdrop-blur-2xl ${
        mobile
          ? "relative mt-6 p-5"
          : "absolute right-10 top-[25px] w-[320px] p-5"
      }`}
    >
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-violet-300">
          Selected node
        </p>

        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm text-white/50">
          ×
        </span>
      </div>

      <div className="mt-6 flex items-start gap-4">
        <div className="flex h-[84px] w-[84px] shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-2 shadow-[0_0_24px_rgba(34,211,238,0.18)] sm:h-[94px] sm:w-[94px]">
          <img
            src={selectedProject.img}
            alt={selectedProject.title}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] text-emerald-200">
            ● Active
          </span>

          <span
            className={`rounded-full border px-2.5 py-1 text-[10px] ${colors.pill}`}
          >
            {selectedProject.status}
          </span>
        </div>
      </div>

      <h3 className="mt-5 text-xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-2xl">
        {selectedProject.title}
      </h3>

      <p className="mt-4 text-sm leading-6 text-white/60">
        {selectedProject.text}
      </p>

      <div className="mt-5 overflow-hidden rounded-2xl border border-blue-300/15 bg-blue-950/25">
        {[
          {
            label: "Role",
            value: selectedProject.role,
            icon: "◎",
          },
          {
            label: "Scope",
            value: selectedProject.scope,
            icon: "▣",
          },
          {
            label: "Stack",
            value: selectedProject.stack,
            icon: "</>",
          },
        ].map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[30px_54px_1fr] items-start gap-2 border-b border-blue-300/10 px-3 py-4 last:border-b-0 sm:grid-cols-[34px_62px_1fr]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-400/10 font-mono text-[10px] text-blue-300">
              {row.icon}
            </span>

            <p className="text-xs text-white/75">{row.label}</p>

            <p className="text-xs leading-5 text-white/55">{row.value}</p>
          </div>
        ))}
      </div>

      <Link
        href={selectedProject.href}
        className="mt-5 flex items-center justify-center gap-2 rounded-2xl border border-violet-300/35 bg-gradient-to-r from-blue-500/30 to-violet-500/40 px-5 py-3 text-sm text-white shadow-[0_0_24px_rgba(168,85,247,0.25)] transition hover:-translate-y-1 hover:shadow-[0_0_32px_rgba(168,85,247,0.45)]"
      >
        View case study <span>↗</span>
      </Link>

      <div className="mt-5 flex items-center justify-between">
        <p className="text-xs text-white/40">
          {selectedIndex + 1} of {projects.length} nodes
        </p>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onPrevious}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 transition hover:bg-white/10"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={onNext}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 transition hover:bg-white/10"
          >
            ›
          </button>
        </div>
      </div>
    </aside>
  );
}
