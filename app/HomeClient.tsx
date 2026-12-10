"use client";

import { useThemeMode } from "@/app/components/template/theme/ThemeProvider";
import dynamic from "next/dynamic";

import ThemedBackground from "@/app/components/template/theme/ThemedBackground";
import AtomicPlayer from "@/app/components/media/atomicplayer";

import { Space_Mono } from "next/font/google";

import { LOGO_BANK } from "@/app/components/template/theme/LOGO_BANK";
import { pickWeightedLogo } from "@/app/components/template/theme/logoUtils";
import HeroLogo from "@/app/components/hero/HeroLogo";

import UpdatePopup from "@/app/components/ui/UpdatePopup";
import HeroCTA from "@/app/components/hero/HeroCTA";
import NavGrid from "@/app/components/hero/NavGrid";
import SiteSignature from "@/app/components/hero/SiteSignature";

import PageTransitionWrapper from "@/app/components/template/layout/PageTransitionWrapper";
import { usePageTransition } from "@/app/components/template/layout/usePageTransition";

import { useAtomicPlayerControls } from "@/app/components/template/layout/useAtomicPlayerControls";
import { useEscapeClose } from "@/app/components/template/layout/useEscapeClose";
import { useThemeGlow } from "@/app/components/template/layout/useThemeGlow";

import { useCallback, useEffect, useState } from "react";

import { menuItems } from "@/app/components/template/theme/homepageConfig";

const ThemeModal = dynamic(
  () => import("@/app/components/template/theme/ThemeModal")
);

const spaceMono = Space_Mono({ subsets: ["latin"], weight: ["400"] });

export default function HomeClient({
  children,
}: {
  children?: React.ReactNode;
}) {

  const { siteMode, setSiteMode } = useThemeMode();

  const {
    playerRef,
    isPlaying,
    setIsPlaying,
    isMuted,
    setIsMuted,
    volume,
    setVolume,
    handlePlayerReady,
  } = useAtomicPlayerControls();

  const glow = useThemeGlow(siteMode);

  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);
  const [activeLogo, setActiveLogo] = useState(LOGO_BANK[0]);

  const isInitialBlur = usePageTransition();

  const closeThemeMenu = useCallback(() => setIsThemeMenuOpen(false), []);
  useEscapeClose({
    isOpen: isThemeMenuOpen,
    onClose: closeThemeMenu,
  });

  useEffect(() => {
    setActiveLogo(pickWeightedLogo());
  }, []);

  return (
    <main className="relative min-h-svh overflow-x-clip text-white">
      {children}
      <ThemedBackground onReady={handlePlayerReady} />

      <UpdatePopup
        id="early-access-v-0.2"
        title="Koyote Systems | v-0.2"
        message="HI! sorry but the site is currently in early access and may contain bugs or unfinished features. Feel free to explore and report any issues you find. Thanks for your understanding! -vs"
      />

      <AtomicPlayer
        playerRef={playerRef}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        isMuted={isMuted}
        setIsMuted={setIsMuted}
        volume={volume}
        setVolume={setVolume}
      />

      <PageTransitionWrapper isBlurred={isInitialBlur}>
        <div className="flex min-h-svh flex-col items-center px-[clamp(1rem,5vw,1.5rem)] pb-24 pt-8 md:pb-20 md:pt-10">
          <HeroLogo logo={activeLogo} />

          <HeroCTA fontClass={spaceMono.className} />

          <NavGrid
            items={menuItems}
            glow={glow}
            onOpenTheme={() => setIsThemeMenuOpen(true)}
          />
        </div>

        <SiteSignature fontClass={spaceMono.className} />
      </PageTransitionWrapper>

      {isThemeMenuOpen && (
        <ThemeModal
          onClose={closeThemeMenu}
          onApplyMode={setSiteMode}
          siteMode={siteMode}
        />
      )}
    </main>
  );
}