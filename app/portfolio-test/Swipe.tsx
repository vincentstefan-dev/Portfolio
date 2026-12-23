"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** A row you swipe; reports which child is in front. */
export default function Swipe({ className, label, fit, children }: { className: string; label: string; fit?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [front, setFront] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const row = ref.current!;
    const items = Array.from(row.children) as HTMLElement[];
    let frame = 0;
    const find = () => {
      frame = 0;
      const middle = row.scrollLeft + row.clientWidth / 2;
      const gaps = items.map((c) => Math.abs(c.offsetLeft + c.offsetWidth / 2 - middle));
      const near = gaps.indexOf(Math.min(...gaps));
      items.forEach((c, i) => c.classList.toggle("on", i === near));
      /* row takes the height of the chapter in front, so nothing scrolls inside it */
      if (fit) row.style.height = `${items[near].offsetHeight + 20}px`;
      setFront(near);
      setCount(items.length);
    };
    const queue = () => { frame ||= requestAnimationFrame(find); };
    queue();
    row.addEventListener("scroll", queue, { passive: true });
    return () => { cancelAnimationFrame(frame); row.removeEventListener("scroll", queue); };
  }, [fit]);

  const go = (i: number) => {
    const row = ref.current!, item = row.children[i] as HTMLElement;
    row.scrollTo({ left: item.offsetLeft - (row.clientWidth - item.offsetWidth) / 2, behavior: "smooth" });
  };

  return (
    <>
      <div className={`pt-row ${className}`} ref={ref} aria-label={label}>{children}</div>
      <div className="pt-nav">
        <button aria-label={`Previous ${label}`} disabled={front === 0} onClick={() => go(front - 1)}>←</button>
        <span aria-live="polite">{front + 1} of {count || 1}</span>
        <button aria-label={`Next ${label}`} disabled={front === count - 1} onClick={() => go(front + 1)}>→</button>
      </div>
    </>
  );
}
