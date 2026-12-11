"use client";

import { useEffect, useRef } from "react";
import { prepareAsciiScene, type Sample, type Frame } from "./asciiScenes";
import { useAsciiSettings } from "./AsciiProvider";
import { defaultAsciiSettings, getAsciiColors } from "./asciiSettings";

const glyphs = " .,:;-~=+*ox%#@";
const frameInterval = 1000 / 30;

export default function AsciiBackground({ paused = false }: { paused?: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLPreElement>(null);
  const pausedRef = useRef(paused);
  const syncPlaybackRef = useRef<(() => void) | null>(null);
  const { settings } = useAsciiSettings();
  const scene = settings?.scene;
  const [outer, highlight, trail] = getAsciiColors(settings ?? defaultAsciiSettings);

  useEffect(() => {
    pausedRef.current = paused;
    syncPlaybackRef.current?.();
  }, [paused]);

  useEffect(() => {
    const stage = stageRef.current;
    const art = artRef.current;
    if (!stage || !art || !scene) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const display = document.createTextNode("");
    art.replaceChildren(display);
    let time = scene === "comet" ? 5.2 : 2;
    let timer: number | undefined;
    let columns = 0;
    let rows = 0;
    let lines: string[] = [];
    let stars: Float64Array;
    let dither: Float64Array;
    let renderScene: ReturnType<typeof prepareAsciiScene> | undefined;

    function draw() {
      if (!renderScene) return;
      const frame: Frame = {
        t: time,
        moon: .27 * Math.sin(time * .22),
        lens: .27 * Math.sin(time * .32),
        shell: .45 + .26 * (.5 - .5 * Math.cos(time * .44)),
        binaryX: .37 * Math.cos(time * .55),
        binaryY: .23 * Math.sin(time * .55),
        shipDistance: .22 + .45 * (.5 + .5 * Math.cos(time * .38)),
        enginePulse: .65 + .35 * Math.sin(time * 11),
        streaks: scene === "meteors" ? Array.from({ length: 5 }, (_, i) => {
          const phase = (time * (.12 + i * .017) + i * .237) % 1;
          return {
            x: -1.78 + phase * 3.75 + i * .13,
            y: -1.12 + phase * 2.10 + (i % 3 - 1) * .44,
            fade: Math.min(1, phase * 14, (1 - phase) * 11),
          };
        }) : [],
      };
      for (let row = 0; row < rows; row++) {
        let line = "";
        for (let col = 0; col < columns; col++) {
          const index = row * columns + col;
          const value = renderScene(index, frame);
          const shadow = typeof value !== "number" && value.shadow;
          const star = shadow ? 0 : stars[index];
          const light = (typeof value === "number" ? value : value.light) + star;
          const glyph = Math.floor(light * 11 + dither[index]);
          line += glyphs[Math.min(glyphs.length - 1, Math.max(0, glyph))];
        }
        lines[row] = line;
      }
      const next = lines.join("\n");
      if (display.data !== next) display.data = next;
    }

    function layout() {
      if (!stage || !art || !scene) return;
      const { clientWidth: width, clientHeight: height } = stage;
      if (!width || !height) return;

      // Cap the number of characters while filling both small and large screens.
      const fontSize = Math.max(10, width / 100, height / 68);
      art.style.fontSize = `${fontSize}px`;
      art.style.lineHeight = `${fontSize}px`;
      const probe = document.createElement("span");
      probe.style.position = "absolute";
      probe.style.visibility = "hidden";
      probe.textContent = "MMMMMMMMMM";
      art.append(probe);
      const cellWidth = probe.getBoundingClientRect().width / 10;
      probe.remove();
      if (!cellWidth) return;

      columns = Math.floor(width / cellWidth);
      rows = Math.floor(height / fontSize);
      const scale = Math.min(width * .36, height * .42);
      const verticalCenter = window.matchMedia("(width < 1280px), (pointer: coarse)").matches
        ? rows / 2
        : rows * .56;
      const samples: Sample[] = [];
      lines = new Array<string>(rows);
      stars = new Float64Array(columns * rows);
      dither = new Float64Array(stars.length);
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < columns; col++) {
          const x = ((col + .5 - columns / 2) * cellWidth) / scale;
          const y = ((row + .5 - verticalCenter) * fontSize) / scale;
          const seed = ((col * 73856093 ^ row * 19349663) >>> 0) % 997 / 997;
          const index = samples.length;
          stars[index] = seed > .992 ? .11 + .16 * (seed - .992) / .008 : 0;
          dither[index] = (seed - .5) * 1.15;
          samples.push({ x, y, radius: Math.hypot(x, y), angle: Math.atan2(y, x), seed });
        }
      }
      renderScene = prepareAsciiScene(scene, samples);
      draw();
    }

    function syncPlayback() {
      if (timer !== undefined) cancelAnimationFrame(timer);
      timer = undefined;
      if (!pausedRef.current && !reducedMotion.matches && !document.hidden) {
        let lastFrame: number | undefined;
        let nextFrame: number | undefined;
        function tick(now: number) {
          if (nextFrame === undefined || now + 1 >= nextFrame) {
            time += Math.min(50, now - (lastFrame ?? now)) / 1000;
            lastFrame = now;
            nextFrame = Math.max((nextFrame ?? now) + frameInterval, now + 1);
            draw();
          }
          timer = requestAnimationFrame(tick);
        }
        timer = requestAnimationFrame(tick);
      }
    }

    const observer = new ResizeObserver(layout);
    observer.observe(stage);
    reducedMotion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    syncPlaybackRef.current = syncPlayback;
    syncPlayback();
    return () => {
      syncPlaybackRef.current = null;
      observer.disconnect();
      reducedMotion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      if (timer !== undefined) cancelAnimationFrame(timer);
    };
  }, [scene]);

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      data-ascii-scene={scene}
      data-ascii-palette={settings?.palette}
      className="pointer-events-none absolute inset-0 grid place-items-center overflow-hidden"
    >
      <pre
        ref={artRef}
        className="m-0 whitespace-pre bg-clip-text font-mono text-transparent opacity-75"
        style={{
          backgroundImage: `linear-gradient(167deg, ${outer} 4%, ${highlight} 53%, ${trail} 93%)`,
          filter: `drop-shadow(0 0 3px ${trail}80)`,
          fontVariantLigatures: "none",
        }}
      />
    </div>
  );
}
