import { useEffect, useRef, useState, type ReactNode } from "react";
import { reducedMotion } from "../hooks/useCardMotion";

/** Desktop: the card grid. Phones and tablets: a swipeable deck with one card in front. */
export default function Deck({ count, children }: { count: number; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [front, setFront] = useState(0);

  useEffect(() => {
    const deck = ref.current!;
    let frame = 0;
    const find = () => {
      frame = 0;
      const middle = deck.scrollLeft + deck.clientWidth / 2;
      const cards = Array.from(deck.children) as HTMLElement[];
      const gaps = cards.map((c) => Math.abs(c.offsetLeft + c.offsetWidth / 2 - middle));
      const near = gaps.indexOf(Math.min(...gaps));
      cards.forEach((c, i) => c.classList.toggle("centred", i === near));
      setFront(near);
    };
    const queue = () => { frame ||= requestAnimationFrame(find); };
    /* cards you can't see stop swaying */
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle("off", !e.isIntersecting)));
    Array.from(deck.children).forEach((c) => seen.observe(c));
    find();
    deck.addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      deck.removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, []);

  const go = (i: number) => {
    const deck = ref.current!, card = deck.children[i] as HTMLElement;
    deck.scrollTo({ left: card.offsetLeft - (deck.clientWidth - card.offsetWidth) / 2, behavior: reducedMotion() ? "auto" : "smooth" });
  };

  return (
    <>
      <section className="grid" ref={ref}>{children}</section>
      <div className="decknav">
        <button aria-label="Previous card" disabled={front === 0} onClick={() => go(front - 1)}>←</button>
        <span aria-live="polite">{front + 1} of {count}</span>
        <button aria-label="Next card" disabled={front === count - 1} onClick={() => go(front + 1)}>→</button>
      </div>
    </>
  );
}
