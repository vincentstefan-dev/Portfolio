import type { CSSProperties } from "react";

import { coolstuffRc as rc } from "@/app/coolstuff/coolstuffResponsiveConfig";

import { Bungee } from "next/font/google";
import PointerEffect, { PointerSprite, PointerWord } from "@/app/components/motion/PointerEffect";
import PhoneGifs from "./PhoneGifs";
import "./cool-stuff-intro.css";

const bungee = Bungee({ subsets: ["latin"], weight: "400" });

type EnterLabLetterData = {
  char: string;
  color: string;
  rotate: number;
};

type FloatingAssetStyle = CSSProperties & {
  "--cool-stuff-asset-x-a": string;
  "--cool-stuff-asset-y-a": string;
  "--cool-stuff-asset-rotation-a": string;

  "--cool-stuff-asset-x-b": string;
  "--cool-stuff-asset-y-b": string;
  "--cool-stuff-asset-rotation-b": string;

  "--cool-stuff-asset-x-c": string;
  "--cool-stuff-asset-y-c": string;
  "--cool-stuff-asset-rotation-c": string;

  "--cool-stuff-asset-x-d": string;
  "--cool-stuff-asset-y-d": string;
  "--cool-stuff-asset-rotation-d": string;
};

const enterLabLetters: EnterLabLetterData[] = [
  { char: "E", color: "#1265d8", rotate: -3 },
  { char: "N", color: "#f89d1c", rotate: 2 },
  { char: "T", color: "#d31f69", rotate: -2 },
  { char: "E", color: "#39cf35", rotate: 2 },
  { char: "R", color: "#ffdf22", rotate: -2 },

  { char: " ", color: "transparent", rotate: 0 },

  { char: "T", color: "#1caeaa", rotate: 3 },
  { char: "H", color: "#1265d8", rotate: -2 },
  { char: "E", color: "#f89d1c", rotate: 2 },

  { char: " ", color: "transparent", rotate: 0 },

  { char: "L", color: "#d31f69", rotate: -3 },
  { char: "A", color: "#39cf35", rotate: 2 },
  { char: "B", color: "#ffdf22", rotate: -2 },
];

const floatingAssetSettings = {
  starRainbow: {
    duration: 6.3,
    delay: -2.1,
    direction: "normal" as const,

    xA: "-7px",
    yA: "-5px",
    rotationA: "-0.8deg",

    xB: "5px",
    yB: "-17px",
    rotationB: "1.2deg",

    xC: "-3px",
    yC: "-10px",
    rotationC: "-0.4deg",

    xD: "4px",
    yD: "-3px",
    rotationD: "0.6deg",
  },

  books: {
    duration: 4.8,
    delay: -3.4,
    direction: "reverse" as const,

    xA: "8px",
    yA: "-9px",
    rotationA: "1.4deg",

    xB: "-5px",
    yB: "-15px",
    rotationB: "-1.1deg",

    xC: "4px",
    yC: "-4px",
    rotationC: "0.5deg",

    xD: "-3px",
    yD: "-11px",
    rotationD: "-0.7deg",
  },

  moon: {
    duration: 3.4,
    delay: -2.4,
    direction: "reverse" as const,

    xA: "11px",
    yA: "-7px",
    rotationA: "2.4deg",

    xB: "-6px",
    yB: "-20px",
    rotationB: "-1.7deg",

    xC: "7px",
    yC: "-13px",
    rotationC: "1deg",

    xD: "-3px",
    yD: "-4px",
    rotationD: "-0.9deg",
  },

  paperAirplane: {
    duration: 5.6,
    delay: -0.8,
    direction: "normal" as const,

    xA: "-8px",
    yA: "-11px",
    rotationA: "-1.5deg",

    xB: "6px",
    yB: "-18px",
    rotationB: "1deg",

    xC: "-4px",
    yC: "-6px",
    rotationC: "-0.6deg",

    xD: "3px",
    yD: "-14px",
    rotationD: "0.8deg",
  },

  atom: {
    duration: 3.9,
    delay: -1.1,
    direction: "normal" as const,

    xA: "-5px",
    yA: "-16px",
    rotationA: "-2deg",

    xB: "12px",
    yB: "-8px",
    rotationB: "2.5deg",

    xC: "4px",
    yC: "-21px",
    rotationC: "0.8deg",

    xD: "-8px",
    yD: "-5px",
    rotationD: "-1.3deg",
  },

  pc: {
    duration: 5.2,
    delay: -0.7,
    direction: "normal" as const,

    xA: "7px",
    yA: "-13px",
    rotationA: "0.8deg",

    xB: "-8px",
    yB: "-6px",
    rotationB: "-1.3deg",

    xC: "3px",
    yC: "-18px",
    rotationC: "0.4deg",

    xD: "9px",
    yD: "-4px",
    rotationD: "1.1deg",
  },

  ufo: {
    duration: 4.6,
    delay: -1.4,
    direction: "reverse" as const,

    xA: "-9px",
    yA: "-7px",
    rotationA: "-1deg",

    xB: "7px",
    yB: "-15px",
    rotationB: "1.5deg",

    xC: "-2px",
    yC: "-19px",
    rotationC: "-0.5deg",

    xD: "5px",
    yD: "-3px",
    rotationD: "0.9deg",
  },

  lab: {
    duration: 5.9,
    delay: -2.6,
    direction: "reverse" as const,

    xA: "5px",
    yA: "-17px",
    rotationA: "1.4deg",

    xB: "-9px",
    yB: "-8px",
    rotationB: "-1.7deg",

    xC: "7px",
    yC: "-13px",
    rotationC: "0.6deg",

    xD: "-4px",
    yD: "-3px",
    rotationD: "-0.8deg",
  },
} as const;

