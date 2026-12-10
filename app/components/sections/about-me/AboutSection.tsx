"use client";

import Image from "next/image";
import Link from "next/link";
import { Code2, Rocket, UserRound } from "lucide-react";
import OnlineFlowerFab from "@/app/components/ui/OnlineFlowerFab";
import { aboutMeRc as rc } from "./config/aboutMeConfig";

export default function AboutSection() {
  return (
    <section className={rc.section}>
      <div className={rc.background.wrapper}>
        <div className={rc.background.grid} />
      </div>

      <div className={rc.rail.wrapper}>
        <span className={rc.rail.dotActive} />
        <span className={rc.rail.lineTop} />
        <span className={rc.rail.text}>Im Vincent :)</span>
        <span className={rc.rail.lineBottom} />
        <span className={rc.rail.dotInactive} />
      </div>

      <div className={rc.decorativeImages.backWrapper}>
        <Image
          src="/aboutme/about-me2.png"
          alt=""
          width={900}
          height={900}
          className={rc.decorativeImages.backImage}
          priority={false}
          sizes="(min-width: 1024px) 900px, 0px"
        />
      </div>

      <div className={rc.decorativeImages.frontWrapper}>
        <Image
          src="/aboutme/about-me.png"
          alt=""
          width={900}
          height={900}
          className={rc.decorativeImages.frontImage}
          priority={false}
          sizes="(min-width: 1024px) 900px, 0px"
        />
      </div>

      <div className={rc.profile.desktopWrapper}>
        <div className={rc.profile.desktopInner}>
          <Image
            src="/aboutme/about-profile.webp"
            alt="Vincent profile"
            width={900}
            height={900}
            className={rc.profile.desktopImage}
            priority
            sizes="(min-width: 1024px) 720px, 0px"
          />
        </div>
      </div>

      <div className={rc.layout.grid}>
        <div className={rc.layout.leftColumn}>
          <p className={rc.text.eyebrow}>This is me:</p>

          <h1 className={rc.text.title}>
            <span className="sm:whitespace-nowrap">M.Sc. in Business,</span>{" "}
            <span>Marketing &</span> <span>Game Theory.</span>
            <br />
            I love to code &
            <br />
            to create.
          </h1>

          <div className={rc.text.divider} />

          <h2 className={rc.text.subtitle}>
            Hi, I&apos;m Vincent creator of{" "}
            <span className="animate-rainbow-text font-semibold">Koyote</span>
          </h2>

          <p className={rc.text.paragraph}>
            I help people and projects turn rough ideas into digital concepts
            that are clear, intentional, and ready to launch.
            <br />
            <br />
            My work combines marketing, business strategy, game theory,
            statistics, web design, and code to create websites{" "}
            <span className="animate-rainbow-text font-semibold">
              [apps coming soon!]
            </span>
            , prototypes, brand experiences, and proof-of-concepts that make
            ideas easier to understand, test, deploy, and sell.
          </p>

          <div className={rc.cta.row}>
            <Link href="/contact" className={rc.cta.primary}>
              Let&apos;s talk! <span>↗</span>
            </Link>

            <button
              type="button"
              onClick={() => {
                window.scrollBy({
                  top: window.innerHeight,
                  behavior: "smooth",
                });
              }}
              className={rc.cta.secondary}
            >
              See how I think <span>↓</span>
            </button>
          </div>

          <div className={rc.profile.mobileWrapper}>
            <Image
              src="/aboutme/about-profile.webp"
              alt="Vincent profile"
              width={500}
              height={500}
              className={rc.profile.mobileImage}
              priority
              sizes="(max-width: 1023px) 230px, 0px"
            />
          </div>
        </div>

        <div className={rc.layout.rightColumn}>
          <div className={rc.cards.grid}>
            <div className={rc.cards.card}>
              <Code2 className={rc.cards.icon} />

              <h3 className={rc.cards.title}>Skills</h3>

              <p className={rc.cards.body}>
                Marketing strategy, business analysis, statistics, React,
                Python, R, Tailwind, and brand systems.
              </p>
            </div>

            <div className={rc.cards.card}>
              <Rocket className={rc.cards.icon} />

              <h3 className={rc.cards.title}>Currently working on</h3>

              <p className={rc.cards.body}>
                Koyote, Python-based apps, statistical data projects,
                client-facing design systems, brand concepts, and C++ console
                modding.
              </p>
            </div>

            <div className={rc.cards.cardCentered}>
              <UserRound className={rc.cards.iconCentered} />

              <h3 className={rc.cards.title}>Find me online</h3>

              <p className={rc.cards.smallBody}>
                Projects, code, experiments, and ways to reach me.
              </p>

              <div className={rc.cards.flowerWrapper}>
                <OnlineFlowerFab />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}