"use client";

import { useEffect, useState } from "react";
import { useThemeMode } from "@/app/components/template/theme/ThemeProvider";

import {
  basicTheme,
  basicThemePool,
  pickRandom,
  randomThemePool,
  type BackgroundTheme,
} from "@/app/components/template/theme/backgroundThemes";

import dynamic from "next/dynamic";

const AsciiBackground = dynamic(() => import("./AsciiBackground"), { ssr: false });

const BASIC_THEME_SESSION_KEY = "koyote-basic-theme-name";

// Client memory survives route remounts and resets with a new document.
let randomTheme: BackgroundTheme | undefined;

function findThemeByName(
  themes: BackgroundTheme[],
  themeName: string | null,
): BackgroundTheme | null {
  if (!themeName) return null;

  return themes.find((theme) => theme.name === themeName) ?? null;
}

function getOrCreateSessionTheme(
  key: string,
  pool: BackgroundTheme[],
): BackgroundTheme {
  const savedThemeName = window.sessionStorage.getItem(key);
  const savedTheme = findThemeByName(pool, savedThemeName);

  if (savedTheme) {
    return savedTheme;
  }

  const nextTheme = pickRandom(pool);
  window.sessionStorage.setItem(key, nextTheme.name);

  return nextTheme;
}

export default function ThemedBackground({ pauseAscii = false }: { pauseAscii?: boolean }) {
  const { siteMode } = useThemeMode();
  const [activeTheme, setActiveTheme] = useState(basicTheme);

  useEffect(() => {
    if (siteMode === "random") {
      randomTheme ??= pickRandom(randomThemePool);
      setActiveTheme(randomTheme);
      return;
    }

    setActiveTheme(getOrCreateSessionTheme(BASIC_THEME_SESSION_KEY, basicThemePool));
  }, [siteMode]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 isolate overflow-hidden max-xl:bg-[#070c18] pointer-coarse:bg-[#070c18]">
      {/* BASE COLOR LAYER */}
      <div
        className={`pointer-events-none absolute inset-0 transition-colors duration-200 ${activeTheme.base}`}
      />

      {/* MAIN GRADIENT LAYER */}
      <div
        className={`pointer-events-none absolute inset-0 transition-colors duration-200 ${activeTheme.mainGradient}`}
      />

      <AsciiBackground paused={pauseAscii} />

      {/* EXTRA GLOW / STREAK LAYERS */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className={`absolute left-0 top-0 h-40 w-full transition-colors duration-200 ${activeTheme.topGlow}`}
        />

        <div
          className={`absolute left-0 top-[23%] h-20 w-full blur-2xl transition-colors duration-200 ${activeTheme.midBand}`}
        />

        <div
          className={`absolute left-[-10%] top-[34%] h-32 w-[130%] rotate-[-3deg] blur-3xl transition-colors duration-200 ${activeTheme.streakOne}`}
        />

        <div
          className={`absolute left-[-10%] top-[55%] h-36 w-[130%] rotate-[1deg] blur-3xl transition-colors duration-200 ${activeTheme.streakTwo}`}
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 hidden h-[clamp(3rem,12svh,8rem)] bg-gradient-to-b from-[#070c18] to-transparent max-xl:block pointer-coarse:block"
      />
    </div>
  );
}