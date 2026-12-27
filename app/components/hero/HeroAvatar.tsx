"use client";

import styles from "./heroAvatar.module.css";

// Where the koyote's reaching hand is in each logo, as % of the image box.
const HANDS: Record<string, [number, number]> = {
  "/logos/16bit.webp": [88.5, 28.9],
  "/logos/8BIT.webp": [88.6, 30.9],
  "/logos/IOS.webp": [84.6, 20.8],
  "/logos/LINES.webp": [84.6, 23.1],
  "/logos/N64.webp": [89.5, 26.9],
  "/logos/alien.webp": [93.2, 20.1],
  "/logos/bluecrt.webp": [88.4, 25.2],
  "/logos/default.webp": [83.0, 25.5],
  "/logos/frutigerclean.webp": [91.0, 27.7],
  "/logos/gamecube.webp": [91.9, 23.0],
  "/logos/liquidmetal.webp": [77.0, 30.1],
  "/logos/microsoft.webp": [89.6, 25.3],
  "/logos/minecraft.webp": [92.1, 23.0],
  "/logos/plasma.webp": [91.8, 21.2],
  "/logos/polygon.webp": [89.7, 26.8],
  "/logos/purpleplasma.webp": [91.1, 21.9],
  "/logos/shineblue.webp": [88.5, 24.5],
  "/logos/sleekps2.webp": [89.0, 25.1],
  "/logos/voxel.webp": [92.2, 22.9],
  "/logos/web2.0.webp": [88.7, 24.9],
  "/logos/whitelines.webp": [86.5, 23.9],
};

/** The floating avatar in the koyote's hand: the shortcut into the little 3D world.
 *  It is a plain link, so nothing of the world is downloaded until someone taps it. */
export default function HeroAvatar({ logoSrc }: { logoSrc: string }) {
  const [x, y] = HANDS[logoSrc] ?? HANDS["/logos/default.webp"];

  return (
    <a
      href="/world/index.html"
      aria-label="Enter the Koyote virtual store"
      className={styles.door}
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/world/avatar.webp" alt="" width={129} height={240} className={styles.avatar} />
      <span className={styles.hint}>enter my world</span>
    </a>
  );
}
