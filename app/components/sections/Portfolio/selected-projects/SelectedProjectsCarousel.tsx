"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioSelectedProjectsStyles as rc } from "../Styles/portfolio-selected-projects.styles";
import { projects } from "./data";
import DesktopCarousel from "./DesktopCarousel";
import MobileCarousel from "./MobileCarousel";
import ProjectDots from "./ProjectDots";

export default function SelectedProjectsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const scrollFrame = useRef<number | null>(null);

  useEffect(() => {
    const breakpoint = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(breakpoint.matches);
    update();
    breakpoint.addEventListener("change", update);
    return () => {
      breakpoint.removeEventListener("change", update);
      if (scrollFrame.current !== null) cancelAnimationFrame(scrollFrame.current);
    };
  }, []);

  function selectProject(index: number) {
    setActiveIndex(index);
    if (isDesktop !== false) return;
    if (scrollFrame.current !== null) cancelAnimationFrame(scrollFrame.current);
    scrollFrame.current = requestAnimationFrame(() => {
      scrollFrame.current = null;
      const track = mobileTrackRef.current;
      track?.scrollTo({ left: index * track.clientWidth, behavior: "smooth" });
    });
  }

  function handleMobileScroll() {
    const track = mobileTrackRef.current;
    if (!track?.clientWidth) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (projects[index] && index !== activeIndex) setActiveIndex(index);
  }

  const onPrevious = () => selectProject((activeIndex - 1 + projects.length) % projects.length);
  const onNext = () => selectProject((activeIndex + 1) % projects.length);

  return (
    <div className={rc.cardsArea}>
      {isDesktop === true && <DesktopCarousel activeIndex={activeIndex} onPrevious={onPrevious} onNext={onNext} />}
      {isDesktop === false && <MobileCarousel trackRef={mobileTrackRef} onScroll={handleMobileScroll} onPrevious={onPrevious} onNext={onNext} />}
      {isDesktop !== null && <ProjectDots activeIndex={activeIndex} onSelect={selectProject} />}
    </div>
  );
}
