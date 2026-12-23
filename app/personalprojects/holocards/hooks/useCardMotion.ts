import { useCallback, useEffect, useRef, type PointerEvent, type RefObject } from "react";

const MAX_TILT = 16;
/* a shake = this many card widths travelled inside SHAKE_MS */
const SHAKE_DIST = 1.35, SHAKE_MS = 220, COOLDOWN = 900;

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Tilt, foil movement and shake detection.
 * Writes transform and opacity straight to the DOM, so moving the pointer never re-renders React.
 */
export function useCardMotion(tilt: RefObject<HTMLDivElement | null>, onShake: () => void) {
  const state = useRef({ x: 0.5, y: 0.5, h: 0, tx: 0.5, ty: 0.5, th: 0, frame: 0, maxTilt: MAX_TILT });
  const shake = useRef({ px: 0, py: 0, travelled: 0, since: 0, last: 0, fired: false });
  const dom = useRef<HTMLElement[]>([]); /* [card, holo, flare] */

  const aim = useCallback((x: number, y: number, h: number) => {
    const paint = () => {
      const s = state.current, [el, holo, flare] = dom.current;
      s.x += (s.tx - s.x) * 0.16;
      s.y += (s.ty - s.y) * 0.16;
      s.h += (s.th - s.h) * 0.12;
      el.style.transform = `perspective(1100px) rotateX(${(0.5 - s.y) * s.maxTilt}deg) rotateY(${(s.x - 0.5) * s.maxTilt}deg) scale(${1 + s.h * 0.035})`;
      holo.style.transform = `translate3d(${s.x * -56.5}%, ${s.y * -56.5}%, 0)`;
      holo.style.opacity = String(0.24 + s.h * 0.34);
      flare.style.transform = `translate3d(${(s.x - 0.5) * 50}%, ${(s.y - 0.5) * 50}%, 0)`;
      flare.style.opacity = String(0.25 + s.h * 0.4);
      const moving = Math.abs(s.tx - s.x) + Math.abs(s.ty - s.y) + Math.abs(s.th - s.h) > 0.003;
      s.frame = moving ? requestAnimationFrame(paint) : 0;
    };
    const s = state.current;
    Object.assign(s, { tx: x, ty: y, th: h });
    if (!s.frame) s.frame = requestAnimationFrame(paint);
  }, []);

  useEffect(() => {
    const card = tilt.current!, s = state.current;
    dom.current = [card, ...[".holo", ".flare"].map((q) => card.querySelector<HTMLElement>(q)!)];
    s.maxTilt = reducedMotion() ? 0 : MAX_TILT;
    return () => cancelAnimationFrame(s.frame);
  }, [tilt]);

  return {
    aim,
    /** true if the current press already flipped the card */
    shook: () => shake.current.fired,
    press: () => { shake.current.fired = false; },
    leave: () => aim(0.5, 0.5, 0),
    move: (e: PointerEvent) => {
      const r = tilt.current!.parentElement!.getBoundingClientRect(); /* untilted box */
      const clamp = (v: number) => Math.min(1, Math.max(0, v));
      aim(clamp((e.clientX - r.left) / r.width), clamp((e.clientY - r.top) / r.height), 1);

      if (e.pointerType === "touch") return; /* on touch a sideways flick is the swipe */
      const k = shake.current, now = e.timeStamp;
      if (now - k.since > SHAKE_MS) Object.assign(k, { since: now, travelled: 0 });
      else k.travelled += Math.hypot(e.clientX - k.px, e.clientY - k.py);
      k.px = e.clientX;
      k.py = e.clientY;
      if (k.travelled > r.width * SHAKE_DIST && now - k.last > COOLDOWN) {
        Object.assign(k, { last: now, travelled: 0, fired: true });
        onShake();
      }
    },
  };
}
