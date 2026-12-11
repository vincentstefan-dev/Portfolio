"use client";

import { SplitHeading } from "@/app/components/motion/PointerEffect";
import {
  useEffect,
  useState,
  type ReactNode,
} from "react";

import Image from "next/image";
import { Bungee } from "next/font/google";

import {
  portfolioLogoStyles as rc,
} from "./Styles/portfolio-logo.styles";

/* ========================================
   FONT
======================================== */

const bungee = Bungee({
  subsets: ["latin"],
  weight: "400",
});

/* ========================================
   MULTICOLOR TITLE PALETTE
======================================== */

const TITLE_COLORS = [
  "#2688FF",
  "#FF2A8A",
  "#FF3048",
  "#31E626",
  "#FFD22E",
  "#FF9F1C",
  "#39D2E6",
] as const;

/* ========================================
   ROTATING LOGOS
======================================== */

const rotatingLogos = [
  {
    src: "/logos/8BIT.webp",
    alt: "Koyote 8-bit logo",
  },
  {
    src: "/logos/16bit.webp",
    alt: "Koyote 16-bit logo",
  },
  {
    src: "/logos/alien.webp",
    alt: "Koyote alien logo",
  },
  {
    src: "/logos/bluecrt.webp",
    alt: "Koyote blue CRT logo",
  },
  {
    src: "/logos/default.webp",
    alt: "Koyote default logo",
  },
  {
    src: "/logos/frutigerclean.webp",
    alt: "Koyote frutigerclean logo",
  },
  {
    src: "/logos/gamecube.webp",
    alt: "Koyote GameCube logo",
  },
  {
    src: "/logos/IOS.webp",
    alt: "Koyote iOS logo",
  },
  {
    src: "/logos/LINES.webp",
    alt: "Koyote lines logo",
  },
  {
    src: "/logos/liquidmetal.webp",
    alt: "Koyote liquid metal logo",
  },
  {
    src: "/logos/microsoft.webp",
    alt: "Koyote Microsoft logo",
  },
  {
    src: "/logos/minecraft.webp",
    alt: "Koyote Minecraft logo",
  },
  {
    src: "/logos/N64.webp",
    alt: "Koyote N64 logo",
  },
  {
    src: "/logos/plasma.webp",
    alt: "Koyote plasma logo",
  },
  {
    src: "/logos/polygon.webp",
    alt: "Koyote polygon logo",
  },
  {
    src: "/logos/purpleplasma.webp",
    alt: "Koyote purple plasma logo",
  },
  {
    src: "/logos/shineblue.webp",
    alt: "Koyote shine blue logo",
  },
  {
    src: "/logos/sleekps2.webp",
    alt: "Koyote sleek PS2 logo",
  },
  {
    src: "/logos/voxel.webp",
    alt: "Koyote voxel logo",
  },
  {
    src: "/logos/web2.0.webp",
    alt: "Koyote web 2.0 logo",
  },
  {
    src: "/logos/whitelines.webp",
    alt: "Koyote white lines logo",
  },
];

/* ========================================
   MULTICOLOR BUNGEE TITLE
======================================== */

