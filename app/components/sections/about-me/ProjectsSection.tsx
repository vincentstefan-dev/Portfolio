"use client";

import { SplitHeading } from "@/app/components/motion/PointerEffect";
import { Fragment, useEffect, useId, useRef, useState } from "react";
import { Bungee } from "next/font/google";
import Link from "next/link";
import { projects } from "./projects/projectsData";
import DesktopProjectNode from "./projects/DesktopProjectNode";
import MobileProjectCard from "./projects/MobileProjectCard";
import SelectedProjectPanel from "./projects/SelectedProjectPanel";

import { AsciiLine, AsciiStar, useAsciiPlayback } from "@/app/components/motion/AsciiArt";
import ascii from "@/app/components/motion/asciiArt.module.css";

const bungee = Bungee({ subsets: ["latin"], weight: "400", variable: "--about-project-heading" });
function ProjectSignals({ selectedIndex }: { selectedIndex: number }) {
  const id = useId();
  const svgRef = useRef<SVGSVGElement>(null);
  const [paths, setPaths] = useState<string[]>([]);

  useEffect(() => {
    const svg = svgRef.current;
    const explorer = svg?.parentElement;
    const inspector = explorer?.querySelector("[data-project-inspector]");
    if (!svg || !explorer || !inspector) return;

    const nodes = [...explorer.querySelectorAll("[data-project-node]")];

    function measure() {
      if (!svg || !inspector) return;
      const bounds = svg.getBoundingClientRect();
      if (!bounds.width) return;
      const panel = inspector.getBoundingClientRect();
      const endX = panel.left - bounds.left;
      const endY = panel.top - bounds.top + 44;
      setPaths(nodes.map((node) => {
        const card = node.getBoundingClientRect();
        const x = card.right - bounds.left;
        const y = card.top + card.height / 2 - bounds.top;
        const bend = x + (endX - x) * 0.62;
        return `M${x},${y} C${bend},${y} ${bend},${endY} ${endX},${endY}`;
      }));
    }

    const observer = new ResizeObserver(measure);
    observer.observe(explorer);
    nodes.forEach((node) => observer.observe(node));
    measure();
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={svgRef}
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      aria-hidden="true"
      data-process-motion
    >
      <defs>
        {paths.map((path, index) => <path key={index} id={`${id}-${index}`} d={path} />)}
      </defs>
      {paths.map((_, index) => (
        <g key={index} className={index === selectedIndex ? ascii.signals : "opacity-15"}>
          <text fill={index === selectedIndex ? "#39d2e6" : "#8cb9f0"} fontFamily="monospace" fontSize="13">
            <textPath href={`#${id}-${index}`} xmlSpace="preserve">
              {"->  ".repeat(110)}
            </textPath>
          </text>
        </g>
      ))}
    </svg>
  );
}

function ProjectDivider({ className }: { className: string }) {
  return (
    <div className={`mx-auto flex max-w-3xl items-center gap-6 ${className}`}>
      <AsciiLine className="min-w-0 flex-1" />
      <AsciiStar className="shrink-0 text-[#FFD22E]" />
      <AsciiLine className="min-w-0 flex-1" />
    </div>
  );
}

export default function ProjectsSection() {
  const sectionRef = useAsciiPlayback();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedProject = projects[selectedIndex];

  function move(delta: number) {
    setSelectedIndex((current) => (current + delta + projects.length) % projects.length);
  }

  return (
    <section ref={sectionRef} className={`${bungee.variable} relative min-h-screen w-full overflow-hidden px-5 py-16 text-white sm:px-8 lg:px-6 lg:py-20`}>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.08)_1px,transparent_1px)] bg-[size:42px_42px] opacity-70" />

      <div className="relative mx-auto max-w-[1500px]">
        <div className="relative lg:grid lg:grid-cols-[minmax(10rem,0.9fr)_minmax(0,3fr)_minmax(15rem,1.35fr)] lg:items-start lg:gap-5 xl:gap-8">
          <ProjectSignals selectedIndex={selectedIndex} />

          <header className="relative rounded-[28px] border border-blue-300/20 bg-blue-950/20 p-5 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:pt-4">
            <p className="font-mono text-xs text-blue-400 sm:text-sm">/ selected work</p>
            <SplitHeading as="h2" className="mt-4 text-[clamp(1.7rem,2.2vw,2.65rem)] leading-tight [font-family:var(--about-project-heading)]">
              <span className="text-[#2688FF]">Current</span>{" "}
              <span className="text-[#FF2A8A]">Projects</span>
            </SplitHeading>
            <div className="mt-5 h-[3px] w-20 rounded-full bg-blue-500" />
            <p className="mt-5 max-w-xs text-base leading-7 text-white/65">
              A selection of projects I&apos;ve worked on, connected by curiosity, creativity and code.
            </p>
            <Link
              href="/portfolio"
              className="mt-6 inline-flex items-center gap-3 rounded-xl border border-blue-400/40 bg-blue-500/10 px-4 py-2.5 text-sm text-white/85 transition-colors hover:bg-blue-500/20"
            >
              View all projects <span aria-hidden="true">↗</span>
            </Link>
          </header>

          <div className="relative mt-5 grid gap-3 lg:hidden">
            {projects.map((project, index) => (
              <Fragment key={project.title}>
                <MobileProjectCard
                  project={project}
                  isSelected={selectedIndex === index}
                  onSelect={() => setSelectedIndex(index)}
                />
                {selectedIndex === index && (
                  <SelectedProjectPanel selectedProject={selectedProject} selectedIndex={selectedIndex} mobile />
                )}
              </Fragment>
            ))}
          </div>

          <div className="relative hidden min-w-0 grid-cols-3 items-stretch gap-2 lg:grid xl:grid-cols-4 xl:gap-3">
            {projects.map((project, index) => (
              <div
                key={project.title}
                data-project-node
                className={`min-w-0 ${project.size === "featured" ? "col-span-2" : ""} ${index === 2 || index === 5 ? "xl:translate-y-2" : ""}`}
              >
                <DesktopProjectNode
                  project={project}
                  isSelected={selectedIndex === index}
                  onSelect={() => setSelectedIndex(index)}
                />
              </div>
            ))}
          </div>

          <div data-project-inspector className="relative hidden min-w-0 lg:block">
            <SelectedProjectPanel
              selectedProject={selectedProject}
              selectedIndex={selectedIndex}
              onPrevious={() => move(-1)}
              onNext={() => move(1)}
            />
          </div>
        </div>

        <ProjectDivider className="mt-12" />
        <p className="mt-5 text-center text-sm leading-7 text-white/40">
          More projects, experiments and ideas are always in the works.
        </p>
      </div>
    </section>
  );
}
