import { useEffect, useRef } from "react";
import { reducedMotion } from "../hooks/useCardMotion";
import { COLORS } from "./NeonText";

const GLYPHS = ["*", "+", "o", "x", "#", "%", "@", "~", "="];
const EVERY = 380, LIFE = 1200, SPARKS = 28, FRAME = 1000 / 30;

type Spark = { x: number; y: number; vx: number; vy: number; born: number; color: string; glyph: string };

/** ASCII fireworks: one small canvas, 30 frames a second, asleep while off screen. */
export default function Fireworks({ on, className = "fireworks" }: { on: boolean; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!on || reducedMotion()) return;
    const canvas = ref.current!, ctx = canvas.getContext("2d")!;
    let sparks: Spark[] = [], frame = 0, last = 0, next = 0, side = 0, w = 0, h = 0;
    const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

    const size = () => {
      const dpr = Math.min(devicePixelRatio, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = "700 15px ui-monospace, Menlo, Consolas, monospace";
      ctx.textAlign = "center";
    };

    /* alternate sides, leaving the offer card in the middle readable */
    const burst = (now: number) => {
      side ^= 1;
      const reach = Math.min(w / 2, 420);
      const x = w / 2 + (side ? 1 : -1) * reach * (0.3 + Math.random() * 0.55);
      const y = h * (0.3 + Math.random() * 0.3);
      const color = pick(COLORS), glyph = pick(GLYPHS);
      for (let i = 0; i < SPARKS; i++) {
        const a = (i / SPARKS) * Math.PI * 2, v = (i % 2 ? 0.09 : 0.15) * (0.8 + Math.random() * 0.4) * Math.min(1, h / 360);
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, born: now, color, glyph });
      }
    };

    const paint = (now: number) => {
      frame = requestAnimationFrame(paint);
      if (now - last < FRAME) return;
      last = now;
      if (now >= next) { burst(now); next = now + EVERY; }
      sparks = sparks.filter((s) => now - s.born < LIFE);
      ctx.clearRect(0, 0, w, h);
      for (const s of sparks) {
        const t = now - s.born, ease = (1 - Math.exp(-t / 420)) * 420;
        ctx.globalAlpha = 1 - (t / LIFE) ** 2;
        ctx.fillStyle = s.color;
        ctx.fillText(t > LIFE * 0.65 ? "." : s.glyph, s.x + s.vx * ease, s.y + s.vy * ease + t * t * 0.000045 * Math.min(1, h / 360));
      }
    };

    const stop = () => { cancelAnimationFrame(frame); frame = 0; };
    const seen = new IntersectionObserver(([e]) => {
      stop();
      if (!e.isIntersecting) return;
      size();
      frame = requestAnimationFrame(paint);
    });
    seen.observe(canvas);
    addEventListener("resize", size);
    return () => {
      stop();
      seen.disconnect();
      removeEventListener("resize", size);
      ctx.clearRect(0, 0, w, h);
    };
  }, [on]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
