"use client";

import Image from "next/image";
import { onNextFrame } from "@/app/components/motion/afterPaint";
import { SplitHeading } from "@/app/components/motion/PointerEffect";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Bungee } from "next/font/google";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

import { portfolioCarouselStyles as rc } from "./Styles/portfolio-carousel.styles";

const bungee = Bungee({
  subsets: ["latin"],
  weight: "400",
});

type CarouselItem = {
  title: string;
  titleLines?: string[];
  subtitle: string;
  tag: string;
  value: string;
  image: string;
  href: string;
};

const TITLE_COLORS = [
  "#2688FF", // blue
  "#FF2A8A", // pink
  "#FF3048", // red
  "#31E626", // green
  "#FFD22E", // yellow
  "#FF9F1C", // orange
  "#39D2E6", // cyan
] as const;

const carouselItems: CarouselItem[] = [
  {
    title: "Koyote",
    subtitle: "Personal brand project",
    tag: "Completion:",
    value: "75%",
    image: "/logos/koyote-stack.webp",
    href: "#portfolio-index",
  },
  {
    title: "Sacred Human Experience",
    titleLines: [
      "Sacred Human",
      "Experience",
    ],
    subtitle: "Health and wellness brand",
    tag: "Visual System and marketing strategy",
    value: "Executed",
    image: "/Icons/SHE.png",
    href: "#portfolio-index",
  },
  {
    title: "Pixelate",
    subtitle: "Image modificator app",
    tag: "Application",
    value: "Completed",
    image: "/Icons/frog.png",
    href: "#portfolio-index",
  },
];

function createDefaultColors(length: number) {
  return Array.from(
    { length },
    (_, index) =>
      TITLE_COLORS[index % TITLE_COLORS.length]
  );
}

function createRandomColors(length: number) {
  const colors: string[] = [];

  for (let index = 0; index < length; index++) {
    const previousColor = colors[index - 1];

    const availableColors = TITLE_COLORS.filter(
      (color) => color !== previousColor
    );

    const randomIndex = Math.floor(
      Math.random() * availableColors.length
    );

    colors.push(availableColors[randomIndex]);
  }

  return colors;
}

export default function ProjectCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  function goToPrevious() {
    setActiveIndex((current) =>
      current === 0
        ? carouselItems.length - 1
        : current - 1
    );
  }

  function goToNext() {
    setActiveIndex((current) =>
      current === carouselItems.length - 1
        ? 0
        : current + 1
    );
  }

  function getCardPosition(index: number) {
    const total = carouselItems.length;

    const offset =
      (index - activeIndex + total) % total;

    if (offset === 0) {
      return {
        className: rc.cardFeatured,
        featured: true,
      };
    }

    if (offset === 1) {
      return {
        className: rc.cardRight,
        featured: false,
      };
    }

    return {
      className: rc.cardLeft,
      featured: false,
    };
  }

  return (
    <div className={rc.desktopWrap}>
      <button
        type="button"
        aria-label="Previous project"
        onClick={goToPrevious}
        className={`${rc.navButton} ${rc.navButtonLeft}`}
      >
        <ArrowLeft className={rc.navIcon} />
      </button>

      <button
        type="button"
        aria-label="Next project"
        onClick={goToNext}
        className={`${rc.navButton} ${rc.navButtonRight}`}
      >
        <ArrowRight className={rc.navIcon} />
      </button>

      <div className={rc.cardStage}>
        {carouselItems.map((item, index) => {
          const position =
            getCardPosition(index);

          return (
            <CarouselCard
              key={item.title}
              item={item}
              className={`${rc.cardBase} ${position.className}`}
              featured={position.featured}
            />
          );
        })}
      </div>

      <div className={rc.dotsWrap}>
        {carouselItems.map((item, index) => (
          <button
            key={item.title}
            type="button"
            aria-label={`Go to ${item.title}`}
            onClick={() =>
              setActiveIndex(index)
            }
            className={`${rc.dot} ${
              index === activeIndex
                ? rc.dotActive
                : rc.dotInactive
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function CarouselCard({
  item,
  className = "",
  featured = false,
}: {
  item: CarouselItem;
  className?: string;
  featured?: boolean;
}) {
  const [letterColors, setLetterColors] =
    useState<string[]>(
      createDefaultColors(item.title.length)
    );

  useEffect(() => onNextFrame(() => {
    setLetterColors(
      createRandomColors(item.title.length)
    );
  }), [item.title]);

  const titleLines =
    item.titleLines ?? [item.title];

  return (
    <article
      className={`${rc.article} ${className}`}
    >
      <div className={rc.articleInner}>
        <div className={rc.articleTop}>
          <div>
            <SplitHeading as="h2" aria-label={item.title}
              className={`${rc.title} ${bungee.className} ${
                featured
                  ? rc.titleFeatured
                  : rc.titleNormal
              }`}
            >
              {titleLines.map(
                (line, lineIndex) => {
                  const colorOffset =
                    titleLines
                      .slice(0, lineIndex)
                      .reduce(
                        (
                          total,
                          previousLine
                        ) =>
                          total +
                          previousLine.length +
                          1,
                        0
                      );

                  return (
                    <span
                      key={`${item.title}-line-${lineIndex}`}
                      className="block whitespace-nowrap"
                    >
                      {line
                        .split("")
                        .map(
                          (
                            letter,
                            letterIndex
                          ) => {
                            const colorIndex =
                              colorOffset +
                              letterIndex;

                            return (
                              <span
                                data-lab-glyph={letter}
                                key={`${item.title}-${lineIndex}-${letterIndex}`}
                                className={
                                  rc.titleLetter
                                }
                                style={{
                                  color:
                                    letterColors[
                                      colorIndex
                                    ] ??
                                    TITLE_COLORS[0],
                                }}
                              >
                                {letter === " "
                                  ? "\u00A0"
                                  : letter}
                              </span>
                            );
                          }
                        )}
                    </span>
                  );
                }
              )}
            </SplitHeading>

            <p className={rc.subtitle}>
              {item.subtitle}
            </p>
          </div>

          <span className={rc.menuIcon}>
            ≡
          </span>
        </div>

        <div className={rc.imageWrap}>
          <Image width={480} height={320} sizes="(min-width: 1024px) 320px, 50vw"
            src={item.image}
            alt={item.title}
            className={rc.image}
          />

          <div
            className={rc.imageOverlay}
          />
        </div>

        <div className={rc.bottomRow}>
          <div>
            <p className={rc.tag}>
              {item.tag}
            </p>

            <p className={rc.value}>
              {item.value}
            </p>
          </div>

          <Link
            href={item.href}
            className={rc.link}
          >
            View Project

            <ArrowUpRight
              className={rc.linkIcon}
            />
          </Link>
        </div>
      </div>

      <div
        className={rc.articleOverlay}
      />
    </article>
  );
}