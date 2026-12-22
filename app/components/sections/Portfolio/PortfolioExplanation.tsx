"use client";

import { onNextFrame } from "@/app/components/motion/afterPaint";
import PointerEffect, { SplitHeading, PointerSprite } from "@/app/components/motion/PointerEffect";
import {
  useEffect,
  useState,
} from "react";
import { Bungee } from "next/font/google";

import { portfolioExplanationStyles as rc } from "./Styles/portfolio-explanation.styles";
import "./portfolio-explanation-section.css";

const bungee = Bungee({
  subsets: ["latin"],
  weight: "400",
});

type DecorativeWebp = {
  id: string;
  src: string;
  positionClass: string;
  animationClass: string;
};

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
  "The making of Koyote, Concept to Identity.";

/* ========================================
   DECORATIVE WEBP ASSETS

   Sizes now use clamp():
   clamp(MINIMUM, FLUID SIZE, MAXIMUM)

   Example:
   w-[clamp(155px,12vw,225px)]

   This means:
   - never smaller than 155px
   - scales dynamically with viewport
   - never larger than 225px
======================================== */

const decorativeWebps: DecorativeWebp[] = [
  {
    id: "top-large-sparkle",
    src: "/website-icons/castle.webp",
    positionClass:
      "left-[20%] top-[10%] w-[clamp(90px,3.3vw,88px)]",
    animationClass:
      "portfolio-explanation-png--one",
  },

  {
    id: "top-small-sparkle",
    src: "/website-icons/pc.webp",
    positionClass:
      "left-[120%] top-[23%] w-[clamp(120px,1.6vw,120px)]",
    animationClass:
      "portfolio-explanation-png--two",
  },

  {
    id: "left-middle-accent",
    src: "/website-icons/paperairplane.webp",
    positionClass:
      "left-[50%] top-[35%] w-[clamp(80px,2.7vw,80px)]",
    animationClass:
      "portfolio-explanation-png--three",
  },

  {
    id: "center-glow",
    src: "/website-icons/pcstar.webp",
    positionClass:
      "left-[53.5%] top-[44%] w-[clamp(180px,4.2vw,180px)]",
    animationClass:
      "portfolio-explanation-png--four",
  },

  {
    id: "lower-planet",
    src: "/website-icons/moon.webp",
    positionClass:
      "bottom-[0%] left-[40%] w-[clamp(105px,8vw,150px)]",
    animationClass:
      "portfolio-explanation-png--five",
  },

  {
    id: "center-cursor",
    src: "/website-icons/sun.webp",
    positionClass:
      "bottom-[23%] left-[47%] w-[clamp(82px,6.4vw,120px)]",
    animationClass:
      "portfolio-explanation-png--six",
  },

  {
    id: "bottom-small-accent",
    src: "/website-icons/ufo2.webp",
    positionClass:
      "bottom-[12%] left-[55%] w-[clamp(80px,2.7vw,80px)]",
    animationClass:
      "portfolio-explanation-png--seven",
  },

  {
    id: "upper-right-graphic",
    src: "/website-icons/ufo.webp",
    positionClass:
      "right-[10%] top-[10%] w-[clamp(155px,12vw,225px)]",
    animationClass:
      "portfolio-explanation-png--eight",
  },

  {
    id: "middle-right-graphic",
    src: "/website-icons/books.webp",
    positionClass:
      "right-[3.5%] top-[45%] w-[clamp(155px,12vw,225px)]",
    animationClass:
      "portfolio-explanation-png--nine",
  },

  {
    id: "lower-right-graphic",
    src: "/website-icons/lab.webp",
    positionClass:
      "bottom-[3%] right-[12%] w-[clamp(155px,12vw,225px)]",
    animationClass:
      "portfolio-explanation-png--ten",
  },
];

function createDefaultTitleColors(
  length: number
) {
  return Array.from(
    { length },
    (_, index) =>
      TITLE_COLORS[
        index % TITLE_COLORS.length
      ]
  );
}

function createRandomTitleColors(
  length: number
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
          color !== previousColor
      );

    const randomIndex = Math.floor(
      Math.random() *
        availableColors.length
    );

    colors.push(
      availableColors[randomIndex]
    );
  }

  return colors;
}

