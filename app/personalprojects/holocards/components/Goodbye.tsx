import Link from "next/link";
import { useEffect, useRef, type MouseEvent } from "react";
import { art } from "../data";
import { reducedMotion } from "../hooks/useCardMotion";
import NeonText from "./NeonText";

const FAN = [-2, -1, 0, 1, 2]; /* position of each card in the fan */

const toTop = (e: MouseEvent) =>
  e.currentTarget.closest(".hc")?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });

/** Closing section: you meet the fronts at the top and leave on the backs. */
export default function Goodbye() {
  const fan = useRef<HTMLDivElement>(null);

  /* the fan opens as you scroll down to it: --p runs from 0 (stacked) to 1 (spread) */
  useEffect(() => {
    const el = fan.current!;
    if (reducedMotion()) return;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const p = (innerHeight - el.getBoundingClientRect().top) / Math.min(innerHeight * 0.55, 420);
      el.style.setProperty("--p", String(Math.min(1, Math.max(0, p))));
    };
    const queue = () => { frame ||= requestAnimationFrame(paint); };
    paint();
    document.addEventListener("scroll", queue, { capture: true, passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("scroll", queue, { capture: true });
      removeEventListener("resize", queue);
    };
  }, []);

  return (
    <footer className="goodbye">
      <div className="fan" ref={fan} aria-hidden="true">
        {FAN.map((n) => <img key={n} src={art("dorso")} alt="" loading="lazy" decoding="async" style={{ "--n": n } as React.CSSProperties} />)}
      </div>
      <h2><NeonText text="Goodbye, for now." /></h2>
      <p>Thanks for flipping through. Want cards, or a site like this?</p>
      <nav aria-label="Where to next">
        <Link className="cta primary" href="/contact">Start a project</Link>
        <Link className="cta" href="/personalprojects">Back to archive</Link>
      </nav>
      <div className="signoff">
        <span>Hand-drawn by Koyote</span>
        <button onClick={toTop}>Back to top ↑</button>
      </div>
    </footer>
  );
}
