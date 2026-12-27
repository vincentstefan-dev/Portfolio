"use client";

import Image from "next/image";

import HeroAvatar from "@/app/components/hero/HeroAvatar";

type Logo = {
  src: string;
  alt?: string;
  className?: string;
  glow?: string;
  opacity?: number;
  scale?: number;
};

type HeroLogoProps = {
  logo: Logo;
};

export default function HeroLogo({ logo }: HeroLogoProps) {
  return (
    <div className="pointer-events-none z-20 flex justify-center">
      <div className="koyote-page-enter">
        <div className="relative inline-block leading-[0]">
          <Image
            width={1536} height={1024} sizes="(min-width: 1024px) 520px, (min-width: 768px) 450px, 190px"
            src={logo.src}
            alt="Koyote"
            className={logo.className ?? ""}
            style={{
              filter: logo.glow,
              opacity: logo.opacity ?? 1,
              transform: `scale(${logo.scale ?? 1})`,
            }}
          />
          <HeroAvatar logoSrc={logo.src} />
        </div>
      </div>
    </div>
  );
}