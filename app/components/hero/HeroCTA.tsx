"use client";

import Image from "next/image";

import { useRotatingCTA } from "@/app/components/template/layout/useRotatingCTA";

type HeroCTAProps = {
  fontClass: string;
};

export default function HeroCTA({ fontClass }: HeroCTAProps) {
  const cta = useRotatingCTA();

  return (
    <div className="pointer-events-none z-20 max-w-full -mt-8 mb-8 md:-mt-14 md:mb-10">
      <div className="flex min-h-[40px] flex-col items-center justify-center">
        <div key={cta.value} className="koyote-cta-float flex items-center justify-center">
          {cta.type === "image" ? (
            <Image
              width={100} height={100}
              src={cta.value}
              alt=""
              aria-hidden="true"
              className="h-25 w-25 object-contain opacity-80 pixelated md:h-25"
            />
          ) : (
            <span
              className={`${fontClass} select-none wrap-break-word text-center text-[11px] tracking-[0.24em] text-white/65 sm:text-[12px] md:text-[13px]`}
              style={{
                textShadow:
                  "0 0 10px rgba(190,220,255,0.18), 0 0 24px rgba(190,220,255,0.08)",
              }}
            >
              {cta.value}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}