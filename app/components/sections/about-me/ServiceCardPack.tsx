"use client";

import Image from "next/image";
import { SplitHeading } from "@/app/components/motion/PointerEffect";
import { useMemo, useState, type CSSProperties } from "react";
import { CardPack, themeOf } from "@react-cards-opening/ui";
import "@react-cards-opening/ui/styles.css";
import { pickWeightedLogo } from "@/app/components/template/theme/logoUtils";
import { AsciiArt, useAsciiPlayback } from "@/app/components/motion/AsciiArt";
import styles from "./serviceCardPack.module.css";

type Service = {
  id: string;
  n: string;
  title: string;
  text: string;
  color: string;
};

const theme = themeOf("ice", "dark");

const serviceArt: Readonly<Record<string, readonly string[]>> = {
  build: [
    "+-------+\n|> _    |\n|       |\n+-------+",
    "+-------+\n|> {}_  |\n|       |\n+-------+",
    "+-------+\n|> {}   |\n|  [OK] |\n+-------+",
  ],
  design: [
    "+---.    \n|   |    \n'---+    \n     +   ",
    " +---.   \n | + |   \n '---+   \n      +  ",
    "  +---.  \n  | * |  \n  '---+  \n       + ",
  ],
  strategy: [
    "    o    \n   / \\   \n  o   o  \n         ",
    "    @    \n   / \\   \n  o   o  \n /       ",
    "    o    \n   / \\   \n  @   @  \n /     \\ ",
  ],
  brandLogic: [
    "  /\\ /\\  \n /  V  \\ \n \\  .  / \n  \\___/  ",
    "  /\\ /\\  \n /  V  \\ \n \\  *  / \n  \\___/  ",
    "  /\\ /\\  \n /  V  \\ \n \\  o  / \n  \\___/  ",
  ],
  experiment: [
    "   | |   \n  /   \\  \n /  .  \\ \n +-----+ ",
    "   |o|   \n  / . \\  \n / o   \\ \n +-----+ ",
    "    *    \n   | |   \n  / . \\  \n +-----+ ",
  ],
  data: [
    "|       \n|       \n| #     \n+-------",
    "|       \n|   #   \n| # #   \n+-------",
    "|     # \n|   # # \n| # # # \n+-------",
  ],
};

export default function ServiceCardPack({
  services,
  headingClass,
}: {
  services: readonly Service[];
  headingClass: string;
}) {
  const [logo] = useState(pickWeightedLogo);
  const [opened, setOpened] = useState<string[]>([]);
  const sectionRef = useAsciiPlayback<HTMLDivElement>(opened.length);
  const [selectedId, setSelectedId] = useState<string>();
  const cards = useMemo(
    () => services.map((service) => ({ ...service, name: service.title, rarity: "common" })),
    [services],
  );
  const revealed = services.filter(({ id }) => opened.includes(id));
  const selected = revealed.find(({ id }) => id === selectedId);

  return (
    <>
      <div ref={sectionRef} className={styles.playback}>
        <CardPack
          className={styles.pack}
          style={{ "--koyote-pack-logo": `url("${logo.src}")` } as CSSProperties}
          classNames={{
            backdrop: "[background:transparent]! [box-shadow:none]! [backdrop-filter:none]!",
            foot: "hidden!",
          }}
          cards={cards}
          opened={opened}
          onOpen={(id) => {
            setOpened((current) => current.includes(id) ? current : [...current, id]);
            setSelectedId(id);
          }}
          theme={theme}
          effects={false}
          labels={{ tear: "Tear open the Koyote service pack", flip: "Reveal a service" }}
          readingOf={(card) => [card.title]}
          renderBack={() => <Image width={1536} height={1024} sizes="180px" className={styles.backLogo} src={logo.src} alt="" draggable={false} />}
          renderFace={(card) => opened.includes(card.id) ? (
            <span className={styles.face} style={{ "--service-color": card.color } as CSSProperties}>
              <span className={styles.number}>[{card.n}]</span>
              {serviceArt[card.id] && (
                <AsciiArt frames={serviceArt[card.id]} className={styles.artViewport} />
              )}
              <strong className={`${styles.title} ${headingClass}`}>{card.title}</strong>
            </span>
          ) : null}
        />
      </div>
      <span className="sr-only" role="status">{opened.length === cards.length ? "All services revealed" : ""}</span>
      {selected && (
        <div className={`${styles.details} rounded-xl border border-blue-300/25 bg-slate-950/55 p-3 text-slate-100`}>
          <div role="group" aria-label="Read a revealed service" className="mb-2 flex flex-wrap gap-2">
            {revealed.map((service) => (
              <button
                key={service.id}
                type="button"
                aria-pressed={selected.id === service.id}
                className="rounded-md border border-white/20 px-2.5 py-1.5 font-mono text-xs aria-pressed:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ color: service.color }}
                onClick={() => setSelectedId(service.id)}
              >
                {service.title}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <SplitHeading as="h3" className={`${headingClass} text-base`} style={{ color: selected.color }}>{selected.title}</SplitHeading>
            <p className="mt-1 font-mono text-sm leading-snug sm:text-base">{selected.text}</p>
          </div>
        </div>
      )}
    </>
  );
}