type FloatingAssetName = keyof typeof floatingAssetSettings;

const floatingAssets = [
  { name: "starRainbow", src: "/website-icons/starrainbow.webp", width: 600, height: 600, sizes: "clamp(280px, 25vw, 420px)" },
  { name: "books", src: "/website-icons/books.webp", width: 576, height: 561, sizes: "clamp(220px, 19vw, 320px)" },
  { name: "moon", src: "/website-icons/moon.webp", width: 1312, height: 1199, sizes: "clamp(68px, 5.95vw, 102px)" },
  { name: "paperAirplane", src: "/website-icons/paperairplane.webp", width: 1448, height: 1086, sizes: "clamp(149px, 13.6vw, 225px)" },
  { name: "atom", src: "/website-icons/atom.webp", width: 1379, height: 1141, sizes: "clamp(80px, 7vw, 120px)" },
  { name: "pc", src: "/website-icons/pc.webp", width: 1448, height: 1086, sizes: "clamp(280px, 24vw, 400px)" },
  { name: "ufo", src: "/website-icons/ufo.webp", width: 576, height: 561, sizes: "clamp(270px, 25vw, 410px)" },
  { name: "lab", src: "/website-icons/lab.webp", width: 1402, height: 1122, sizes: "clamp(175px, 16vw, 265px)" },
] as const;

function getFloatingAssetStyle(
  assetName: FloatingAssetName,
): FloatingAssetStyle {
  const settings = floatingAssetSettings[assetName];

  return {
    "--cool-stuff-asset-x-a": settings.xA,
    "--cool-stuff-asset-y-a": settings.yA,
    "--cool-stuff-asset-rotation-a": settings.rotationA,

    "--cool-stuff-asset-x-b": settings.xB,
    "--cool-stuff-asset-y-b": settings.yB,
    "--cool-stuff-asset-rotation-b": settings.rotationB,

    "--cool-stuff-asset-x-c": settings.xC,
    "--cool-stuff-asset-y-c": settings.yC,
    "--cool-stuff-asset-rotation-c": settings.rotationC,

    "--cool-stuff-asset-x-d": settings.xD,
    "--cool-stuff-asset-y-d": settings.yD,
    "--cool-stuff-asset-rotation-d": settings.rotationD,

    animationDuration: `${settings.duration}s`,
    animationDelay: `${settings.delay}s`,
    animationDirection: settings.direction,
  };
}

function EnterLabTitle() {
  return (
    <PointerEffect aria-hidden="true" className={rc.introduction.enterTitle}>
      {enterLabLetters.map((letter, index) => {
        if (letter.char === " ") {
          return (
            <span
              key={`enter-lab-space-${index}`}
              className={rc.introduction.enterSpace}
            />
          );
        }

        const letterStyle: CSSProperties = {
          color: letter.color,
          transform: `rotate(${letter.rotate}deg)`,
          textShadow: `
            2px 2px 0 rgba(0, 0, 0, 0.16),
            4px 4px 0 rgba(0, 0, 0, 0.1),
            0 0 12px currentColor
          `,
        };

        return (
          <span
            key={`enter-lab-${index}`}
            className={rc.introduction.enterLetter}
            style={letterStyle}
            data-lab-glyph={letter.char}
          >
            {letter.char}
          </span>
        );
      })}
    </PointerEffect>
  );
}

export default function Introduction() {
  return (
    <section
      aria-label="Cool Stuff"
      className={rc.introduction.section}
    >
      <PhoneGifs place="hero" />

      <div className={rc.introduction.contentRow}>
        <div className={rc.introduction.leftColumn}>
          <div className={rc.introduction.leftContent}>
            <PointerEffect as="h1" aria-label="Cool Stuff!" className={`cool-stuff-heading ${bungee.className}`}>
              <span className="cool-stuff-heading__row" aria-hidden="true"><PointerWord text="COOL" /></span>
              <span className="cool-stuff-heading__row" aria-hidden="true"><PointerWord text="STUFF!" /></span>
            </PointerEffect>

            <a
              href="#lab-introduction"
              aria-label="Go to the Lab introduction"
              className={rc.introduction.enterLink}
            >
              <EnterLabTitle />

              <span
                aria-hidden="true"
                className={rc.introduction.enterArrow}
              >
                →
              </span>
            </a>
          </div>
        </div>

        <div
          className={rc.introduction.rightColumn}
          aria-hidden="true"
        >
          <PointerEffect as="div" className={rc.introduction.assetStage}>
            {floatingAssets.map(({ name, ...image }) => (
              <div key={name} className={rc.introduction.assets[name]}>
                <PointerSprite
                  {...image}
                  alt=""
                  className={rc.introduction.assetImage}
                  style={getFloatingAssetStyle(name)}
                  draggable={false}
                />
              </div>
            ))}
          </PointerEffect>
        </div>
      </div>
    </section>
  );
}