"use client";

import Image from "next/image";
import { SplitHeading } from "@/app/components/motion/PointerEffect";
import dynamic from "next/dynamic";
import { Bungee } from "next/font/google";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import Link from "next/link";
import { servicesRc as rc } from "./config/servicesConfig";

import mishi from "./mishi.module.css";
import { mishiFrames, mishiRows } from "./mishiFrames";

const ServiceCardPack = dynamic(() => import("./ServiceCardPack"), {
  ssr: false,
  loading: () => <p role="status" className="p-3 text-sm text-cyan-200">Loading the service pack…</p>,
});

const bungee = Bungee({ subsets: ["latin"], weight: "400" });

export const serviceCards = [
  {
    id: "build",
    color: "#2688FF",
    n: "01",
    title: "BUILD",
    text: "Websites, interfaces and systems that are fast, scalable and built with purpose.",
  },
  {
    id: "design",
    color: "#FF2A8A",
    n: "02",
    title: "DESIGN",
    text: "Visual systems, UI design and brand marketing that communicate clearly.",
  },
  {
    id: "strategy",
    color: "#FFD22E",
    n: "03",
    title: "STRATEGY",
    text: "Positioning, structure and systems thinking that move ideas forward.",
  },
  {
    id: "brandLogic",
    color: "#FF9F1C",
    n: "04",
    title: "BRAND LOGIC",
    text: "Brand systems, positioning and structure that give ideas clarity and consistency.",
  },
  {
    id: "experiment",
    color: "#39D2E6",
    n: "05",
    title: "EXPERIMENT",
    text: "Creative prototypes, testing and iteration that turn rough ideas into usable direction.",
  },
  {
    id: "data",
    color: "#A78BFA",
    n: "06",
    title: "DATA",
    text: "Statistical analysis and data visualization that turn raw information into clear insights.",
  },
] as const;

const desktopQuery = "(min-width: 64rem)";

