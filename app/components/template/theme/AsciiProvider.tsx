"use client";

import { onNextFrame } from "@/app/components/motion/afterPaint";
import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { readAsciiSettings, storeAsciiSettings, type AsciiSettings } from "./asciiSettings";

const AsciiContext = createContext<{
  settings: AsciiSettings | null;
  setSettings: Dispatch<SetStateAction<AsciiSettings | null>>;
} | null>(null);

export function AsciiProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AsciiSettings | null>(null);

  useEffect(() => onNextFrame(() => {
    setSettings(readAsciiSettings());
  }), []);

  useEffect(() => {
    if (settings) storeAsciiSettings(settings);
  }, [settings]);

  return (
    <AsciiContext.Provider value={{ settings, setSettings }}>
      {children}
    </AsciiContext.Provider>
  );
}

export function useAsciiSettings() {
  const context = useContext(AsciiContext);
  if (!context) throw new Error("useAsciiSettings must be used inside AsciiProvider");
  return context;
}