function MulticolorLine({
  text,
  offset,
  colors,
}: {
  text: string;
  offset: number;
  colors: string[];
}) {
  const wordOffsets = text.split(" ").map((_, index, words) =>
    words.slice(0, index).reduce((length, word) => length + word.length + 1, offset)
  );

  return (
    <>
      {text
        .split(" ")
        .map(
          (
            word,
            wordIndex,
            words
          ) => {
            const wordStart = wordOffsets[wordIndex];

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
                      letterIndex
                    ) => {
                      const colorIndex =
                        wordStart +
                        letterIndex;

                      return (
                        <span
                          data-lab-glyph={letter}
                          key={`${letter}-${letterIndex}`}
                          className={
                            rc.titleLetter
                          }
                          style={{
                            color:
                              colors[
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
                    }
                  )}

                {wordIndex <
                  words.length - 1 && (
                  <span>
                    &nbsp;
                  </span>
                )}
              </span>
            );
          }
        )}
    </>
  );
}

export default function PortfolioExplanation() {
  const [
    titleColors,
    setTitleColors,
  ] = useState<string[]>(
    createDefaultTitleColors(
      SECTION_TITLE.length
    )
  );

  useEffect(() => onNextFrame(() => {
    setTitleColors(
      createRandomTitleColors(
        SECTION_TITLE.length
      )
    );
  }), []);

  /* ========================================
     MANUAL TITLE LINES

     Change these if you want to control
     exactly where each line breaks.
  ======================================== */

  const lineOne =
    "The making of Koyote.";

  const lineTwo =
    "Concept to";

  const lineThree =
    "Identity.";

  const lineTwoOffset =
    lineOne.length + 1;

  const lineThreeOffset =
    lineOne.length +
    lineTwo.length +
    2;

  return (
    <PointerEffect as="section" spritesOnly
      className={rc.section}
    >
      {/* ========================================
          LEFT RAIL
      ======================================== */}

      <div className={rc.rail}>
        <div
          className={rc.railDotTop}
        />

        <div
          className={rc.railDotBottom}
        />

        <div
          className={rc.railDots}
        >
          <span
            className={
              rc.railDotOne
            }
          />

          <span
            className={
              rc.railDotTwo
            }
          />

          <span
            className={
              rc.railDotThree
            }
          />

          <span
            className={
              rc.railDotFour
            }
          />
        </div>
      </div>

      {/* ========================================
          DECORATIVE WEBP ASSETS
      ======================================== */}

      <div
        aria-hidden="true"
        className={rc.decorations}
      >
        {decorativeWebps.map(
          (asset) => (
            <div
              key={asset.id}
              className={`absolute ${asset.positionClass}`}
            >
              <div
                className={`portfolio-explanation-png ${asset.animationClass}`}
              >
                <PointerSprite
                  src={asset.src}
                  alt=""
                  width={300}
                  height={300}
                  sizes="(min-width: 1280px) 12vw, (min-width: 768px) 10vw, 150px"
                  className="portfolio-explanation-png__image"
                />
              </div>
            </div>
          )
        )}
      </div>

      {/* ========================================
          SECTION CONTENT
      ======================================== */}

      <div className={rc.inner}>
        <div className={rc.grid}>
          {/* ========================================
              TITLE
          ======================================== */}

          <div className={rc.titleWrap}>
            <p className={rc.kicker}>
              Project 001
            </p>

            <SplitHeading as="h1"
              className={`${rc.title} ${bungee.className} neon-heading`}
              aria-label={
                SECTION_TITLE
              }
            >
              <span
                className={
                  rc.titleLineOne
                }
              >
                <MulticolorLine
                  text={lineOne}
                  offset={0}
                  colors={
                    titleColors
                  }
                />
              </span>

              <span
                className={
                  rc.titleLineTwo
                }
              >
                <MulticolorLine
                  text={lineTwo}
                  offset={
                    lineTwoOffset
                  }
                  colors={
                    titleColors
                  }
                />
              </span>

              <span
                className={
                  rc.titleLineThree
                }
              >
                <MulticolorLine
                  text={lineThree}
                  offset={
                    lineThreeOffset
                  }
                  colors={
                    titleColors
                  }
                />
              </span>
            </SplitHeading>
          </div>

          {/* ========================================
              SECTION INDEX
          ======================================== */}

          <div
            className={rc.listWrap}
          >
            <ul className={rc.list}>
              <li
                className={
                  rc.listItem
                }
              >
                <span
                  className={`${rc.listDot} bg-[#FF2A8A]`}
                />

                Our concept
              </li>

              <li
                className={
                  rc.listItem
                }
              >
                <span
                  className={`${rc.listDot} bg-[#FFD22E]`}
                />

                Color Palette
              </li>

              <li
                className={
                  rc.listItem
                }
              >
                <span
                  className={`${rc.listDot} bg-[#31E626]`}
                />

                Logo
              </li>
            </ul>
          </div>
        </div>
      </div>
    </PointerEffect>
  );
}