"use client";

import { useEffect, useRef, useState } from "react";
import { useThemeMode } from "@/app/components/template/theme/ThemeProvider";

import {
  backgroundThemes,
  basicTheme,
  basicThemePool,
  basicVideos,
  randomVideos,
  pickRandom,
  type BackgroundTheme,
} from "@/app/components/template/theme/backgroundThemes";

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

type ThemedBackgroundProps = {
  onReady?: (player: any) => void;
};

const BASIC_THEME_SESSION_KEY = "koyote-basic-theme-name";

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

export default function ThemedBackground({ onReady }: ThemedBackgroundProps) {
  const { siteMode } = useThemeMode();

  const playerContainerRef = useRef<HTMLDivElement | null>(null);

  const [activeTheme, setActiveTheme] = useState(basicTheme);
  const [activeVideoId, setActiveVideoId] = useState(basicVideos[0]);

  useEffect(() => {
    if (siteMode === "random") {
      setActiveTheme(pickRandom(backgroundThemes));
      setActiveVideoId(pickRandom(randomVideos));
      return;
    }

    setActiveTheme(getOrCreateSessionTheme(BASIC_THEME_SESSION_KEY, basicThemePool));
    setActiveVideoId(basicVideos[0]);
  }, [siteMode]);

  useEffect(() => {
    const container = playerContainerRef.current;
    if (!container) return;

    let cancelled = false;
    let player: { destroy(): void } | undefined;
    let seekTimeout: ReturnType<typeof setTimeout> | undefined;

    const createPlayer = () => {
      if (cancelled || player || !window.YT?.Player) return;

      // YouTube replaces this node. Keep the React-owned container mounted.
      const mount = document.createElement("div");
      container.appendChild(mount);
      player = new window.YT.Player(mount, {
        videoId: activeVideoId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          rel: 0,
          modestbranding: 1,
          loop: 1,
          playlist: activeVideoId,
          playsinline: 1,
          enablejsapi: 1,
        },
        events: {
          onReady: (event: any) => {
            if (cancelled) return;
            const ytPlayer = event.target;

            ytPlayer.mute();
            ytPlayer.setVolume(20);
            ytPlayer.playVideo();

            seekTimeout = setTimeout(() => {
              const duration = ytPlayer.getDuration?.();

              if (duration && duration > 10) {
                const randomStart = Math.floor(Math.random() * (duration - 10));
                ytPlayer.seekTo(randomStart, true);
              }
            }, 800);

            onReady?.(ytPlayer);
          },
          onStateChange: (event: any) => {
            if (cancelled) return;
            if (event.data === window.YT.PlayerState.PLAYING) {
              container.style.visibility = "";
            }
            if (event.data === window.YT.PlayerState.ENDED) {
              event.target.playVideo();
            }
          },
          onError: () => {
            if (cancelled) return;
            clearTimeout(seekTimeout);
            // Keep the theme visible if YouTube cannot play the background.
            container.style.visibility = "hidden";
          },
        },
      });
    };

    if (window.YT?.Player) {
      createPlayer();
    } else {
      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]',
      );

      if (!existingScript) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(script);
      }

      window.onYouTubeIframeAPIReady = createPlayer;
    }

    return () => {
      cancelled = true;

      clearTimeout(seekTimeout);
      if (window.onYouTubeIframeAPIReady === createPlayer) {
        delete window.onYouTubeIframeAPIReady;
      }
      player?.destroy();
      container.replaceChildren();
      container.style.visibility = "";
    };
  }, [activeVideoId, onReady]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {/* YOUTUBE VIDEO LAYER */}
      <div className="absolute left-1/2 top-1/2 h-[120vh] w-[120vw] -translate-x-1/2 -translate-y-1/2 overflow-hidden">
        <div
          ref={playerContainerRef}
          className="absolute left-1/2 top-1/2 aspect-video h-auto min-h-[120vh] w-[213.34vh] min-w-[120vw] -translate-x-1/2 -translate-y-1/2 [&>iframe]:h-full [&>iframe]:w-full"
        />
      </div>

      {/* BASE COLOR LAYER */}
      <div
        className={`pointer-events-none absolute inset-0 transition-all duration-700 ${activeTheme.base}`}
      />

      {/* MAIN GRADIENT LAYER */}
      <div
        className={`pointer-events-none absolute inset-0 transition-all duration-700 ${activeTheme.mainGradient}`}
      />

      {/* EXTRA GLOW / STREAK LAYERS */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className={`absolute left-0 top-0 h-40 w-full transition-all duration-700 ${activeTheme.topGlow}`}
        />

        <div
          className={`absolute left-0 top-[23%] h-20 w-full blur-2xl transition-all duration-700 ${activeTheme.midBand}`}
        />

        <div
          className={`absolute left-[-10%] top-[34%] h-32 w-[130%] rotate-[-3deg] blur-3xl transition-all duration-700 ${activeTheme.streakOne}`}
        />

        <div
          className={`absolute left-[-10%] top-[55%] h-36 w-[130%] rotate-[1deg] blur-3xl transition-all duration-700 ${activeTheme.streakTwo}`}
        />
      </div>
    </div>
  );
}