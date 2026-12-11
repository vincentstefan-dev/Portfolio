"use client";

import Link from "next/link";
import { House } from "lucide-react";

import ThemedBackground from "@/app/components/template/theme/ThemedBackground";
import PageTransitionWrapper from "@/app/components/template/layout/PageTransitionWrapper";
import SiteSignature from "@/app/components/hero/SiteSignature";

import { usePageTransition } from "@/app/components/template/layout/usePageTransition";

import AboutSection from "@/app/components/sections/about-me/AboutSection";
import ServicesSection from "@/app/components/sections/about-me/ServicesSection";
import ProcessSection from "@/app/components/sections/about-me/ProcessSection";
import ProjectsSection from "@/app/components/sections/about-me/ProjectsSection";
import GoodbyeSection from "@/app/components/sections/about-me/GoodbyeSection";

export default function CleanPage() {
  const isInitialBlur = usePageTransition();

  return (
    <main className="relative overflow-x-clip text-white">
      <ThemedBackground />

      <PageTransitionWrapper isBlurred={isInitialBlur}>
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <ProjectsSection />
        <GoodbyeSection />
        <SiteSignature fontClass="" />
      </PageTransitionWrapper>

      {/* BACK BUTTON */}
      <div className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-[max(1.5rem,env(safe-area-inset-right))] z-50">
        <Link
          href="/"
          aria-label="Return to home"
          className="group flex h-11 w-11 items-center justify-center rounded-full backdrop-blur-md transition hover:bg-white/50"
        >
          <House
            className="h-5 w-5 text-white transition-transform duration-100 group-hover:scale-110"
            strokeWidth={1.5}
          />
        </Link>
      </div>
    </main>
  );
}