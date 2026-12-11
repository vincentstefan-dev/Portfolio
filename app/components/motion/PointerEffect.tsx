"use client";

import Image, { type ImageProps } from "next/image";
import { Children, cloneElement, isValidElement, useCallback, useEffect, useRef, type CSSProperties, type PointerEvent, type Ref, type ReactNode } from "react";
import styles from "./pointerEffect.module.css";

type PointerEffectProps = {
  as?: "span" | "h1" | "h2" | "h3" | "div" | "section";
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
  ref?: Ref<HTMLElement>;
  spritesOnly?: boolean;
  trackScroll?: boolean;
  "aria-labelledby"?: string;
  "aria-hidden"?: "true";
  "aria-label"?: string;
};

const spriteTargets = "[data-lab-sprite], [data-lab-window]";
const splitTargets = `[data-lab-glyph], ${spriteTargets}`;
const motionQuery = "(hover: hover) and (prefers-reduced-motion: no-preference)";
const motionProperties = ["--split-x", "--split-y", "--split-angle", "--split-strength"];

function clearMotion(element: HTMLElement) {
  for (const property of motionProperties) element.style.removeProperty(property);
}

export function PointerWord({ text }: { text: string }) {
  return [...text].map((letter, index) => (
    <span key={index} data-lab-glyph={letter}>{letter}</span>
  ));
}

function splitHeadingText(children: ReactNode): ReactNode {
  return Children.map(children, (child) => {
    if (typeof child === "string") {
      return child.split(/(\s+)/).map((part, index) => (
        part && (/^\s+$/.test(part) ? part : (
          <span key={index} className={styles.word}><PointerWord text={part} /></span>
        ))
      ));
    }

    if (
      isValidElement<{ children?: ReactNode; "data-lab-glyph"?: string }>(child) &&
      child.type === "span" && child.props["data-lab-glyph"] === undefined
    ) {
      return cloneElement(child, {}, splitHeadingText(child.props.children));
    }

    return child;
  });
}

function getHeadingText(children: ReactNode): string {
  return Children.toArray(children).map((child) => {
    if (typeof child === "string" || typeof child === "number") return String(child);
    if (!isValidElement<{ children?: ReactNode }>(child)) return "";
    return child.type === "br" ? " " : getHeadingText(child.props.children);
  }).join("");
}

export function SplitHeading({ children, ...props }: PointerEffectProps & { as: "h1" | "h2" | "h3" }) {
  const label = props["aria-label"] ?? getHeadingText(children).replace(/\s+/g, " ").trim();
  return <PointerEffect {...props} aria-label={label || undefined}>{splitHeadingText(children)}</PointerEffect>;
}

export function PointerSprite(props: ImageProps) {
  return (
    <div data-lab-sprite>
      <Image
        {...props}
        alt={props.alt}
        onLoad={(event) => {
          const image = event.currentTarget;
          image.parentElement?.style.setProperty("--lab-sprite", `url("${image.currentSrc}")`);
          props.onLoad?.(event);
        }}
      />
    </div>
  );
}

export default function PointerEffect({ as: Tag = "span", children, className = "", spritesOnly, trackScroll, ref, ...props }: PointerEffectProps) {
  const targets = spritesOnly ? spriteTargets : splitTargets;
  const active = useRef(new Set<HTMLElement>());
  const frame = useRef<number | null>(null);
  const pointer = useRef<{ x: number; y: number; target: HTMLElement } | null>(null);
  const motion = useRef<MediaQueryList | null>(null);

  const reset = useCallback(() => {
    pointer.current = null;
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    active.current.forEach(clearMotion);
    active.current.clear();
  }, []);

  const queueSplit = useCallback(() => {
    if (!pointer.current || !motion.current?.matches || frame.current !== null) return;

    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      if (!pointer.current) return;
      const { x, y, target } = pointer.current;
      const letters = [...target.querySelectorAll<HTMLElement>(targets)];
      const bounds = letters.map((letter) => letter.getBoundingClientRect());

      letters.forEach((letter, index) => {
        const { left, top, width, height } = bounds[index];
        const dx = left + width / 2 - x;
        const dy = top + height / 2 - y;
        const radius = letter.hasAttribute("data-lab-sprite")
          ? Math.max(34, Math.min(240, Math.max(height, width) * 0.8))
          : Math.max(34, Math.min(115, height * 1.25));
        const isWindow = letter.hasAttribute("data-lab-window");
        const xRadius = isWindow ? Math.max(radius, width * 0.85) : radius;
        const yRadius = isWindow ? Math.max(radius, height * 0.85) : radius;
        const strength = Math.max(0, 1 - Math.hypot(dx / xRadius, dy / yRadius));
        if (!strength || !width || !height) {
          if (active.current.delete(letter)) clearMotion(letter);
          return;
        }
        active.current.add(letter);
        letter.style.setProperty("--split-x", `${(dx / xRadius) * strength * 18}px`);
        letter.style.setProperty("--split-y", `${-strength * Math.min(height * 0.12, 14)}px`);
        letter.style.setProperty("--split-angle", `${(dx < 0 ? -1 : 1) * strength * 8}deg`);
        letter.style.setProperty("--split-strength", String(strength));
      });
    });
  }, [targets]);

  useEffect(() => {
    const preference = window.matchMedia(motionQuery);
    motion.current = preference;
    preference.addEventListener("change", reset);
    if (trackScroll) window.addEventListener("scroll", queueSplit, { passive: true, capture: true });
    return () => {
      preference.removeEventListener("change", reset);
      if (trackScroll) window.removeEventListener("scroll", queueSplit, true);
      reset();
    };
  }, [queueSplit, reset, trackScroll]);

  function handlePointer({ currentTarget, clientX, clientY, pointerType }: PointerEvent<HTMLElement>) {
    if (pointerType === "touch" || !motion.current?.matches) return;
    pointer.current = { x: clientX, y: clientY, target: currentTarget };
    queueSplit();
  }

  return (
    <Tag
      {...props}
      ref={ref as Ref<HTMLDivElement>}
      className={`${className} ${styles.lettering}`}
      onPointerEnter={handlePointer}
      onPointerMove={handlePointer}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
    </Tag>
  );
}
