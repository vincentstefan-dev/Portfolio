"use client";

import Image from "next/image";
import { onNextFrame } from "@/app/components/motion/afterPaint";
import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useState,
} from "react";

import "./neon-hero-decorations.css";

type PngPosition = {
  left: string;
  top: string;
  width: string;
  rotation: string;
};

type DecorativePngConfig = {
  id: string;
  src: string;
  width: number;
  height: number;
  mobile: PngPosition;
  small: PngPosition;
  medium: PngPosition;
  large: PngPosition;
};

type DecorationMode =
  | "mobile"
  | "desktop";

type PngCssVariables = CSSProperties & {
  [key: `--${string}`]: string | number;
};

/*
|--------------------------------------------------------------------------
| DECORATIVE PNG POSITIONS
|--------------------------------------------------------------------------
|
| MOBILE / SMALL / MEDIUM:
| These positions are now designed to surround the HERO TITLE.
|
| LARGE:
| Original desktop positions are preserved.
|
*/

const decorativePngs: DecorativePngConfig[] = [
  /*
  |--------------------------------------------------------------------------
  | TOP LEFT — BLUE STAR
  |--------------------------------------------------------------------------
  */

  {
    id: "bluestarthingy-top",
    src: "/website-icons/bluestarthingy.webp",
    width: 2100,
    height: 1500,

    mobile: {
      left: "70%",
      top: "-20%",
      width: "68px",
      rotation: "-6deg",
    },

    small: {
      left: "1%",
      top: "-10%",
      width: "78px",
      rotation: "-6deg",
    },

    medium: {
      left: "2%",
      top: "-9%",
      width: "90px",
      rotation: "-6deg",
    },

    /*
    |--------------------------------------------------
    | DESKTOP — UNCHANGED
    |--------------------------------------------------
    */

    large: {
      left: "2%",
      top: "-2%",
      width: "175px",
      rotation: "-6deg",
    },
  },

  /*
  |--------------------------------------------------------------------------
  | BOTTOM RIGHT — STAR
  |--------------------------------------------------------------------------
  */

  {
    id: "star-thing-bottom",
    src: "/website-icons/star%20thing.webp",
    width: 576,
    height: 561,

    mobile: {
      left: "77%",
      top: "73%",
      width: "62px",
      rotation: "6deg",
    },

    small: {
      left: "79%",
      top: "73%",
      width: "74px",
      rotation: "6deg",
    },

    medium: {
      left: "80%",
      top: "74%",
      width: "86px",
      rotation: "6deg",
    },

    /*
    |--------------------------------------------------
    | DESKTOP — UNCHANGED
    |--------------------------------------------------
    */

    large: {
      left: "72%",
      top: "78%",
      width: "130px",
      rotation: "6deg",
    },
  },

  /*
  |--------------------------------------------------------------------------
  | LOWER LEFT — BLUE STAR
  |--------------------------------------------------------------------------
  */

  {
    id: "bluestarthingy-left",
    src: "/website-icons/bluestarthingy.webp",
    width: 2100,
    height: 1500,

    mobile: {
      left: "-7%",
      top: "55%",
      width: "58px",
      rotation: "-12deg",
    },

    small: {
      left: "-5%",
      top: "54%",
      width: "68px",
      rotation: "-12deg",
    },

    medium: {
      left: "-3%",
      top: "53%",
      width: "80px",
      rotation: "-12deg",
    },

    /*
    |--------------------------------------------------
    | DESKTOP — UNCHANGED
    |--------------------------------------------------
    */

    large: {
      left: "-47%",
      top: "37%",
      width: "200px",
      rotation: "-12deg",
    },
  },

  /*
  |--------------------------------------------------------------------------
  | TOP RIGHT — STAR
  |--------------------------------------------------------------------------
  */

  {
    id: "star-thing-right",
    src: "/website-icons/star%20thing.webp",
    width: 576,
    height: 561,

    mobile: {
      left: "80%",
      top: "7%",
      width: "58px",
      rotation: "12deg",
    },

    small: {
      left: "82%",
      top: "6%",
      width: "68px",
      rotation: "12deg",
    },

    medium: {
      left: "84%",
      top: "5%",
      width: "78px",
      rotation: "12deg",
    },

    /*
    |--------------------------------------------------
    | DESKTOP — UNCHANGED
    |--------------------------------------------------
    */

    large: {
      left: "86%",
      top: "-5%",
      width: "105px",
      rotation: "12deg",
    },
  },
];

/*
|--------------------------------------------------------------------------
| RANDOM MOTION
|--------------------------------------------------------------------------
*/

function randomBetween(
  min: number,
  max: number,
) {
  return (
    Math.random() *
      (max - min) +
    min
  );
}

