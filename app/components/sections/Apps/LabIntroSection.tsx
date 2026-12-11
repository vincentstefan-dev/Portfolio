"use client";

import type { CSSProperties } from "react";

import { coolstuffRc as rc } from "@/app/coolstuff/coolstuffResponsiveConfig";

import PointerEffect, { PointerSprite, PointerWord } from "@/app/components/motion/PointerEffect";
import "./lab-intro-section.css";

const processSteps = ["TINKER", "TEST", "BREAK", "REBUILD"];

type TileLetterProps = {
  children: string;
  color: string;
  rotation?: number;
};

type ExploreLetterData = {
  char: string;
  color: string;
  rotation: number;
};

type FloatingAssetStyle = CSSProperties & {
  "--asset-float-x": string;
  "--asset-float-y": string;
  "--asset-float-rotation": string;
};

const exploreLetters: ExploreLetterData[] = [
  { char: "E", color: "#ff3ec2", rotation: -3 },
  { char: "X", color: "#39cf35", rotation: 2 },
  { char: "P", color: "#ffdf22", rotation: -2 },
  { char: "L", color: "#1265d8", rotation: 3 },
  { char: "O", color: "#f89d1c", rotation: -2 },
  { char: "R", color: "#1caeaa", rotation: 2 },
  { char: "E", color: "#d31f69", rotation: -3 },

  { char: " ", color: "transparent", rotation: 0 },

  { char: "W", color: "#ffdf22", rotation: 2 },
  { char: "H", color: "#1265d8", rotation: -2 },
  { char: "A", color: "#39cf35", rotation: 3 },
  { char: "T", color: "#f89d1c", rotation: -2 },

  { char: " ", color: "transparent", rotation: 0 },

  { char: "I", color: "#d31f69", rotation: 2 },

  { char: " ", color: "transparent", rotation: 0 },

  { char: "H", color: "#1caeaa", rotation: -2 },
  { char: "A", color: "#ff3ec2", rotation: 3 },
  { char: "V", color: "#ffdf22", rotation: -3 },
  { char: "E", color: "#1265d8", rotation: 2 },

  { char: " ", color: "transparent", rotation: 0 },

  { char: "B", color: "#39cf35", rotation: -2 },
  { char: "U", color: "#f89d1c", rotation: 3 },
  { char: "I", color: "#d31f69", rotation: -2 },
  { char: "L", color: "#1caeaa", rotation: 2 },
  { char: "T", color: "#ffdf22", rotation: -3 },
];

const floatingAssetSettings = {
  camera: {
    duration: 4.2,
    delay: -0.7,
    direction: "normal",
    x: "7px",
    y: "-12px",
    rotation: "1deg",
  },

  globe: {
    duration: 5.1,
    delay: -2.1,
    direction: "reverse",
    x: "-8px",
    y: "-14px",
    rotation: "-1deg",
  },

  tools: {
    duration: 4.7,
    delay: -1.4,
    direction: "normal",
    x: "8px",
    y: "-10px",
    rotation: "1.2deg",
  },

  pencilCup: {
    duration: 3.9,
    delay: -2.6,
    direction: "reverse",
    x: "-6px",
    y: "-13px",
    rotation: "-1.3deg",
  },

  cursor: {
    duration: 3.3,
    delay: -1.1,
    direction: "normal",
    x: "10px",
    y: "-16px",
    rotation: "2deg",
  },

  document: {
    duration: 4.5,
    delay: -3.2,
    direction: "reverse",
    x: "-7px",
    y: "-11px",
    rotation: "-1deg",
  },
} as const;

type FloatingAssetName = keyof typeof floatingAssetSettings;

function getFloatingAssetStyle(
  assetName: FloatingAssetName,
): FloatingAssetStyle {
  const settings = floatingAssetSettings[assetName];

  return {
    "--asset-float-x": settings.x,
    "--asset-float-y": settings.y,
    "--asset-float-rotation": settings.rotation,
    animationDuration: `${settings.duration}s`,
    animationDelay: `${settings.delay}s`,
    animationDirection: settings.direction,
  };
}

function TileLetter({
  children,
  color,
  rotation = 0,
}: TileLetterProps) {
  const style = {
    "--tile-color": color,
    "--tile-rotation": `${rotation}deg`,
  } as CSSProperties;

  return (
    <span className="lab-tile-letter" style={style} data-lab-glyph={children}>
      {children}
    </span>
  );
}

function ExploreBuildsLink() {
  return (
    <a
      href="#lab-projects"
      aria-label="Explore what I have built"
      className={rc.labIntro.exploreLink}
    >
      <PointerEffect
        aria-hidden="true"
        className={rc.labIntro.exploreTitle}
      >
        {exploreLetters.map((letter, index) => {
          if (letter.char === " ") {
            return (
              <span
                key={`explore-space-${index}`}
                className={rc.labIntro.exploreSpace}
              />
            );
          }

          const letterStyle: CSSProperties = {
            color: letter.color,
            transform: `rotate(${letter.rotation}deg)`,
            textShadow: `
              2px 2px 0 rgba(0, 0, 0, 0.18),
              4px 4px 0 rgba(0, 0, 0, 0.10),
              0 0 10px currentColor
            `,
          };

          return (
            <span
              key={`explore-letter-${index}`}
              className={rc.labIntro.exploreLetter}
              style={letterStyle}
              data-lab-glyph={letter.char}
            >
              {letter.char}
            </span>
          );
        })}
      </PointerEffect>

      <span
        aria-hidden="true"
        className={rc.labIntro.exploreArrow}
        style={{
          textShadow:
            "2px 2px 0 rgba(0, 0, 0, 0.16), 0 0 10px rgba(255, 62, 194, 0.5)",
        }}
      >
        →
      </span>
    </a>
  );
}

