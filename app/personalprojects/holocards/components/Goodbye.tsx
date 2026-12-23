import Link from "next/link";
import type { MouseEvent } from "react";
import { art } from "../data";
import { reducedMotion } from "../hooks/useCardMotion";

const FAN = [-2, -1, 0, 1, 2]; /* position of each card in the fan */

const toTop = (e: MouseEvent) =>
  e.currentTarget.closest(".hc")?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });

/** Closing section: you meet the fronts at the top and leave on the backs. */
export default function Goodbye() {
  return (
    <footer className="goodbye">
      <div className="fan" aria-hidden="true">
        {FAN.map((n) => <img key={n} src={art("dorso")} alt="" loading="lazy" decoding="async" style={{ "--n": n } as React.CSSProperties} />)}
      </div>
      <h2>Goodbye, for now.</h2>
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
