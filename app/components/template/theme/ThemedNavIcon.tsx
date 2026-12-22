"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { useThemeMode } from "@/app/components/template/theme/ThemeProvider";

type GlowStyle = {
  text: string;
  shadow: string;
  bg: string;
};

type ThemedNavIconProps = {
  icon?: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  img?: string;
  gif: string;
  glow: GlowStyle;
};

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export default function ThemedNavIcon({
  icon: Icon,
  img,
  gif,
  glow,
}: ThemedNavIconProps) {
  const { isRandomMode } = useThemeMode();
  const mounted = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);

  /*
    Prevent hydration mismatch.

    The server may not know the real theme/random mode state.
    So the server render and first client render must match.
    After hydration, mounted becomes true and the real icon can render safely.
  */
  if (!mounted) {
    return (
      <div className="relative flex h-12 w-12 items-center justify-center overflow-visible">
        <div className="h-12 w-12" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="relative flex h-12 w-12 items-center justify-center overflow-visible">
      {/* RANDOM MODE → GIF */}
      {isRandomMode && (
        <Image width={48} height={48}
          src={gif}
          unoptimized={gif.startsWith("/nav/")}
          alt=""
          className="h-12 w-12 object-contain transition-transform duration-200 group-hover:scale-[4]"
        />
      )}

      {/* NORMAL MODE → CUSTOM IMAGE */}
      {!isRandomMode && img && (
        <>
          <div className="relative flex h-[12.5rem] w-[12.5rem] items-center justify-center">
            <Image width={200} height={200}
              src={img}
              alt=""
              className="h-[12.5rem] w-[12.5rem] object-contain transition-transform duration-200 group-hover:scale-200 group-hover:-translate-y-1"
            />
          </div>

          {/* glow layer */}
          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <div
              className={`h-full w-full rounded-full bg-white/0 blur-xl ${glow.bg}`}
            />
          </div>
        </>
      )}

      {/* NORMAL MODE → DEFAULT ICON */}
      {!isRandomMode && !img && Icon && (
        <>
          <Icon
            strokeWidth={1.8}
            className={`h-12 w-12 text-white transition duration-300 group-hover:scale-110 ${glow.text} ${glow.shadow}`}
          />

          {/* glow layer */}
          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <div
              className={`h-full w-full rounded-full bg-white/0 blur-xl ${glow.bg}`}
            />
          </div>
        </>
      )}
    </div>
  );
}