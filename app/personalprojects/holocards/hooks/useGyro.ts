import { useEffect, useState } from "react";

type Permissioned = { requestPermission?: () => Promise<"granted" | "denied"> };
let granted = false; /* iOS asks once; remembered for every card */

/**
 * Feeds the phone's tilt to the open card as a 0–1 position.
 * `ask` is true while iOS still needs a tap before it shares motion.
 */
export function useGyro(active: boolean, aim: (x: number, y: number, h: number) => void) {
  const [allowed, setAllowed] = useState(false);
  const needsTap = () => typeof (window.DeviceOrientationEvent as unknown as Permissioned | undefined)?.requestPermission === "function";

  useEffect(() => {
    if (!active || (needsTap() && !granted)) return;
    let rest: number | null = null; /* however the phone is held when the card opens */
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const read = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      rest ??= e.beta;
      aim(clamp(0.5 + e.gamma / 50), clamp(0.5 + (e.beta - rest) / 50), 1);
    };
    addEventListener("deviceorientation", read);
    return () => {
      removeEventListener("deviceorientation", read);
      aim(0.5, 0.5, 0);
    };
  }, [active, allowed, aim]);

  const enable = async () => {
    const answer = await (window.DeviceOrientationEvent as unknown as Permissioned).requestPermission!().catch(() => "denied");
    granted = answer === "granted";
    setAllowed(granted);
  };

  return { ask: active && !allowed && !granted && needsTap(), enable };
}