function randomDirection(
  min: number,
  max: number,
) {
  const distance =
    randomBetween(
      min,
      max,
    );

  return Math.random() < 0.5
    ? -distance
    : distance;
}

function createRandomMotion(): PngCssVariables {
  return {
    "--png-x-1": `${randomDirection(
      3,
      10,
    ).toFixed(1)}px`,

    "--png-y-1": `${randomDirection(
      3,
      12,
    ).toFixed(1)}px`,

    "--png-rotate-1": `${randomDirection(
      1,
      4,
    ).toFixed(1)}deg`,

    "--png-x-2": `${randomDirection(
      5,
      15,
    ).toFixed(1)}px`,

    "--png-y-2": `${randomDirection(
      5,
      17,
    ).toFixed(1)}px`,

    "--png-rotate-2": `${randomDirection(
      2,
      6,
    ).toFixed(1)}deg`,

    "--png-x-3": `${randomDirection(
      3,
      12,
    ).toFixed(1)}px`,

    "--png-y-3": `${randomDirection(
      3,
      14,
    ).toFixed(1)}px`,

    "--png-rotate-3": `${randomDirection(
      1,
      5,
    ).toFixed(1)}deg`,

    "--png-duration": `${randomBetween(
      5.5,
      10,
    ).toFixed(2)}s`,

    "--png-delay": `-${randomBetween(
      0,
      8,
    ).toFixed(2)}s`,
  };
}

/*
|--------------------------------------------------------------------------
| DECORATIVE PNG
|--------------------------------------------------------------------------
*/

function DecorativePng({
  config,
}: {
  config: DecorativePngConfig;
}) {
  const [
    motionStyle,
    setMotionStyle,
  ] =
    useState<PngCssVariables | null>(
      null,
    );

  useEffect(() => onNextFrame(() => {
    setMotionStyle(
      createRandomMotion(),
    );
  }), []);

  const pngStyle: PngCssVariables = {
    "--png-mobile-left":
      config.mobile.left,

    "--png-mobile-top":
      config.mobile.top,

    "--png-mobile-width":
      config.mobile.width,

    "--png-mobile-rotation":
      config.mobile.rotation,

    "--png-small-left":
      config.small.left,

    "--png-small-top":
      config.small.top,

    "--png-small-width":
      config.small.width,

    "--png-small-rotation":
      config.small.rotation,

    "--png-medium-left":
      config.medium.left,

    "--png-medium-top":
      config.medium.top,

    "--png-medium-width":
      config.medium.width,

    "--png-medium-rotation":
      config.medium.rotation,

    "--png-large-left":
      config.large.left,

    "--png-large-top":
      config.large.top,

    "--png-large-width":
      config.large.width,

    "--png-large-rotation":
      config.large.rotation,

    "--png-x-1": "4px",
    "--png-y-1": "-6px",
    "--png-rotate-1": "2deg",

    "--png-x-2": "-7px",
    "--png-y-2": "-12px",
    "--png-rotate-2": "-3deg",

    "--png-x-3": "3px",
    "--png-y-3": "-5px",
    "--png-rotate-3": "1deg",

    "--png-duration": "7s",
    "--png-delay": "0s",

    ...motionStyle,
  };

  return (
    <div
      aria-hidden="true"
      style={pngStyle}
      className={`decorative-png ${motionStyle ? "decorative-png--ready" : ""}`}
    >
      <div data-lab-sprite style={{ "--lab-sprite": `url("${config.src}")` } as CSSProperties}>
        <Image width={config.width} height={config.height} sizes="(min-width: 1024px) 160px, 100px" src={config.src} alt="" draggable={false} className="block h-auto w-full" />
      </div>
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| HERO DECORATIONS
|--------------------------------------------------------------------------
*/

export default function PortfolioHeroDecorations({
  children,
  mode = "desktop",
}: {
  children: ReactNode;
  mode?: DecorationMode;
}) {
  return (
    <div className="relative isolate overflow-visible">
      {/* ========================================
          MOBILE DECORATIONS

          Visible below lg only.
      ======================================== */}

      {mode === "mobile" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-visible lg:hidden"
        >
          {decorativePngs.map(
            (png) => (
              <DecorativePng
                key={`mobile-${png.id}`}
                config={png}
              />
            ),
          )}
        </div>
      )}

      {/* ========================================
          DESKTOP DECORATIONS

          Existing desktop placement.
      ======================================== */}

      {mode === "desktop" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 hidden overflow-visible lg:block"
        >
          {decorativePngs.map(
            (png) => (
              <DecorativePng
                key={`desktop-${png.id}`}
                config={png}
              />
            ),
          )}
        </div>
      )}

      {/* ========================================
          CONTENT
      ======================================== */}

      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}