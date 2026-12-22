"use client";

import { useEffect, useState } from "react";
import { onNextFrame } from "@/app/components/motion/afterPaint";
import { SplitHeading } from "@/app/components/motion/PointerEffect";
import { portfolioSelectedProjectsStyles as rc } from "../Styles/portfolio-selected-projects.styles";
import { SECTION_TITLE, TITLE_COLORS } from "./data";
import { bungee } from "./font";
import { createDefaultTitleColors, createRandomTitleColors } from "./titleColors";

const words = Array.from(SECTION_TITLE.matchAll(/\S+/g), (match) => ({ word: match[0], start: match.index }));

export default function SelectedProjectsTitle() {
  const [colors, setColors] = useState<string[]>(() => createDefaultTitleColors(SECTION_TITLE.length));

  useEffect(() => onNextFrame(() => setColors(createRandomTitleColors(SECTION_TITLE.length))), []);

  return (
    <SplitHeading as="h2" aria-label={SECTION_TITLE} className={`${rc.title} ${bungee.className} neon-heading`}>
      {words.map(({ word, start }, wordIndex) => (
        <span key={start} className="inline-block whitespace-nowrap">
          {[...word].map((letter, index) => {
            const colorIndex = start + index;
            return (
              <span key={colorIndex} data-lab-glyph={letter} className={rc.titleLetter}
                style={{ color: colors[colorIndex] ?? TITLE_COLORS[colorIndex % TITLE_COLORS.length] }}
              >
                {letter}
              </span>
            );
          })}
          {wordIndex < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </SplitHeading>
  );
}
