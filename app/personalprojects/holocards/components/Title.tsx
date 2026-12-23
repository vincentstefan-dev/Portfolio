import { useEffect, useState } from "react";
import { onNextFrame } from "@/app/components/motion/afterPaint";
import { SplitHeading } from "@/app/components/motion/PointerEffect";
import { TITLE_COLORS } from "@/app/components/sections/Portfolio/selected-projects/data";
import { bungee } from "@/app/components/sections/Portfolio/selected-projects/font";
import { createDefaultTitleColors, createRandomTitleColors } from "@/app/components/sections/Portfolio/selected-projects/titleColors";

const TEXT = "Holographic Cards";
const WORDS = Array.from(TEXT.matchAll(/\S+/g), (m) => ({ word: m[0], start: m.index }));

/** Same neon letters as the "Check out this cool projects!" heading on the portfolio. */
export default function Title() {
  const [colors, setColors] = useState<readonly string[]>(() => createDefaultTitleColors(TEXT.length));
  useEffect(() => onNextFrame(() => setColors(createRandomTitleColors(TEXT.length))), []);

  return (
    <SplitHeading as="h1" aria-label={TEXT} className={`title neon-heading ${bungee.className}`}>
      {WORDS.map(({ word, start }) => (
        <span key={start} className="word">
          {[...word].map((letter, i) => (
            <span key={i} className="glyph" data-lab-glyph={letter} style={{ color: colors[start + i] ?? TITLE_COLORS[0] }}>{letter}</span>
          ))}
        </span>
      ))}
    </SplitHeading>
  );
}
