"use client";

import { useEffect, useRef } from "react";
import type { AsciiPlaybackMessage, createAsciiPlayback } from "./asciiPlayback";
import { useAsciiSettings } from "./AsciiProvider";
import { defaultAsciiSettings, getAsciiColors } from "./asciiSettings";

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
    const coarse = window.matchMedia("(pointer: coarse)");
    const centered = window.matchMedia("(width < 1280px), (pointer: coarse)");
    const display = document.createTextNode("");
    art.replaceChildren(display);

    let worker: Worker | undefined;
    let fallback: ReturnType<typeof createAsciiPlayback> | undefined;
    let disposed = false;
    let latestViewport: AsciiPlaybackMessage | undefined;
    let latestPlayback: AsciiPlaybackMessage | undefined;

    function showFrame(text: string) {
      if (!disposed && display.data !== text) display.data = text;
    }

    async function startMainThreadPlayback() {
      worker?.terminate();
      worker = undefined;
      const { createAsciiPlayback } = await import("./asciiPlayback");
      if (disposed) return;

      fallback = createAsciiPlayback(showFrame);
      if (latestViewport) fallback.dispatch(latestViewport);
      if (latestPlayback) fallback.dispatch(latestPlayback);
    }

    function dispatch(message: AsciiPlaybackMessage) {
      if (worker) worker.postMessage(message);
      else fallback?.dispatch(message);
    }

    try {
      worker = new Worker(new URL("./asciiBackground.worker.ts", import.meta.url));
      worker.onmessage = ({ data }: MessageEvent<string>) => showFrame(data);
      worker.addEventListener("error", () => {
        void startMainThreadPlayback();
      }, { once: true });
    } catch {
      void startMainThreadPlayback();
    }

    function layout() {
      if (!stage || !art || !scene) return;
      const { clientWidth: width, clientHeight: height } = stage;
      if (!width || !height) return;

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

      latestViewport = {
        kind: "resize",
        viewport: { scene, width, height, fontSize, cellWidth, centered: centered.matches },
      };
      dispatch(latestViewport);
    }

    function syncPlayback() {
      latestPlayback = {
        kind: "playback",
        playing: !pausedRef.current && !reducedMotion.matches && !document.hidden,
        frameInterval: 1000 / (coarse.matches ? 18 : 24),
      };
      dispatch(latestPlayback);
    }

    const observer = new ResizeObserver(layout);
    observer.observe(stage);
    reducedMotion.addEventListener("change", syncPlayback);
    coarse.addEventListener("change", syncPlayback);
    centered.addEventListener("change", layout);
    document.addEventListener("visibilitychange", syncPlayback);
    syncPlaybackRef.current = syncPlayback;
    syncPlayback();

    return () => {
      disposed = true;
      syncPlaybackRef.current = null;
      observer.disconnect();
      worker?.terminate();
      fallback?.stop();
      reducedMotion.removeEventListener("change", syncPlayback);
      coarse.removeEventListener("change", syncPlayback);
      centered.removeEventListener("change", layout);
      document.removeEventListener("visibilitychange", syncPlayback);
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
