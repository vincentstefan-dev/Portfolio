"use client";

import { onNextFrame } from "@/app/components/motion/afterPaint";
import PointerEffect, { SplitHeading } from "@/app/components/motion/PointerEffect";
import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  portfolioSelectedProjectsStyles as rc,
} from "./Styles/portfolio-selected-projects.styles";

import "./portfolio-selected-projects-section.css";

import { bungee } from "./selected-projects/font";
import {
  SECTION_TITLE,
  TITLE_COLORS,
  projects,
} from "./selected-projects/data";
import {
  createDefaultTitleColors,
  createRandomTitleColors,
} from "./selected-projects/titleColors";
import SelectedProjectsBackground from "./selected-projects/SelectedProjectsBackground";
import DesktopCarousel from "./selected-projects/DesktopCarousel";
import MobileCarousel from "./selected-projects/MobileCarousel";
import ProjectDots from "./selected-projects/ProjectDots";

/* ========================================
   MAIN COMPONENT
======================================== */

export default function PortfolioSelectedProjectsSection() {
  const [
    activeIndex,
    setActiveIndex,
  ] = useState(0);

  const [
    isDesktop,
    setIsDesktop,
  ] = useState<
    boolean | null
  >(null);

  const [
    titleColors,
    setTitleColors,
  ] = useState<string[]>(
    createDefaultTitleColors(
      SECTION_TITLE.length,
    ),
  );

  const mobileTrackRef =
    useRef<HTMLDivElement | null>(
      null,
    );

  /* ========================================
     RANDOMIZE TITLE COLORS
  ======================================== */

  useEffect(() => onNextFrame(() => {
    setTitleColors(
      createRandomTitleColors(
        SECTION_TITLE.length,
      ),
    );
  }), []);

  /* ========================================
     DESKTOP BREAKPOINT
  ======================================== */

  useEffect(() => {
    const mediaQuery =
      window.matchMedia(
        "(min-width: 1024px)",
      );

    function updateBreakpoint() {
      setIsDesktop(
        mediaQuery.matches,
      );
    }

    updateBreakpoint();

    mediaQuery.addEventListener(
      "change",
      updateBreakpoint,
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        updateBreakpoint,
      );
    };
  }, []);

  /* ========================================
     MOBILE SCROLL
  ======================================== */

  function scrollMobileTo(
    index: number,
  ) {
    const track =
      mobileTrackRef.current;

    if (!track) {
      return;
    }

    track.scrollTo({
      left:
        index *
        track.clientWidth,

      behavior: "smooth",
    });
  }

  function setProjectIndex(
    index: number,
  ) {
    setActiveIndex(index);

    if (
      isDesktop === false
    ) {
      requestAnimationFrame(
        () => {
          scrollMobileTo(
            index,
          );
        },
      );
    }
  }

  /* ========================================
     NEXT PROJECT
  ======================================== */

  function goToNextProject() {
    const nextIndex =
      (activeIndex + 1) %
      projects.length;

    setProjectIndex(
      nextIndex,
    );
  }

  /* ========================================
     PREVIOUS PROJECT
  ======================================== */

  function goToPreviousProject() {
    const previousIndex =
      activeIndex === 0
        ? projects.length - 1
        : activeIndex - 1;

    setProjectIndex(
      previousIndex,
    );
  }

  /* ========================================
     MOBILE SCROLL UPDATE
  ======================================== */

  function handleMobileScroll() {
    const track =
      mobileTrackRef.current;

    if (
      !track ||
      track.clientWidth === 0
    ) {
      return;
    }

    const nextIndex =
      Math.round(
        track.scrollLeft /
          track.clientWidth,
      );

    if (
      nextIndex !==
        activeIndex &&
      projects[nextIndex]
    ) {
      setActiveIndex(
        nextIndex,
      );
    }
  }

  return (
    <PointerEffect as="section" spritesOnly
      className={`${rc.section} relative overflow-hidden`}
    >
      <SelectedProjectsBackground />

      {/* ========================================
          CONTENT
      ======================================== */}

      <div
        className={`${rc.inner} relative z-10`}
      >
        {/* ========================================
            HEADER
        ======================================== */}

        <div
          className={
            rc.header
          }
        >
          {/* ========================================
              MAIN TITLE
          ======================================== */}

          <SplitHeading as="h2"
            className={`${rc.title} ${bungee.className}`}
            aria-label={
              SECTION_TITLE
            }
          >
            {SECTION_TITLE
              .split(" ")
              .map(
                (
                  word,
                  wordIndex,
                  words,
                ) => {
                  const colorOffset =
                    words
                      .slice(
                        0,
                        wordIndex,
                      )
                      .reduce(
                        (
                          total,
                          previousWord,
                        ) =>
                          total +
                          previousWord.length +
                          1,
                        0,
                      );

                  return (
                    <span
                      key={`${word}-${wordIndex}`}
                      className="inline-block whitespace-nowrap"
                    >
                      {word
                        .split("")
                        .map(
                          (
                            letter,
                            letterIndex,
                          ) => {
                            const colorIndex =
                              colorOffset +
                              letterIndex;

                            return (
                              <span
                                data-lab-glyph={letter}
                                key={`${word}-${letterIndex}`}
                                className={
                                  rc.titleLetter
                                }
                                style={{
                                  color:
                                    titleColors[
                                      colorIndex
                                    ] ??
                                    TITLE_COLORS[
                                      colorIndex %
                                        TITLE_COLORS.length
                                    ],
                                }}
                              >
                                {letter}
                              </span>
                            );
                          },
                        )}

                      {wordIndex <
                        words.length -
                          1 && (
                        <span>
                          &nbsp;
                        </span>
                      )}
                    </span>
                  );
                },
              )}
          </SplitHeading>

          {/* ========================================
              SUBTITLE
          ======================================== */}

          <p
            className={`${rc.subtitle} ${bungee.className}`}
          >
            You could be here too!
            and for a GOOD price!
          </p>
        </div>

        {/* ========================================
            CARDS AREA
        ======================================== */}

        <div
          className={
            rc.cardsArea
          }
        >
          {isDesktop === true && (
            <DesktopCarousel
              activeIndex={activeIndex}
              onPrevious={goToPreviousProject}
              onNext={goToNextProject}
            />
          )}

          {isDesktop === false && (
            <MobileCarousel
              trackRef={mobileTrackRef}
              onScroll={handleMobileScroll}
              onPrevious={goToPreviousProject}
              onNext={goToNextProject}
            />
          )}

          {isDesktop !== null && (
            <ProjectDots
              activeIndex={activeIndex}
              onSelect={setProjectIndex}
            />
          )}
        </div>
      </div>
    </PointerEffect>
  );
}
