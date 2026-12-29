"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { House, Eye, Gamepad2, Clapperboard, Layers } from "lucide-react";
import { Space_Mono } from "next/font/google";

import { useThemeMode } from "@/app/components/template/theme/ThemeProvider";
import ThemedBackground from "@/app/components/template/theme/ThemedBackground";
import ThemedNavIcon from "@/app/components/template/theme/ThemedNavIcon";
import SiteSignature from "@/app/components/hero/SiteSignature";

import { useThemeGlow } from "@/app/components/template/layout/useThemeGlow";

import KoyotePageTransition from "@/app/components/Animations/Koyotestars/KoyotePageTransition";

import { personalProjectsRc as rc } from "./personalProjectsResponsiveConfig";

const spaceMono = Space_Mono({ subsets: ["latin"], weight: ["400"] });

type MenuItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  gif: string;
  /** A static page in /public: opened as a normal link. */
  staticPage?: boolean;
};

const schwimmenFish = "/schwimmen/img/toon-pez-naranja.webp";

/** The orange fish from the Schwimmen page, sized like the line icons next to it. */
function FishIcon({ className }: { className?: string }) {
  return (
    <span className={className}>
      <Image
        src={schwimmenFish}
        alt=""
        width={209}
        height={148}
        className="h-full w-full scale-[1.35] object-contain"
      />
    </span>
  );
}

const menuItems: MenuItem[] = [
  {
    label: "Home",
    icon: House,
    href: "/",
    gif: "/nav/mystar.webp",
  },
      {
    label: "The Concept of I",
    icon: Eye,
    href: "/personalprojects/blog",
    gif: "/nav/babyfinal.webp",
  },
  {
    label: "Vlog",
    icon: Clapperboard,
    href: "/personalprojects/vlog",
    gif: "/vlog/coyote.png",
  },
  {
    label: "HOLOCARDS",
    icon: Layers,
    href: "/personalprojects/holocards",
    gif: "/holocards/icon.webp",
  },
  {
    label: "Astronaut",
    icon: Eye,
    href: "/coolstuff/Astronaut",
    gif: "/nav/astronaut.webp",
  },
  {
    label: "The Second Screen",
    icon: Gamepad2,
    href: "/coolstuff/second-screen",
    gif: "/second-screen/thor.webp",
  },
  {
    label: "Schwimmen",
    icon: FishIcon,
    href: "/schwimmen/index.html",
    gif: schwimmenFish,
    staticPage: true,
  },
];

export default function PersonalProjectsPage() {
  const { siteMode } = useThemeMode();

  const glow = useThemeGlow(siteMode);

  return (
    <main className={rc.main}>
      <ThemedBackground />

      <KoyotePageTransition>
        <div className={rc.centerWrap}>
          <nav aria-label="Page navigation" className={rc.nav}>
            <div className={rc.grid}>
              {menuItems.map((item) => {
                const content = (
                  <>
                    <ThemedNavIcon
                      icon={item.icon}
                      gif={item.gif}
                      glow={glow}
                    />

                    <span className={rc.label}>{item.label}</span>
                  </>
                );

                return item.staticPage ? (
                  <a key={item.href} href={item.href} className={rc.link}>
                    {content}
                  </a>
                ) : (
                  <Link key={item.href} href={item.href} className={rc.link}>
                    {content}
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>

        <SiteSignature fontClass={spaceMono.className} />
      </KoyotePageTransition>
    </main>
  );
}