function subscribeToDesktopLayout(onChange: () => void) {
  const query = window.matchMedia(desktopQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getDesktopLayout() {
  return window.matchMedia(desktopQuery).matches;
}

function getServerLayout() {
  return null;
}

export default function ServicesSection() {
  const desktop = useSyncExternalStore(subscribeToDesktopLayout, getDesktopLayout, getServerLayout);
  const pack = <ServiceCardPack services={serviceCards} headingClass={bungee.className} />;
  return (
    <section className={rc.section}>
      <div className={rc.background.grid} />

      <div className={rc.shell}>
        <div className={rc.mobile.wrapper}>
          <div className={rc.mobile.panel}>
            <p className={rc.mobile.eyebrow}>02 &gt; What I do</p>

            <SplitHeading as="h2" className={rc.mobile.heading}>
              From strategy to interface, I help brands shape digital concepts
              that are clear, functional, and ready to grow.
            </SplitHeading>

            <div className="flex justify-center">
              <Link href="/contact" className={rc.cta.project}>
                ● Start a project
              </Link>
            </div>
          </div>

          {desktop === false && pack}

          <div className={rc.mobile.panel}>
            <div className={rc.mobile.aboutHeader}>
              <div className={rc.mobile.aboutImageWrapper}>
                <Image width={120} height={120}
                  src="/aboutme/about-me3.png"
                  alt="Vincent"
                  className={rc.mobile.aboutImage}
                />

                <div className={rc.mobile.aboutImageOverlay} />
              </div>

              <p className={rc.mobile.aboutLabel}>About me</p>
            </div>

            <p className={rc.mobile.aboutText}>
              I am 28 years old, with a Guatemalan and German background. I grew
              up in the forests of Guatemala with a beautiful Siamese cat named
              Mishi.
            </p>

            <div className={rc.mobile.mishiWrapper}>
              {desktop === false && <AsciiMishi />}
            </div>
          </div>

        </div>

        <div className={rc.desktop.wrapper}>
          <aside className={rc.desktop.leftAside}>
            <p className={rc.desktop.leftEyebrow}>02 &gt; WHAT I DO</p>

            <div className={rc.desktop.leftTextStack}>
              <p>
                From strategy to interface, I help brands shape digital concepts
                that are clear, functional, and ready to grow.
              </p>

              <Link href="/contact" className={rc.cta.project}>
                ● Start a project
              </Link>
            </div>

            <div className={rc.desktop.aboutBlock}>
              <div className={rc.desktop.aboutHeader}>
                <div className={rc.desktop.aboutImageWrapper}>
                  <Image width={120} height={120}
                    src="/aboutme/about-me3.png"
                    alt="Vincent"
                    className={rc.desktop.aboutImage}
                  />

                  <div className={rc.desktop.aboutImageOverlay} />
                </div>

                <p className={rc.desktop.aboutLabel}>ABOUT ME</p>
              </div>

              <p className={rc.desktop.aboutText}>
                I’m 28 years old and come from a Guatemalan and German
                background. I grew up in the forests of Guatemala with a
                beautiful Siamese cat named Mishi.
              </p>

              <div className={rc.desktop.mishiWrapper}>
                {desktop === true && <AsciiMishi />}
              </div>
            </div>
          </aside>

          <main className={rc.desktop.mainPanel}>
            <div className={rc.desktop.mainGlow} />

            <div className={rc.desktop.mainContent}>
              <SplitHeading as="h1" className={rc.desktop.headline}>
                A six-part system for shaping ideas into clear, functional, and
                ready to launch digital work.
              </SplitHeading>
            </div>

            {desktop === true && pack}
          </main>

        </div>
      </div>
    </section>
  );
}

const mishiGreeting = `### # #   #    #   # ###  ### # # ### #
 #  # ## ##    ## ##  #  #    # #  #  #
 #    # # #    # # #  #   ##  ###  #  #
 #    #   #    #   #  #     # # #  #
###   #   #    #   # ### ###  # # ### #`;
const mishiFirework = "\\  |  /\n . * .\n-- * --\n ' * '\n/  |  \\";

function AsciiMishi() {
  const [rainbow, setRainbow] = useState(false);
  const stageRef = useRef<HTMLButtonElement>(null);
  const frameRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const frame = frameRef.current;
    if (!stage || !frame) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const frameDuration = Math.max(1000 / 30, 7_000 / mishiFrames.length);
    let visible = false;
    let index = 0;
    let timer: number | undefined;

    function updatePlayback() {
      if (timer !== undefined) cancelAnimationFrame(timer);
      timer = undefined;
      const active = visible && !document.hidden && !reducedMotion.matches;
      if (stage) stage.dataset.playing = String(active);
      if (!frame) return;
      if (reducedMotion.matches) {
        index = 0;
        frame.textContent = mishiFrames[0];
      }
      if (!active) return;

      const start = performance.now() - index * frameDuration;
      function tick(now: number) {
        const next = Math.floor((now - start) / frameDuration) % mishiFrames.length;
        if (next !== index && frame) {
          index = next;
          frame.textContent = mishiFrames[index];
        }
        timer = requestAnimationFrame(tick);
      }
      timer = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(stage);
    reducedMotion.addEventListener("change", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);

    return () => {
      observer.disconnect();
      if (timer !== undefined) cancelAnimationFrame(timer);
      reducedMotion.removeEventListener("change", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
    };
  }, []);

  return (
    <button
      type="button"
      className={mishi.stage}
      ref={stageRef}
      aria-label="Mishi the Siamese cat"
      aria-pressed={rainbow}
      onClick={() => setRainbow((active) => !active)}
    >
      <span className={mishi.viewport} style={{ "--mishi-rows": mishiRows } as CSSProperties}>
        <span ref={frameRef} className={mishi.frame} aria-hidden="true">{mishiFrames[0]}</span>
      </span>
      <span className="sr-only" aria-live="polite">{rainbow ? "I'm Mishi!" : ""}</span>
      <span className={mishi.greeting} aria-hidden="true">{mishiGreeting}</span>
      {rainbow && (
        <span className={mishi.fireworks} aria-hidden="true">
          <span>{mishiFirework}</span>
          <span>{mishiFirework}</span>
          <span>{mishiFirework}</span>
        </span>
      )}
    </button>
  );
}
