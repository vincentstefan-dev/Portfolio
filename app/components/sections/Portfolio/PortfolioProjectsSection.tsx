"use client";

import { onNextFrame } from "@/app/components/motion/afterPaint";
import PointerEffect, { SplitHeading, PointerSprite } from "@/app/components/motion/PointerEffect";
import {
  type CSSProperties,
  useEffect,
  useState,
} from "react";


import {
  portfolioProjectsHeroStyles as rc,
} from "./Styles/portfolio-projects-hero.styles";

import "./Styles/portfolio-allprojects-section.css";

/* ========================================
   TYPES
======================================== */

type DecorativeWebp = {
  id: string;
  src: string;
  positionClass: string;
  animationClass: string;
};

type LetterColor = {
  color: string;
  shadow: string;
};

/* ========================================
   TITLE PALETTE
======================================== */

const titlePalette: LetterColor[] = [
  {
    color: "#2487ff",
    shadow: "#1050b8",
  },
  {
    color: "#f02f93",
    shadow: "#a4145d",
  },
  {
    color: "#ff354f",
    shadow: "#b01831",
  },
  {
    color: "#42df31",
    shadow: "#168d18",
  },
  {
    color: "#ffe02d",
    shadow: "#c28d0b",
  },
  {
    color: "#ff9f1c",
    shadow: "#bd5d0c",
  },
  {
    color: "#34d9e8",
    shadow: "#148496",
  },
  {
    color: "#a866ff",
    shadow: "#6031ac",
  },
];

/* ========================================
   INITIAL TITLE COLORS
======================================== */

const initialTitleColors: LetterColor[] = [
  titlePalette[0],
  titlePalette[4],
  titlePalette[1],
  titlePalette[6],
  titlePalette[2],
  titlePalette[3],
  titlePalette[7],
  titlePalette[4],
  titlePalette[5],
  titlePalette[1],
  titlePalette[3],
  titlePalette[6],
];

/* ========================================
   LETTER ROTATIONS
======================================== */

const letterRotations = [
  "-2deg",
  "1deg",
  "-1deg",
  "1deg",
  "-2deg",
  "1.5deg",
  "-1deg",
  "2deg",
  "-1.5deg",
  "1deg",
  "-2deg",
  "1.5deg",
];

/* ========================================
   LETTER OFFSETS
======================================== */

const letterOffsets = [
  "1px",
  "-2px",
  "2px",
  "0px",
  "3px",
  "-1px",
  "2px",
  "-2px",
  "1px",
  "3px",
  "-1px",
  "1px",
];

/* ========================================
   DECORATIVE WEBPS

   MOBILE:
   Bigger + intentionally scattered.

   DESKTOP:
   Existing lg / xl layout preserved.
======================================== */

