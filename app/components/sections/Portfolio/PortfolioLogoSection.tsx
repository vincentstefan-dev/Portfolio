import { SplitHeading } from "@/app/components/motion/PointerEffect";
import type { ReactNode } from "react";

import { PortfolioLogoRotation, PortfolioWordmark } from "./PortfolioLogoMotion";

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
            className={`${rc.title} ${bungee.className} neon-heading`}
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

          <PortfolioLogoRotation />
          <PortfolioWordmark />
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