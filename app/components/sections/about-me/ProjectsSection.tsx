"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { ProjectItem } from "./projects/types";
import { projects } from "./projects/projectsData";
import DesktopProjectNode from "./projects/DesktopProjectNode";
import MobileProjectCard from "./projects/MobileProjectCard";
import SelectedProjectPanel from "./projects/SelectedProjectPanel";

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem>(
    projects[0]
  );

  const selectedIndex = projects.findIndex(
    (project) => project.title === selectedProject.title
  );

  const goToPreviousProject = () => {
    setSelectedProject(
      projects[(selectedIndex - 1 + projects.length) % projects.length]
    );
  };

  const goToNextProject = () => {
    setSelectedProject(projects[(selectedIndex + 1) % projects.length]);
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden px-5 py-16 text-white sm:px-8 lg:px-6 lg:py-24">
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(rgba(34,211,238,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.08)_1px,transparent_1px)] bg-[size:42px_42px] opacity-70" />

      <div className="relative z-10 mx-auto max-w-[1500px]">
        {/* MOBILE / TABLET VERSION */}
        <div className="block lg:hidden">
          <div className="rounded-[28px] border border-blue-300/20 bg-blue-950/20 p-5 shadow-[0_0_35px_rgba(59,130,246,0.16)] backdrop-blur-xl">
            <p className="font-mono text-xs text-blue-400">/ selected work</p>

            <h2 className="mt-5 text-[42px] font-semibold leading-[0.95] tracking-[-0.04em] text-white">
              Current Projects
            </h2>

            <div className="mt-5 h-[3px] w-20 rounded-full bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.9)]" />

            <p className="mt-7 text-base leading-7 text-white/55">
              A selection of projects I&apos;ve worked on.
              Connected by curiosity, creativity and code.
            </p>

            <Link
              href="/portfolio"
              className="mt-7 inline-flex items-center gap-4 rounded-2xl border border-blue-400/40 bg-blue-500/10 px-6 py-3 text-sm text-white/80 backdrop-blur-md transition hover:-translate-y-1 hover:bg-blue-500/20 hover:shadow-[0_0_25px_rgba(59,130,246,0.35)]"
            >
              View all projects <span>↗</span>
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4">
            {projects.map((project) => (
              <MobileProjectCard
                key={project.title}
                project={project}
                isSelected={selectedProject.title === project.title}
                onSelect={() => setSelectedProject(project)}
              />
            ))}
          </div>

          <SelectedProjectPanel
            selectedProject={selectedProject}
            selectedIndex={selectedIndex}
            onPrevious={goToPreviousProject}
            onNext={goToNextProject}
            mobile
          />

          <div className="mx-auto mt-14 flex max-w-3xl items-center gap-6 text-blue-500/50">
            <div className="h-px flex-1 bg-blue-400/20" />
            <span className="text-2xl">✶</span>
            <div className="h-px flex-1 bg-blue-400/20" />
          </div>

          <p className="mt-6 text-center text-sm leading-7 text-white/40">
            More projects, experiments and ideas are always in the works.
          </p>
        </div>

        {/* DESKTOP VERSION */}
        <div className="hidden lg:block">
          <div className="absolute left-0 top-8 max-w-[330px]">
            <p className="font-mono text-sm text-blue-400">/ selected work</p>

            <h2 className="mt-5 text-5xl font-semibold tracking-[-0.04em] text-white">
              Current Projects
            </h2>

            <div className="mt-5 h-[3px] w-20 rounded-full bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.9)]" />

            <p className="mt-8 text-lg leading-8 text-white/55">
              A selection of projects I&apos;ve worked on.
              Connected by curiosity, creativity and code.
            </p>

            <Link
              href="/portfolio"
              className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-blue-400/40 bg-blue-500/10 px-7 py-3 text-white/80 backdrop-blur-md transition hover:-translate-y-1 hover:bg-blue-500/20 hover:shadow-[0_0_25px_rgba(59,130,246,0.35)]"
            >
              View all projects <span>↗</span>
            </Link>
          </div>

          <div className="relative mx-auto h-[900px] max-w-[1120px] -translate-x-[170px]">
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
              viewBox="0 0 1150 900"
              fill="none"
            >
              <path
                d="M160 430 C300 360, 320 500, 450 360 C560 250, 650 330, 760 250 C870 165, 930 230, 1000 150"
                stroke="rgba(59,130,246,0.55)"
                strokeWidth="2"
                strokeDasharray="6 10"
              />
              <path
                d="M570 335 C680 390, 750 360, 855 430"
                stroke="rgba(59,130,246,0.45)"
                strokeWidth="2"
                strokeDasharray="6 10"
              />
              <path
                d="M570 335 C600 455, 500 520, 420 590"
                stroke="rgba(59,130,246,0.4)"
                strokeWidth="2"
                strokeDasharray="6 10"
              />
              <path
                d="M570 335 C620 500, 710 510, 740 620"
                stroke="rgba(59,130,246,0.4)"
                strokeWidth="2"
                strokeDasharray="6 10"
              />
              <path
                d="M705 315 C830 340, 930 310, 1085 335"
                stroke="rgba(168,85,247,0.7)"
                strokeWidth="2"
              />
            </svg>

            {projects.map((project) => {
              const isSelected = selectedProject.title === project.title;

              return (
                <div key={project.title} className={`absolute ${project.pos}`}>
                  <DesktopProjectNode
                    project={project}
                    isSelected={isSelected}
                    onSelect={() => setSelectedProject(project)}
                  />
                </div>
              );
            })}
          </div>

          <SelectedProjectPanel
            selectedProject={selectedProject}
            selectedIndex={selectedIndex}
            onPrevious={goToPreviousProject}
            onNext={goToNextProject}
          />

            <div className="mx-auto mt-[80px] flex max-w-3xl items-center gap-8">
              <div className="h-px flex-1 bg-blue-400/20" />
              <img
                src="/Gifs/mystar.gif"
                alt="divider gif"
                className="h-10 w-10 object-contain opacity-80"
              />
              <div className="h-px flex-1 bg-blue-400/20" />
            </div>
        </div>
      </div>
    </section>
  );
}
