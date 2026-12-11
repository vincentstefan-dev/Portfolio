"use client";

import Image from "next/image";
import { onNextFrame } from "@/app/components/motion/afterPaint";
import PointerEffect, { SplitHeading } from "@/app/components/motion/PointerEffect";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Bungee } from "next/font/google";
import { ArrowUpRight, UserRound } from "lucide-react";

import { LOGO_BANK } from "@/app/components/template/theme/LOGO_BANK";

import ProjectCarousel from "./ProjectCarousel";
import PortfolioHeroDecorations from "./PortfolioHeroDecorations";
import { portfolioHeroStyles as rc } from "./Styles/portfolio-hero.styles";

const bungee = Bungee({
  subsets: ["latin"],
  weight: "400",
});

const HERO_WORDS = [
  {
    word: "PORTFOLIO:",
    className: "neon-word neon-word-1",
  },
  {
    word: "PROJECTS",
    className: "neon-word neon-word-2",
  },
  {
    word: "BRANDS",
    className: "neon-word neon-word-3",
  },
  {
    word: "CODES",
    className: "neon-word neon-word-4",
  },
] as const;

/*
|--------------------------------------------------------------------------
| HERO COLOR PALETTE
|--------------------------------------------------------------------------
*/

const HERO_COLORS = [
  "#2688FF", // blue
  "#FF2A8A", // pink
  "#FF3048", // red
  "#31E626", // green
  "#FFD22E", // yellow
  "#FF9F1C", // orange
  "#39D2E6", // cyan
] as const;

/*
|--------------------------------------------------------------------------
| DEFAULT COLORS
|--------------------------------------------------------------------------
*/

const DEFAULT_WORD_COLORS = [
  [
    "#31E626",
    "#39D2E6",
    "#31E626",
    "#FF2A8A",
    "#2688FF",
    "#FFD22E",
    "#FF9F1C",
    "#31E626",
    "#39D2E6",
    "#FF3048",
  ],
  [
    "#2688FF",
    "#FF2A8A",
    "#FF3048",
    "#31E626",
    "#FFD22E",
    "#FF9F1C",
    "#FF2A8A",
    "#31E626",
  ],
  [
    "#FFD22E",
    "#FF3048",
    "#FF9F1C",
    "#31E626",
    "#39D2E6",
    "#2688FF",
  ],
  [
    "#31E626",
    "#39D2E6",
    "#2688FF",
    "#FF9F1C",
    "#FF2A8A",
  ],
];

/*
|--------------------------------------------------------------------------
| RANDOM COLOR GENERATOR
|--------------------------------------------------------------------------
*/

function createRandomColorArrangement(length: number) {
  const colors: string[] = [];

  for (let index = 0; index < length; index++) {
    const previousColor = colors[index - 1];

    const availableColors = HERO_COLORS.filter(
      (color) => color !== previousColor,
    );

    const randomIndex = Math.floor(
      Math.random() * availableColors.length,
    );

    colors.push(availableColors[randomIndex]);
  }

  return colors;
}

function createRandomWordColors() {
  return HERO_WORDS.map(({ word }) =>
    createRandomColorArrangement(word.length),
  );
}

export default function PortfolioHeroSection() {
  const [activeLogo, setActiveLogo] = useState(LOGO_BANK[0]);

  const [wordColors, setWordColors] =
    useState<string[][]>(DEFAULT_WORD_COLORS);

  /*
  |--------------------------------------------------------------------------
  | RANDOM LOGO
  |--------------------------------------------------------------------------
  */

  useEffect(() => onNextFrame(() => {
    const totalWeight = LOGO_BANK.reduce(
      (sum, logo) => sum + (logo.weight ?? 1),
      0,
    );

    let random = Math.random() * totalWeight;

    for (const logo of LOGO_BANK) {
      random -= logo.weight ?? 1;

      if (random <= 0) {
        setActiveLogo(logo);
        return;
      }
    }

    setActiveLogo(LOGO_BANK[0]);
  }), []);

  /*
  |--------------------------------------------------------------------------
  | RANDOM HERO LETTER COLORS
  |--------------------------------------------------------------------------
  */

  useEffect(() => onNextFrame(() => {
    setWordColors(createRandomWordColors());
  }), []);

  return (
    <PointerEffect as="section" spritesOnly className={rc.section}>
      {/* ========================================
          LOGO
      ======================================== */}

      <Link href="/portfolio" className={rc.logoLink}>
        <Image width={1536} height={1024} sizes="135px"
          src={activeLogo.src}
          alt={activeLogo.alt}
          className={`${rc.logoImage} ${activeLogo.glow}`}
          style={{
            opacity: activeLogo.opacity,
          }}
        />
      </Link>

      {/* ========================================
          MAIN HERO
      ======================================== */}

      <main className={rc.main}>
        <div className={rc.layout}>
          {/* ========================================
              LEFT CONTENT
          ======================================== */}

          <div className={rc.textBlock}>
            {/* ========================================
                MOBILE TITLE + DECORATIONS

                On mobile/tablet the WebPs are
                positioned relative to this title.
            ======================================== */}

            <PortfolioHeroDecorations mode="mobile">
              <SplitHeading as="h1" aria-label={HERO_WORDS.map(({ word }) => word).join(" ")} className={`${rc.title} ${bungee.className}`}>
                {HERO_WORDS.map(
                  ({ word, className }, wordIndex) => (
                    <span
                      key={word}
                      className={`${className} block whitespace-nowrap`}
                    >
                      {word.split("").map((letter, letterIndex) => (
                        <span
                          data-lab-glyph={letter}
                          key={`${word}-${letterIndex}`}
                          className="inline-block"
                          style={{
                            color:
                              wordColors[wordIndex]?.[
                                letterIndex
                              ] ?? HERO_COLORS[0],
                          }}
                        >
                          {letter}
                        </span>
                      ))}
                    </span>
                  ),
                )}
              </SplitHeading>
            </PortfolioHeroDecorations>

            {/* ========================================
                INTRODUCTION
            ======================================== */}

            <div className={rc.introWrap}>
              <div className={rc.introLine}>
                <span className={rc.introStar}>✦</span>
              </div>

              <p className={rc.introText}>
                HI 🥳! Here you can explore my professional projects:
                highlights, client work, and deeper looks into the research,
                building, and production behind each piece. I hope it gives you
                a clear sense of what we can create together.
              </p>
            </div>

            {/* ========================================
                CTA BUTTONS
            ======================================== */}

            <div className={rc.ctaWrap}>
              <Link
                href="#portfolio-index"
                className={rc.primaryCta}
              >
                View all projects

                <ArrowUpRight className={rc.ctaIcon} />
              </Link>

              <Link
                href="/aboutme"
                className={rc.secondaryCta}
              >
                About Me

                <UserRound className={rc.aboutIcon} />
              </Link>
            </div>
          </div>

          {/* ========================================
              RIGHT CAROUSEL

              Desktop WebPs remain attached
              to the carousel exactly as before.
          ======================================== */}

          <PortfolioHeroDecorations mode="desktop">
            <ProjectCarousel />
          </PortfolioHeroDecorations>
        </div>
      </main>
    </PointerEffect>
  );
}