function MulticolorTitle({
  title,
}: {
  title: string;
}) {
  const wordOffsets = title.split(" ").map((_, index, words) =>
    words.slice(0, index).reduce((length, word) => length + word.length, 0)
  );

  return (
    <span aria-label={title}>
      {title.split(" ").map(
        (
          word,
          wordIndex,
          words
        ) => (
          <span
            key={`${word}-${wordIndex}`}
            className="inline-block whitespace-nowrap"
          >
            {word.split("").map(
              (
                letter,
                index
              ) => {
                const color =
                  TITLE_COLORS[
                    (wordOffsets[wordIndex] + index) %
                      TITLE_COLORS.length
                  ];


                return (
                  <span
                    data-lab-glyph={letter}
                    key={`${letter}-${index}`}
                    className={
                      rc.titleLetter
                    }
                    style={{
                      color,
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
        )
      )}
    </span>
  );
}

/* ========================================
   MAIN COMPONENT
======================================== */

export default function PortfolioLogoSection() {
  const [
    activeIndex,
    setActiveIndex,
  ] = useState(0);

  /* ========================================
     AUTOMATIC LOGO ROTATION
  ======================================== */

  useEffect(() => {
    const interval =
      window.setInterval(() => {
        setActiveIndex(
          (currentIndex) =>
            (currentIndex + 1) %
            rotatingLogos.length
        );
      }, 600);

    return () => {
      window.clearInterval(
        interval
      );
    };
  }, []);

  const activeLogo =
    rotatingLogos[activeIndex];

  return (
    <section
      className={rc.section}
    >
      {/* ========================================
          TOP DECORATIVE IMAGE
      ======================================== */}

      <div
        aria-hidden="true"
        className={
          rc.decorativeImageWrap
        }
      >
        <Image
          src="/website-icons/paperairplane.webp"
          alt=""
          width={180}
          height={180}
          sizes="(min-width: 1280px) 88px, (min-width: 1024px) 72px, 58px"
          className={
            rc.decorativeImage
          }
        />
      </div>

      {/* ========================================
          MAIN GRID
      ======================================== */}

      <div
        className={rc.grid}
      >
        {/* ========================================
            LEFT TEXT COLUMN
        ======================================== */}

        <div
          className={
            rc.textColumn
          }
        >
          {/* ========================================
              LEFT DECORATIVE RAIL
          ======================================== */}

          <div
            className={
              rc.leftDecorLine
            }
          />

          <div
            className={
              rc.leftDecorDotTop
            }
          />

          <div
            className={
              rc.leftDecorDotMiddle
            }
          />

          <div
            className={
              rc.leftDecorDotBottom
            }
          />

          {/* ========================================
              KICKER
          ======================================== */}

          <div
            className={
              rc.kickerRow
            }
          >
            <p
              className={
                rc.kicker
              }
            >
              Logo Meaning
            </p>

            <div
              className={
                rc.kickerLine
              }
            />
          </div>

          {/* ========================================
              MULTICOLOR TITLE
          ======================================== */}

          <SplitHeading as="h2" aria-label="Logo"
            className={`${rc.title} ${bungee.className}`}
          >
            <MulticolorTitle
              title="Logo"
            />
          </SplitHeading>

          {/* ========================================
              TITLE DIVIDER
          ======================================== */}

          <div
            className={
              rc.titleDivider
            }
          >
            <div
              className={
                rc.titleDividerLine
              }
            />

            <span
              className={
                rc.titleDividerDot
              }
            />
          </div>

          {/* ========================================
              TAGS
          ======================================== */}

          <div
            className={
              rc.tags
            }
          >
            <MiniTag>
              Help
            </MiniTag>

            <MiniTag>
              Growth
            </MiniTag>

            <MiniTag>
              Movement
            </MiniTag>
          </div>

          {/* ========================================
              PARAGRAPH ONE
          ======================================== */}

          <p
            className={
              rc.paragraph
            }
          >
            The KOYOTE logo
            represents help as the
            foundation of growth.
            Its three human
            silhouettes show a
            person moving forward
            through different
            phases of development.
            Each step symbolizes
            progress,
            transformation, and
            evolution.
          </p>

          {/* ========================================
              PARAGRAPH TWO
          ======================================== */}

          <p
            className={
              rc.paragraphSecond
            }
          >
            The core idea is that
            growth does not happen
            alone. We move forward
            by helping others, and
            through helping others,
            we also help ourselves.
          </p>

          {/* ========================================
              CORE MESSAGE
          ======================================== */}

          <div
            className={
              rc.coreBox
            }
          >
            <p
              className={
                rc.coreKicker
              }
            >
              Core Message
            </p>

            <p
              className={
                rc.coreText
              }
            >
              KOYOTE stands for
              the belief that goals
              are achieved
              collectively, not
              individually. Each
              silhouette marks a
              phase of movement,
              showing that personal
              and creative growth
              is a process. The
              final message is
              simple: we grow when
              we help, and we help
              because growth is
              shared.
            </p>
          </div>
        </div>

        {/* ========================================
            RIGHT LOGO COLUMN
        ======================================== */}

        <div
          className={
            rc.logoColumn
          }
        >
          {/* ========================================
              ROTATING LOGO
          ======================================== */}

          <div
            className={
              rc.logoFrame
            }
          >
            <Image width={1536} height={1024} sizes="(min-width: 1024px) 30vw, 65vw"
              key={
                activeLogo.src
              }
              src={
                activeLogo.src
              }
              alt={
                activeLogo.alt
              }
              className={
                rc.logoImage
              }
              onError={() => {
                console.error(
                  "Logo failed to load:",
                  activeLogo.src
                );
              }}
            />
          </div>

          {/* ========================================
              WORDMARK
          ======================================== */}

          <div
            className={
              rc.wordmarkFrame
            }
          >
            <Image width={1672} height={941} sizes="(min-width: 1024px) 30vw, 65vw"
              src="/OSnames/16bit.webp"
              alt="Koyote 16-bit wordmark"
              className={
                rc.wordmarkImage
              }
              onError={() => {
                console.error(
                  "Wordmark failed to load: /OSnames/16bit.webp"
                );
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================================
   MINI TAG
======================================== */

function MiniTag({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <span
      className={
        rc.miniTag
      }
    >
      {children}
    </span>
  );
}