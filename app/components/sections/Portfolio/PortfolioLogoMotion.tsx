"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { portfolioLogoStyles as rc } from "./Styles/portfolio-logo.styles";
import "./portfolio-logo-motion.css";

const LOGO_INTERVAL_MS = 1_200;
const sizes = "(min-width: 1024px) 30vw, 65vw";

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

export function PortfolioLogoRotation() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(new Set());
  const nextChangeAt = useRef<number | null>(null);
  const next = (active + 1) % rotatingLogos.length;
  const canRotate = nearViewport && pageVisible;
  const activeIsLoaded = loaded.has(active);
  const nextIsLoaded = loaded.has(next);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const observer = new IntersectionObserver(([entry]) => setNearViewport(entry.isIntersecting), {
      rootMargin: "250px 0px",
    });
    observer.observe(frame);

    const syncVisibility = () => setPageVisible(!document.hidden);
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    if (!canRotate) {
      nextChangeAt.current = null;
      return;
    }
    if (!activeIsLoaded) return;

    nextChangeAt.current ??= performance.now() + LOGO_INTERVAL_MS;
    if (!nextIsLoaded) return;

    const timeout = window.setTimeout(() => {
      nextChangeAt.current = performance.now() + LOGO_INTERVAL_MS;
      setLoaded(new Set([active, next]));
      setPrevious(active);
      setActive(next);
    }, Math.max(0, nextChangeAt.current - performance.now()));
    return () => window.clearTimeout(timeout);
  }, [active, next, canRotate, activeIsLoaded, nextIsLoaded]);

  return (
    <div ref={frameRef} className={rc.logoFrame}>
      {[previous, active, canRotate || nextIsLoaded ? next : null].map((index) => {
        if (index === null) return null;
        const { src, alt } = rotatingLogos[index];
        const state = index === active ? "active" : index === next ? "next" : "previous";

        return (
          <Image
            key={src}
            width={1536}
            height={1024}
            sizes={sizes}
            src={src}
            alt={state === "active" ? alt : ""}
            aria-hidden={state !== "active"}
            className={`${rc.logoImage} portfolio-logo-variant`}
            data-logo-state={state}
            loading={canRotate ? "eager" : "lazy"}
            onLoad={() => setLoaded((current) => current.has(index) ? current : new Set([...current, index]))}
          />
        );
      })}
    </div>
  );
}

export function PortfolioWordmark() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number | undefined;
    let visible = false;
    let lastProgress = -1;

    function updateGlow() {
      if (!glow || !visible || reducedMotion.matches || frame !== undefined) return;
      frame = requestAnimationFrame(() => {
        frame = undefined;
        const { top, height } = glow.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (window.innerHeight - top) / ((window.innerHeight + height) / 2)));
        if (progress === lastProgress) return;
        lastProgress = progress;
        glow.style.setProperty("--wordmark-glow", String(progress));
      });
    }

    function stopTracking() {
      window.removeEventListener("scroll", updateGlow, true);
      window.removeEventListener("resize", updateGlow);
      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        window.addEventListener("scroll", updateGlow, { passive: true, capture: true });
        window.addEventListener("resize", updateGlow);
        updateGlow();
      } else {
        stopTracking();
      }
    });
    observer.observe(glow);
    reducedMotion.addEventListener("change", updateGlow);

    return () => {
      observer.disconnect();
      stopTracking();
      reducedMotion.removeEventListener("change", updateGlow);
    };
  }, []);

  return (
    <div className={rc.wordmarkFrame}>
      <div ref={glowRef} className="portfolio-wordmark-glow">
        <Image width={1672} height={941} sizes={sizes} src="/OSnames/16bit.webp" alt="Koyote OS" className={rc.wordmarkImage} />
      </div>
    </div>
  );
}
