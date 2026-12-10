"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Image from "next/image";
import Link from "next/link";
import { Bungee } from "next/font/google";

import {
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import {
  portfolioSelectedProjectsStyles as rc,
} from "./Styles/portfolio-selected-projects.styles";

import "./portfolio-selected-projects-section.css";

/* ========================================
   FONT
======================================== */

const bungee = Bungee({
  subsets: ["latin"],
  weight: "400",
});

/* ========================================
   TYPES
======================================== */

type ProjectCard = {
  number: string;
  title: string;
  category: string;
  href: string;
  image: string;
  imagePosition: string;
};

type DecorativeWebp = {
  id: string;
  src: string;
  positionClass: string;
  animationClass: string;
};

/* ========================================
   COLORS
======================================== */

const TITLE_COLORS = [
  "#2688FF",
  "#FF2A8A",
  "#FF3048",
  "#31E626",
  "#FFD22E",
  "#FF9F1C",
  "#39D2E6",
] as const;

const SECTION_TITLE =
  "Check out this cool projects!";

/* ========================================
   PROJECTS
======================================== */

const projects: ProjectCard[] = [
  {
    number: "01",
    title: "Koyote",
    category:
      "Brand Identity • Small business Project",
    href: "/portfolio",
    image: "/3TO6/KOYOTEFINAL.webp",
    imagePosition: "center",
  },

  {
    number: "02",
    title: "SHE",
    category:
      "Brand Identity • Small business project",
    href: "/portfolio/SHE",
    image: "/3TO6/SHE.webp",
    imagePosition: "center",
  },

  {
    number: "03",
    title: "Pixelate",
    category:
      "Web-based app • Image manipulation",
    href: "/portfolio/antonia",
    image: "/3TO6/PIXEL.webp",
    imagePosition: "center",
  },

  {
    number: "04",
    title: "Astronaut",
    category:
      "Small click-based story • Built with Pixelate",
    href: "/coolstuff/Astronaut",
    image: "/3TO6/astronaut.webp",
    imagePosition: "center",
  },

  {
    number: "05",
    title: "The concept of I",
    category: "Personal Blog",
    href: "/personalprojects/blog",
    image: "/3TO6/babyfinal.gif",
    imagePosition: "center",
  },
];

/* ========================================
   DECORATIVE WEBPS

   MOBILE:
   Four decorations surround the complete
   title + subtitle area.

   DESKTOP:
   Existing positions remain unchanged.
======================================== */

const decorativeWebps: DecorativeWebp[] = [
  /* ========================================
     UPPER LEFT — PAINT SPRAY
  ======================================== */

  {
    id: "top-left",
    src: "/website-icons/paintspray.webp",

    positionClass:
      "left-[-2%] top-[5%] w-[80px] " +
      "sm:left-[6%] sm:top-[10%] sm:w-[40px] " +
      "lg:left-[17%] lg:top-[28%] lg:w-[150px] " +
      "xl:w-[150px]",

    animationClass:
      "selected-projects-png-float--one",
  },

  /* ========================================
     UPPER RIGHT — MOON
  ======================================== */

  {
    id: "top-center-right",
    src: "/website-icons/moon.webp",

    positionClass:
      "right-[4%] top-[20%] w-[38px] " +
      "sm:right-[6%] sm:top-[10%] sm:w-[46px] " +
      "lg:right-auto lg:left-[73%] lg:top-[3%] lg:w-[100px] " +
      "xl:w-[200px]",

    animationClass:
      "selected-projects-png-float--two",
  },

  /* ========================================
     LOWER RIGHT — LIGHTBULB
  ======================================== */

  {
    id: "top-right",
    src: "/website-icons/lightbulb.webp",

    positionClass:
      "right-[3%] top-[2%] w-[57px] " +
      "sm:right-[8%] sm:top-[30%] sm:w-[34px] " +
      "lg:right-[11%] lg:top-[27%] lg:w-[105px] " +
      "xl:w-[200px]",

    animationClass:
      "selected-projects-png-float--three",
  },

  /* ========================================
     LOWER LEFT — PAINT BUCKET
  ======================================== */

  {
    id: "bottom-center",
    src: "/website-icons/paintbucket.webp",

    positionClass:
      "left-[6%] top-[15%] w-[60px] " +
      "sm:left-[8%] sm:top-[30%] sm:w-[38px] " +
      "lg:top-auto lg:bottom-[0%] lg:left-[41%] lg:w-[115px] " +
      "xl:w-[200px]",

    animationClass:
      "selected-projects-png-float--four",
  },
];

/* ========================================
   DEFAULT TITLE COLORS
======================================== */

function createDefaultTitleColors(
  length: number,
) {
  return Array.from(
    { length },
    (_, index) =>
      TITLE_COLORS[
        index %
          TITLE_COLORS.length
      ],
  );
}

/* ========================================
   RANDOM TITLE COLORS
======================================== */

function createRandomTitleColors(
  length: number,
) {
  const colors: string[] = [];

  for (
    let index = 0;
    index < length;
    index += 1
  ) {
    const previousColor =
      colors[index - 1];

    const availableColors =
      TITLE_COLORS.filter(
        (color) =>
          color !== previousColor,
      );

    const randomIndex =
      Math.floor(
        Math.random() *
          availableColors.length,
      );

    colors.push(
      availableColors[
        randomIndex
      ],
    );
  }

  return colors;
}

/* ========================================
   MULTICOLOR PROJECT TITLE
======================================== */

function MulticolorProjectTitle({
  title,
  colorOffset = 0,
}: {
  title: string;
  colorOffset?: number;
}) {
  return (
    <span aria-label={title}>
      {title
        .split(" ")
        .map(
          (
            word,
            wordIndex,
            words,
          ) => {
            const previousLetters =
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
                    previousWord.length,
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
                      const paletteIndex =
                        (
                          previousLetters +
                          letterIndex +
                          colorOffset
                        ) %
                        TITLE_COLORS.length;

                      return (
                        <span
                          key={`${letter}-${letterIndex}`}
                          className="inline-block"
                          style={{
                            color:
                              TITLE_COLORS[
                                paletteIndex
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
    </span>
  );
}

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

  useEffect(() => {
    setTitleColors(
      createRandomTitleColors(
        SECTION_TITLE.length,
      ),
    );
  }, []);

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

  /* ========================================
     DESKTOP CARD POSITION
  ======================================== */

  function getDesktopCardPosition(
    index: number,
  ) {
    const total =
      projects.length;

    const offset =
      (
        index -
        activeIndex +
        total
      ) %
      total;

    if (offset === 0) {
      return "selected-projects-desktop-card--left";
    }

    if (offset === 1) {
      return "selected-projects-desktop-card--center";
    }

    if (offset === 2) {
      return "selected-projects-desktop-card--right";
    }

    if (offset === 3) {
      return "selected-projects-desktop-card--off-right";
    }

    return "selected-projects-desktop-card--off-left";
  }

  return (
    <section
      className={`${rc.section} relative overflow-hidden`}
    >
      {/* ========================================
          BACKGROUND
      ======================================== */}

      <div
        className={
          rc.background
        }
      >
        <div
          className={
            rc.glow
          }
        />

        <div
          className={
            rc.starOne
          }
        />

        <div
          className={
            rc.starTwo
          }
        />

        <div
          className={
            rc.starThree
          }
        />
      </div>

      {/* ========================================
          DECORATIVE WEBPS
      ======================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[40] overflow-hidden"
      >
        {decorativeWebps.map(
          (asset) => (
            <div
              key={asset.id}
              className={`absolute ${asset.positionClass}`}
            >
              <div
                className={`selected-projects-png-float ${asset.animationClass}`}
              >
                <Image
                  src={asset.src}
                  alt=""
                  width={240}
                  height={240}
                  sizes="(max-width: 639px) 40px, (max-width: 1023px) 50px, (min-width: 1280px) 200px, 150px"
                  className="h-auto w-full select-none object-contain"
                />
              </div>
            </div>
          ),
        )}
      </div>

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

          <h2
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
          </h2>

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
          {/* ========================================
              DESKTOP
          ======================================== */}

          {isDesktop ===
            true && (
            <>
              <button
                type="button"
                aria-label="Previous project"
                onClick={
                  goToPreviousProject
                }
                className={`${rc.desktopArrow} ${rc.desktopArrowLeft}`}
              >
                <ArrowLeft
                  aria-hidden="true"
                  className={
                    rc.desktopArrowIcon
                  }
                />
              </button>

              <button
                type="button"
                aria-label="Next project"
                onClick={
                  goToNextProject
                }
                className={`${rc.desktopArrow} ${rc.desktopArrowRight}`}
              >
                <ArrowRight
                  aria-hidden="true"
                  className={
                    rc.desktopArrowIcon
                  }
                />
              </button>

              <div
                className={
                  rc.desktopStage
                }
              >
                {projects.map(
                  (
                    project,
                    index,
                  ) => {
                    const positionClass =
                      getDesktopCardPosition(
                        index,
                      );

                    const isCenter =
                      positionClass ===
                      "selected-projects-desktop-card--center";

                    return (
                      <div
                        key={`${project.number}-${project.title}-desktop`}
                        className={`selected-projects-desktop-card ${positionClass}`}
                      >
                        <ProjectCardLink
                          project={
                            project
                          }
                          priority={
                            isCenter
                          }
                        />
                      </div>
                    );
                  },
                )}
              </div>
            </>
          )}

          {/* ========================================
              MOBILE / TABLET
          ======================================== */}

          {isDesktop ===
            false && (
            <>
              <div
                className={
                  rc.mobileArrows
                }
              >
                <button
                  type="button"
                  aria-label="Previous project"
                  onClick={
                    goToPreviousProject
                  }
                  className={
                    rc.mobileArrow
                  }
                >
                  <ArrowLeft
                    aria-hidden="true"
                    className={
                      rc.mobileArrowIcon
                    }
                  />
                </button>

                <button
                  type="button"
                  aria-label="Next project"
                  onClick={
                    goToNextProject
                  }
                  className={
                    rc.mobileArrow
                  }
                >
                  <ArrowRight
                    aria-hidden="true"
                    className={
                      rc.mobileArrowIcon
                    }
                  />
                </button>
              </div>

              <div
                className={
                  rc.mobileCarousel
                }
              >
                <div
                  ref={
                    mobileTrackRef
                  }
                  onScroll={
                    handleMobileScroll
                  }
                  className={
                    rc.mobileTrack
                  }
                >
                  {projects.map(
                    (
                      project,
                    ) => (
                      <div
                        key={`${project.number}-${project.title}-mobile`}
                        className={
                          rc.mobileSlide
                        }
                      >
                        <ProjectCardLink
                          project={
                            project
                          }
                          priority={
                            project.number ===
                            "01"
                          }
                        />
                      </div>
                    ),
                  )}
                </div>
              </div>
            </>
          )}

          {/* ========================================
              DOTS
          ======================================== */}

          {isDesktop !==
            null && (
            <div
              className={
                rc.dots
              }
            >
              {projects.map(
                (
                  project,
                  index,
                ) => (
                  <button
                    key={
                      project.number
                    }
                    type="button"
                    aria-label={`Show project ${project.number}`}
                    onClick={() =>
                      setProjectIndex(
                        index,
                      )
                    }
                    className={`${rc.dot} ${
                      activeIndex ===
                      index
                        ? rc.dotActive
                        : rc.dotInactive
                    }`}
                  />
                ),
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ========================================
   PROJECT CARD
======================================== */

function ProjectCardLink({
  project,
  priority,
}: {
  project: ProjectCard;
  priority: boolean;
}) {
  const projectColorOffset =
    Math.max(
      0,
      Number(
        project.number,
      ) - 1,
    );

  return (
    <div
      className={`${rc.cardHoverShell} selected-projects-card-hover-shell`}
    >
      <Link
        href={
          project.href
        }
        className={
          rc.cardBase
        }
      >
        {/* ========================================
            IMAGE
        ======================================== */}

        <div
          className={
            rc.imageWrap
          }
        >
          <Image
            src={
              project.image
            }
            alt={`${project.title} project preview`}
            fill
            priority={
              priority
            }
            className={
              rc.image
            }
            style={{
              objectPosition:
                project.imagePosition,
            }}
            sizes="(max-width: 640px) 90vw, (max-width: 1023px) 70vw, 33vw"
          />
        </div>

        {/* ========================================
            OVERLAYS
        ======================================== */}

        <div
          className={
            rc.overlayDarkTop
          }
        />

        <div
          className={
            rc.overlayDarkBottom
          }
        />

        <div
          className={
            rc.overlayCyan
          }
        />

        <div
          className={
            rc.cardBorder
          }
        />

        {/* ========================================
            PROJECT NUMBER
        ======================================== */}

        <div
          className={
            rc.number
          }
        >
          {
            project.number
          }
        </div>

        {/* ========================================
            CONTENT
        ======================================== */}

        <div
          className={
            rc.content
          }
        >
          <h3
            className={`${rc.cardTitle} ${bungee.className}`}
          >
            <MulticolorProjectTitle
              title={
                project.title
              }
              colorOffset={
                projectColorOffset
              }
            />
          </h3>

          <p
            className={
              rc.category
            }
          >
            {
              project.category
            }
          </p>

          <div
            className={
              rc.divider
            }
          />

          <div
            className={
              rc.caseStudyRow
            }
          >
            <span
              className={
                rc.caseStudyText
              }
            >
              View Case Study
            </span>

            <ArrowRight
              aria-hidden="true"
              className={
                rc.caseStudyIcon
              }
            />
          </div>
        </div>
      </Link>
    </div>
  );
}