const decorativeWebps: DecorativeWebp[] = [
  /* ========================================
     UFO — UPPER LEFT
  ======================================== */

  {
    id: "upper-left-ufo",
    src: "/website-icons/ufo.webp",

    positionClass:
      "left-[2%] top-[7%] w-[110px] " +
      "sm:left-[5%] sm:top-[7%] sm:w-[95px] " +
      "lg:left-[6%] lg:top-[8%] lg:w-[145px] " +
      "xl:w-[180px]",

    animationClass:
      "portfolio-allprojects-png--one",
  },

  /* ========================================
     MOON — UPPER RIGHT / CENTER
  ======================================== */

  {
    id: "upper-moon",
    src: "/website-icons/moon.webp",

    positionClass:
      "right-[18%] top-[13%] w-[72px] " +
      "sm:left-[30%] sm:right-auto sm:top-[7%] sm:w-[58px] " +
      "lg:left-[30%] lg:right-auto lg:top-[7%] lg:w-[86px] " +
      "xl:w-[105px]",

    animationClass:
      "portfolio-allprojects-png--two",
  },

  /* ========================================
     PC — UPPER RIGHT
  ======================================== */

  {
    id: "upper-right-pc",
    src: "/website-icons/pc.webp",

    positionClass:
      "right-[-1%] top-[27%] w-[98px] " +
      "sm:right-[6%] sm:top-[10%] sm:w-[78px] " +
      "lg:right-[8%] lg:top-[12%] lg:w-[120px] " +
      "xl:w-[145px]",

    animationClass:
      "portfolio-allprojects-png--three",
  },

  /* ========================================
     ATOM — LEFT MID / UPPER
  ======================================== */

  {
    id: "middle-left-atom",
    src: "/website-icons/atom.webp",

    positionClass:
      "left-[6%] top-[35%] w-[70px] " +
      "sm:left-[3%] sm:w-[48px] " +
      "lg:left-[4%] lg:top-[48%] lg:w-[68px] " +
      "xl:w-[82px]",

    animationClass:
      "portfolio-allprojects-png--four",
  },

  /* ========================================
     BRAIN — RIGHT MID / LOWER
  ======================================== */

  {
    id: "middle-right-brain",
    src: "/website-icons/brain.webp",

    positionClass:
      "right-[4%] top-[54%] w-[88px] " +
      "sm:right-[3%] sm:w-[64px] " +
      "lg:right-[3%] lg:top-[49%] lg:w-[98px] " +
      "xl:w-[118px]",

    animationClass:
      "portfolio-allprojects-png--five",
  },

  /* ========================================
     HDD — LOWER LEFT
  ======================================== */

  {
    id: "lower-left-drive",
    src: "/website-icons/hdd.webp",

    positionClass:
      "bottom-[20%] left-[3%] w-[92px] " +
      "sm:left-[7%] sm:w-[68px] " +
      "lg:bottom-[7%] lg:left-[9%] lg:w-[105px] " +
      "xl:w-[128px]",

    animationClass:
      "portfolio-allprojects-png--six",
  },

  /* ========================================
     CD — LOWER CENTER / LEFT
  ======================================== */

  {
    id: "lower-center-cd",
    src: "/website-icons/cd.webp",

    positionClass:
      "bottom-[7%] left-[38%] w-[78px] " +
      "sm:left-1/2 sm:w-[62px] sm:-translate-x-1/2 " +
      "lg:bottom-[2%] lg:left-1/2 lg:w-[96px] lg:-translate-x-1/2 " +
      "xl:w-[115px]",

    animationClass:
      "portfolio-allprojects-png--seven",
  },

  /* ========================================
     AIRPLANE — LOWER RIGHT
  ======================================== */

  {
    id: "lower-right-airplane",
    src: "/website-icons/paperairplane.webp",

    positionClass:
      "bottom-[15%] right-[1%] w-[82px] " +
      "sm:right-[8%] sm:w-[58px] " +
      "lg:bottom-[7%] lg:right-[11%] lg:w-[88px] " +
      "xl:w-[108px]",

    animationClass:
      "portfolio-allprojects-png--eight",
  },
];

/* ========================================
   RANDOM TITLE COLORS
======================================== */

function createRandomTitleColors(
  count: number,
): LetterColor[] {
  const colors: LetterColor[] = [];

  let previousColor = "";

  for (
    let index = 0;
    index < count;
    index += 1
  ) {
    const availableColors =
      titlePalette.filter(
        (paletteColor) =>
          paletteColor.color !==
          previousColor,
      );

    const randomIndex =
      Math.floor(
        Math.random() *
          availableColors.length,
      );

    const selectedColor =
      availableColors[randomIndex];

    colors.push(selectedColor);

    previousColor =
      selectedColor.color;
  }

  return colors;
}

/* ========================================
   MAIN COMPONENT
======================================== */