export default function LabIntroSection() {
  return (
    <PointerEffect as="section" spritesOnly
      className="lab-intro"
      aria-labelledby="lab-intro-title"
    >
      <div className="lab-intro__content">
        {/* LEFT SIDE — TEXT */}
        <div className="lab-intro__copy">
          <PointerEffect
            as="h2"
            aria-label="The Lab"
            id="lab-intro-title"
            className="lab-intro__title"
          >
            <span className="lab-intro__title-row">
              <TileLetter color="#1265d8" rotation={-3}>
                T
              </TileLetter>

              <TileLetter color="#f89d1c" rotation={2}>
                H
              </TileLetter>

              <TileLetter color="#d31f69" rotation={-2}>
                E
              </TileLetter>
            </span>

            <span className="lab-intro__title-row lab-intro__title-row--lab">
              <TileLetter color="#39cf35" rotation={2}>
                L
              </TileLetter>

              <TileLetter color="#ffdf22" rotation={-2}>
                A
              </TileLetter>

              <TileLetter color="#1caeaa" rotation={3}>
                B
              </TileLetter>
            </span>
          </PointerEffect>

          <div
            className="lab-intro__underline"
            aria-hidden="true"
          >
            <span />
            <span />
          </div>

          <p className="lab-intro__description">
            The Lab is where I make small tools, apps, visual
            experiments, prototypes, and other things that begin
            with curiosity rather than a finished plan.
          </p>

          <p className="lab-intro__description lab-intro__description--secondary">
            Tinkering means learning through making: testing an
            idea, changing it, breaking it, and rebuilding it until
            something interesting appears.
          </p>

          <div
            className="lab-intro__process"
            aria-label="Tinkering process"
          >
            {processSteps.map((step, index) => (
              <div
                className="lab-intro__process-item"
                key={step}
              >
                <span className="lab-intro__process-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span>{step}</span>
              </div>
            ))}
          </div>

          <ExploreBuildsLink />
        </div>

        {/* RIGHT SIDE — PNG COMPOSITION */}
        <div
          className="lab-intro__visual"
          aria-hidden="true"
        >
          {/* CAMERA */}
          <div className="lab-intro__asset lab-intro__asset--camera">
            <PointerSprite
              src="/lab/lab-camera.png"
              alt=""
              width={1255}
              height={994}
              className={rc.labIntro.assetImage}
              style={getFloatingAssetStyle("camera")}
              draggable={false}
            />
          </div>

          {/* GLOBE */}
          <div className="lab-intro__asset lab-intro__asset--globe">
            <PointerSprite
              src="/lab/lab-globe.png"
              alt=""
              width={1254}
              height={1254}
              className={rc.labIntro.assetImage}
              style={getFloatingAssetStyle("globe")}
              draggable={false}
              priority
            />
          </div>

          {/* TOOLS */}
          <div className="lab-intro__asset lab-intro__asset--tools">
            <PointerSprite
              src="/lab/lab-tools.png"
              alt=""
              width={823}
              height={699}
              className={rc.labIntro.assetImage}
              style={getFloatingAssetStyle("tools")}
              draggable={false}
            />
          </div>

          {/* PENCIL CUP */}
          <div className="lab-intro__asset lab-intro__asset--pencilcup">
            <PointerSprite
              src="/lab/lab-pencilcup.png"
              alt=""
              width={1100}
              height={1100}
              className={rc.labIntro.assetImage}
              style={getFloatingAssetStyle("pencilCup")}
              draggable={false}
            />
          </div>

          {/* CURSOR */}
          <div className="lab-intro__asset lab-intro__asset--cursor">
            <PointerSprite
              src="/lab/lab-cursor.png"
              alt=""
              width={674}
              height={1200}
              className={rc.labIntro.assetImage}
              style={getFloatingAssetStyle("cursor")}
              draggable={false}
            />
          </div>

          {/* DOCUMENT */}
          <div className="lab-intro__asset lab-intro__asset--document">
            <PointerSprite
              src="/lab/lab-document.png"
              alt=""
              width={909}
              height={853}
              className={rc.labIntro.assetImage}
              style={getFloatingAssetStyle("document")}
              draggable={false}
            />
          </div>

          {/* DECORATIVE WORDS */}
          <PointerEffect as="div" className="lab-intro__word lab-intro__word--build">
            <PointerWord text="BUILD" />
          </PointerEffect>

          <PointerEffect as="div" className="lab-intro__word lab-intro__word--again">
            <PointerWord text="AGAIN!" />
          </PointerEffect>

          {/* DECORATIVE SPARK */}
          <div className="lab-doodle lab-doodle--spark">
            <span />
            <span />
            <span />
            <span />
          </div>

          {/* DECORATIVE MOTION LINES */}
          <div className="lab-doodle lab-doodle--motion">
            <span />
            <span />
            <span />
          </div>

          {/* DECORATIVE ARROW */}
          <div className="lab-doodle lab-doodle--arrow">
            <span className="lab-doodle__arrow-line" />
            <span className="lab-doodle__arrow-head" />
          </div>
        </div>
      </div>
    </PointerEffect>
  );
}