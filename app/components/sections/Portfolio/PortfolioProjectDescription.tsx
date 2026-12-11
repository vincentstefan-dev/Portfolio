"use client";

import PointerEffect, { SplitHeading } from "@/app/components/motion/PointerEffect";
import {
  type ReactNode,
  useRef,
  useState,
} from "react";

import Link from "next/link";
import Image from "next/image";
import { Bungee } from "next/font/google";
import {
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import {
  portfolioDescriptionStyles as rc,
} from "./Styles/portfolio-description.styles";

/* ========================================
   BUNGEE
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
  "#2bd4eb",
] as const;

/* ========================================
   TYPES
======================================== */

type PortraitWindow = {
  title: string;
  src: string;
  alt: string;
  className: string;
};

/* ========================================
   PORTRAIT WINDOWS
======================================== */

const portraitWindows: PortraitWindow[] = [
  {
    title: "Vini Creator of Koyote",
    src: "/potraits/babyvini.png",
    alt: "Koyote portrait image 1",
    className:
      "lg:left-[49%] lg:top-[6%] lg:translate-x-[90px] lg:rotate-[-3deg] lg:z-30",
  },

  {
    title: "Antonia Amazing Girlfriend",
    src: "/potraits/antonia.png",
    alt: "Koyote portrait image 2",
    className:
      "lg:left-[66%] lg:top-[6%] lg:translate-x-[90px] lg:rotate-[2deg] lg:z-20",
  },

  {
    title: "Daniela Designer",
    src: "/potraits/danielabit.png",
    alt: "Koyote portrait image 3",
    className:
      "lg:left-[83%] lg:top-[8%] lg:translate-x-[90px] lg:rotate-[6deg] lg:z-30",
  },

  {
    title: "Dominique Designer",
    src: "/potraits/dominique.png",
    alt: "Koyote portrait image 4",
    className:
      "lg:left-[49%] lg:top-[52%] lg:translate-x-[90px] lg:rotate-[4deg] lg:z-20",
  },

  {
    title: "Alex Project Friend",
    src: "/potraits/alex.png",
    alt: "Koyote portrait image 5",
    className:
      "lg:left-[66%] lg:top-[52%] lg:translate-x-[90px] lg:rotate-[-3deg] lg:z-30",
  },

  {
    title: "Koyote Support",
    src: "/potraits/mishi.png",
    alt: "Koyote portrait image 6",
    className:
      "lg:left-[83%] lg:top-[53%] lg:translate-x-[90px] lg:rotate-[5deg] lg:z-10",
  },
];

/* ========================================
   MULTICOLOR HEADING
======================================== */

function MulticolorTitle({
  title,
  offset = 0,
}: {
  title: string;
  offset?: number;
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
            {word
              .split("")
              .map(
                (
                  letter,
                  index
                ) => {
                  const color =
                    TITLE_COLORS[
                      (wordOffsets[wordIndex] + index +
                        offset) %
                        TITLE_COLORS.length
                    ];


                  return (
                    <span
                      data-lab-glyph={letter}
                      key={`${letter}-${index}`}
                      className={
                        rc.infoTitleLetter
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

export default function PortfolioProjectDescription() {
  const [
    activeIndex,
    setActiveIndex,
  ] = useState(0);

  const mobileTrackRef =
    useRef<HTMLDivElement | null>(
      null
    );

  /* ========================================
     MOBILE CAROUSEL
  ======================================== */

  function scrollMobileTo(
    index: number
  ) {
    const track =
      mobileTrackRef.current;

    if (!track) {
      return;
    }

    track.scrollTo({
      left:
        index *
        track.clientWidth,
      behavior: "smooth",
    });
  }

  function setWindowIndex(
    index: number
  ) {
    setActiveIndex(index);

    requestAnimationFrame(() => {
      scrollMobileTo(index);
    });
  }

  function goToNextWindow() {
    const nextIndex =
      (activeIndex + 1) %
      portraitWindows.length;

    setWindowIndex(
      nextIndex
    );
  }

  function goToPreviousWindow() {
    const previousIndex =
      activeIndex === 0
        ? portraitWindows.length -
          1
        : activeIndex - 1;

    setWindowIndex(
      previousIndex
    );
  }

  function handleMobileScroll() {
    const track =
      mobileTrackRef.current;

    if (
      !track ||
      track.clientWidth === 0
    ) {
      return;
    }

    const nextIndex =
      Math.round(
        track.scrollLeft /
          track.clientWidth
      );

    if (
      portraitWindows[nextIndex] &&
      nextIndex !== activeIndex
    ) {
      setActiveIndex(
        nextIndex
      );
    }
  }

  return (
    <PointerEffect as="section" spritesOnly trackScroll
      className={rc.section}
    >
      <div
        className={rc.inner}
      >
        {/* ========================================
            TEXT CONTENT
        ======================================== */}

        <div
          className={
            rc.textContent
          }
        >
          <InfoBlock
            title="Where does it start?"
            colorOffset={0}
          >
            <p>
              Koyote is my personal
              creative project,
              where I combine what
              I have learned
              throughout my
              university career in
              Business, Marketing,
              and Game Theory with
              my deep personal
              passions for coding,
              illustration, and,
              most importantly,
              creative flexibility.

              <br />
              <br />

              I believe that, for
              both myself and
              Koyote, the essence
              of good work comes
              from flexibility,
              growth, and the
              desire to change.
              Being experimental
              and learning as a
              project is assembled
              is the key to
              creating something
              functional, aligned,
              and sustainable.

              <br />
              <br />

              I align deeply and
              personally with
              Koyote, and I hope
              that this alignment
              can meet you.
            </p>
          </InfoBlock>

          <InfoBlock
            title="The mentality"
            colorOffset={2}
          >
            <p>
              My small team and I
              address project
              challenges by being
              boldly experimental
              without being
              chaotic. We agreed
              to approach each
              project the same way
              we explored and
              completed our
              favorite video
              games: with
              curiosity, strategy,
              and a weirdly huge
              amount of research.

              <br />
              <br />

              Our team’s key
              pillars are:

              <br />

              • Creativity

              <br />

              • Game Theory, for
              strategic solutions

              <br />

              • Business acumen,
              after all, that is
              why we got these
              degrees

              <br />

              • Human interaction
              above all

              <br />
              <br />

              Our goal is to create
              projects that are
              sustainable, and to
              ensure that every
              handshake, virtual or
              in real life, leaves
              a lasting impression
              of friendship.
            </p>
          </InfoBlock>

          <InfoBlock
            title="Goal"
            colorOffset={4}
          >
            <p>
              <strong>
                Our final Goal with
                you
              </strong>{" "}
              is to deliver a
              project that meets
              the German standard
              of technical
              expertise, Strategy
              and Implementation{" "}
              <strong>
                without
              </strong>{" "}
              losing our Latin
              American roots deeply
              embedded in bold
              creative expression.
            </p>

            <div
              className={
                rc.tagWrap
              }
            >
              <Tag>
                Strategy
              </Tag>

              <Tag>
                Sustainability
              </Tag>

              <Tag>
                Creativity
              </Tag>

              <Tag>
                Technical expertise
              </Tag>
            </div>

            <p
              className={
                rc.blogParagraph
              }
            >
              You should check the{" "}
              <Link
                href="/personalprojects/blog"
                className={
                  rc.blogLink
                }
              >
                <span
                  className={
                    rc.blogLinkText
                  }
                >
                  Blog area
                </span>
              </Link>{" "}
              to see our creative
              expression at the
              fullest.
            </p>
          </InfoBlock>
        </div>

        {/* ========================================
            MOBILE PORTRAIT CAROUSEL
        ======================================== */}

        <div
          className={
            rc.mobileWindowsArea
          }
        >
          <div
            className={
              rc.mobileWindowButtons
            }
          >
            <button
              type="button"
              aria-label="Previous portrait"
              onClick={
                goToPreviousWindow
              }
              className={
                rc.mobileWindowButton
              }
            >
              <ArrowLeft
                aria-hidden="true"
                className={
                  rc.mobileWindowButtonIcon
                }
              />
            </button>

            <button
              type="button"
              aria-label="Next portrait"
              onClick={
                goToNextWindow
              }
              className={
                rc.mobileWindowButton
              }
            >
              <ArrowRight
                aria-hidden="true"
                className={
                  rc.mobileWindowButtonIcon
                }
              />
            </button>
          </div>

          <div
            ref={
              mobileTrackRef
            }
            onScroll={
              handleMobileScroll
            }
            className={
              rc.mobileWindowsTrack
            }
          >
            {portraitWindows.map(
              (item) => (
                <div
                  key={`${item.title}-mobile`}
                  className={
                    rc.mobileWindowSlide
                  }
                >
                  <XpImageWindow
                    title={
                      item.title
                    }
                    src={
                      item.src
                    }
                    alt={
                      item.alt
                    }
                    className=""
                    mobile
                  />
                </div>
              )
            )}
          </div>

          <div
            className={
              rc.mobileWindowDots
            }
          >
            {portraitWindows.map(
              (
                item,
                index
              ) => (
                <button
                  key={`${item.title}-dot`}
                  type="button"
                  aria-label={`Show ${item.title}`}
                  onClick={() =>
                    setWindowIndex(
                      index
                    )
                  }
                  className={`${
                    rc.mobileWindowDot
                  } ${
                    activeIndex ===
                    index
                      ? rc.mobileWindowDotActive
                      : rc.mobileWindowDotInactive
                  }`}
                />
              )
            )}
          </div>
        </div>

        {/* ========================================
            DESKTOP PORTRAIT WINDOWS
        ======================================== */}

        <div
          className={
            rc.windowsWrap
          }
        >
          {portraitWindows.map(
            (item) => (
              <XpImageWindow
                key={`${item.title}-desktop`}
                title={
                  item.title
                }
                src={
                  item.src
                }
                alt={
                  item.alt
                }
                className={
                  item.className
                }
              />
            )
          )}
        </div>
      </div>
    </PointerEffect>
  );
}

/* ========================================
   INFO BLOCK
======================================== */

function InfoBlock({
  title,
  colorOffset = 0,
  children,
}: {
  title: string;
  colorOffset?: number;
  children: ReactNode;
}) {
  return (
    <div
      className={
        rc.infoBlock
      }
    >
      <SplitHeading as="h2" aria-label={title}
        className={`${rc.infoTitle} ${bungee.className}`}
      >
        <MulticolorTitle
          title={title}
          offset={colorOffset}
        />
      </SplitHeading>

      <div
        className={
          rc.infoBody
        }
      >
        {children}
      </div>
    </div>
  );
}

/* ========================================
   TAG
======================================== */

function Tag({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <span
      className={rc.tag}
    >
      {children}
    </span>
  );
}

/* ========================================
   XP IMAGE WINDOW
======================================== */

function XpImageWindow({
  title,
  src,
  alt,
  className,
  mobile = false,
}: {
  title: string;
  src: string;
  alt: string;
  className: string;
  mobile?: boolean;
}) {
  return (
    <div
      data-lab-window
      className={`${rc.xpWindow} ${
        mobile
          ? rc.xpWindowMobile
          : ""
      } ${className}`}
    >
      <div
        className={
          rc.xpTitleBar
        }
      >
        <div
          className={
            rc.xpTitleLeft
          }
        >
          <span
            className={
              rc.xpFolderIcon
            }
          />

          <span
            className={
              rc.xpTitleText
            }
          >
            {title}
          </span>
        </div>

        <div
          className={
            rc.xpControls
          }
          aria-hidden="true"
        >
          <span
            className={
              rc.xpControlBlue
            }
          >
            _
          </span>

          <span
            className={
              rc.xpControlBlueSmall
            }
          >
            □
          </span>

          <span
            className={
              rc.xpControlRed
            }
          >
            ×
          </span>
        </div>
      </div>

      <div
        className={
          rc.xpBody
        }
      >
        <div className={rc.xpImageFrame}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes={
              mobile
                ? "90vw"
                : "(min-width: 1024px) 220px, 90vw"
            }
            className={
              rc.xpImage
            }
            priority={false}
          />
        </div>
      </div>
    </div>
  );
}