export default function PortfolioProjectsSection() {
  const [
    titleColors,
    setTitleColors,
  ] = useState<LetterColor[]>(
    initialTitleColors,
  );

  useEffect(() => onNextFrame(() => {
    setTitleColors(
      createRandomTitleColors(12),
    );
  }), []);

  const allColors =
    titleColors.slice(0, 3);

  const projectsColors =
    titleColors.slice(3);

  return (
    <PointerEffect as="section" spritesOnly className={rc.section}>
      {/* ========================================
          BACKGROUND
      ======================================== */}

      <div className={rc.background} />

      {/* ========================================
          TOP RAIL
      ======================================== */}

      <div className={rc.topRailWrap}>
        <div className={rc.topRail}>
          <div
            className={
              rc.topRailMainLine
            }
          />

          <div
            className={
              rc.topRailLineLong
            }
          />

          <div
            className={
              rc.topRailLineShort
            }
          />
        </div>
      </div>

      {/* ========================================
          DECORATIVE WEBPS

          Visible on mobile.
          Larger and scattered.
      ======================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[8] overflow-hidden"
      >
        {decorativeWebps.map(
          (asset) => (
            <div
              key={asset.id}
              className={`absolute ${asset.positionClass}`}
            >
              <div
                className={`portfolio-allprojects-png ${asset.animationClass}`}
              >
                <PointerSprite
                  src={asset.src}
                  alt=""
                  width={280}
                  height={280}
                  sizes="(max-width: 639px) 115px, (max-width: 1023px) 100px, (min-width: 1280px) 180px, 145px"
                  className="portfolio-allprojects-png__image"
                />
              </div>
            </div>
          ),
        )}
      </div>

      {/* ========================================
          BLOCK TITLE
      ======================================== */}

      <div className={rc.centerWrap}>
        <div className={rc.centerInner}>
          <div className={rc.titleWrap}>
            <div className="portfolio-allprojects-title-float">
              <SplitHeading as="h2"
                className="portfolio-allprojects-block-title"
                aria-label="All Projects"
              >
                <BlockTitleLine
                  text="ALL"
                  colors={allColors}
                  startIndex={0}
                  className="portfolio-allprojects-block-title__top"
                />

                <BlockTitleLine
                  text="PROJECTS!"
                  colors={projectsColors}
                  startIndex={3}
                  className="portfolio-allprojects-block-title__bottom"
                />
              </SplitHeading>
            </div>

            <div
              className={
                rc.titleGlow
              }
            />
          </div>
        </div>
      </div>

      {/* ========================================
          BOTTOM RAIL
      ======================================== */}

      <div
        className={
          rc.bottomRailWrap
        }
      >
        <div
          className={
            rc.bottomRail
          }
        >
          <span
            className={
              rc.bottomDotStrong
            }
          />

          <span
            className={
              rc.bottomDotMedium
            }
          />

          <span
            className={
              rc.bottomDotSoft
            }
          />

          <span
            className={
              rc.bottomLine
            }
          />
        </div>
      </div>
    </PointerEffect>
  );
}

/* ========================================
   BLOCK TITLE LINE
======================================== */

function BlockTitleLine({
  text,
  colors,
  startIndex,
  className,
}: {
  text: string;
  colors: LetterColor[];
  startIndex: number;
  className: string;
}) {
  return (
    <span
      className={`portfolio-allprojects-block-title__line ${className}`}
    >
      {text
        .split("")
        .map(
          (
            letter,
            index,
          ) => {
            const color =
              colors[index] ??
              titlePalette[
                index %
                  titlePalette.length
              ];

            const globalIndex =
              startIndex +
              index;

            return (
              <span
                data-lab-glyph={letter}
                key={`${letter}-${globalIndex}`}
                className="portfolio-allprojects-block-letter"
                style={
                  {
                    "--block-letter-color":
                      color.color,

                    "--block-letter-shadow":
                      color.shadow,

                    "--block-letter-rotation":
                      letterRotations[
                        globalIndex
                      ] ??
                      "0deg",

                    "--block-letter-offset":
                      letterOffsets[
                        globalIndex
                      ] ??
                      "0px",
                  } as CSSProperties
                }
              >
                {letter}
              </span>
            );
          },
        )}
    </span>
  );
}