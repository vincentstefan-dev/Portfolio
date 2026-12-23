import { useEffect, useState } from "react";
import { onNextFrame } from "@/app/components/motion/afterPaint";
import { bungee } from "@/app/components/sections/Portfolio/selected-projects/font";

/* enough colours that no letter repeats within a name or the goodbye line */
export const COLORS = ["#2688FF", "#FF2A8A", "#31E626", "#FFD22E", "#B04DFF", "#39D2E6", "#FF9F1C", "#FF3048", "#2DFFB3", "#FF7AF0", "#B8FF2E", "#7D83FF", "#FF6B4A", "#F4FF61"];

function shuffle(list: string[]) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Neon letters in a random colour order. */
export default function NeonText({ text }: { text: string }) {
  const [colors, setColors] = useState(COLORS);
  useEffect(() => onNextFrame(() => setColors(shuffle(COLORS))), []);
  let n = 0;

  return (
    <span className={`neon neon-heading ${bungee.className}`} role="img" aria-label={text}>
      {text.split(" ").map((word, w) => (
        <span key={w} className="word" aria-hidden="true">
          {[...word].map((letter, i) => (
            <span key={i} className="glyph" data-lab-glyph={letter} style={{ color: colors[n++ % colors.length] }}>{letter}</span>
          ))}
        </span>
      ))}
    </span>
  );
}
