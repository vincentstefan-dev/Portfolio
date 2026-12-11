"use client";

import { onNextFrame } from "@/app/components/motion/afterPaint";
import { useEffect, useState } from "react";
import {
  basicGlow,
  pickRandomGlow,
  type GlowStyle,
} from "../theme/homepageConfig";

export function useThemeGlow(siteMode: string) {
  const [glow, setGlow] = useState<GlowStyle>(basicGlow);

  useEffect(() => onNextFrame(() => {
    setGlow(siteMode === "random" ? pickRandomGlow() : basicGlow);
  }), [siteMode]);

  return glow;
}