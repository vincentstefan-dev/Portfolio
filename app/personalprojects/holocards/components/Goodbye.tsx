import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { art } from "../data";
import { reducedMotion } from "../hooks/useCardMotion";
import Fireworks from "./Fireworks";
import NeonText from "./NeonText";

const FAN = [-2, -1, 0, 1, 2]; /* position of each card in the fan */

const toTop = (e: MouseEvent) =>
  e.currentTarget.closest(".hc")?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });

/** Closing section: you meet the fronts at the top and leave on the backs. */
export default function Goodbye({ onParty }: { onParty: (on: boolean) => void }) {
  const fan = useRef<HTMLDivElement>(null);
  const [party, setParty] = useState(false); /* true while the offer is showing */
  useEffect(() => onParty(party), [party, onParty]);

  /* once the stack is fully on screen, scrolling on opens it: --p runs from 0 (stacked) to 1 (spread).
     Fully open, the middle card turns over. */
  useEffect(() => {
    const el = fan.current!;
    if (reducedMotion()) { el.classList.add("turned"); return; }
    const turn = (on: boolean) => { el.classList.toggle("turned", on); setParty(on); };
    let frame = 0;
    const paint = () => {
      frame = 0;
      const p = Math.min(1, Math.max(0, (innerHeight - el.getBoundingClientRect().bottom - 20) / 240));
      el.style.setProperty("--p", String(p));
      if (p === 1) turn(true);
      else if (p < 0.6) turn(false);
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
      <Fireworks on={party} />
      <div className="fan" ref={fan}>
        {FAN.map((n) => {
          const back = <img src={art("dorso")} alt="" loading="lazy" decoding="async" />;
          const style = { "--n": n } as React.CSSProperties;
          if (n) return <span key={n} style={style} aria-hidden="true">{back}</span>;
          return (
            <Link key={n} style={style} className="deal" href="/contact" aria-label="30% off with code MISHI30. Start a project">
              <span className="turn">
                {back}
                <span className="offer">
                  <NeonText text="30% OFF" />
                  <small>code</small>
                  <b>MISHI30</b>
                </span>
              </span>
            </Link>
          );
        })}
      </div>
      <h2><NeonText text="Goodbye, for now." /></h2>
      <p>Thanks for flipping through. Want my creativity on your team? I’m ready.</p>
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
