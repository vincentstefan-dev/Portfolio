import { useLayoutEffect, useRef, type RefObject } from "react";
import { reducedMotion } from "./useCardMotion";

/** Animates a card from its place in the grid to the centre of the page and back. */
export function useExpand(open: boolean, slot: RefObject<HTMLElement | null>, mover: RefObject<HTMLDivElement | null>, spin: RefObject<HTMLDivElement | null>) {
  const wasOpen = useRef(false);

  useLayoutEffect(() => {
    if (open === wasOpen.current) return;
    wasOpen.current = open;
    const m = mover.current!;
    const from = m.getBoundingClientRect();
    [m, spin.current!].forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
    m.classList.add("open"); /* stays fixed while it travels, both ways */
    const centre = m.getBoundingClientRect();
    const to = open ? centre : slot.current!.getBoundingClientRect();
    const at = (r: DOMRect) => `translate(${r.left - centre.left}px, ${r.top - centre.top}px) scale(${r.width / centre.width})`;
    const calm = reducedMotion();
    const anim = m.animate([{ transform: at(from) }, { transform: at(to) }], {
      duration: calm ? 1 : open ? 800 : 500,
      easing: "cubic-bezier(.25,1.15,.35,1)",
      fill: open ? "none" : "forwards",
    });
    if (open && !calm) {
      spin.current!.animate([{ transform: "rotateY(0deg)" }, { transform: "rotateY(360deg)" }], { duration: 800, easing: "cubic-bezier(.3,.7,.25,1)" });
    }
    if (!open) anim.onfinish = () => { m.classList.remove("open"); anim.cancel(); };
  }, [open, slot, mover, spin]);
}
