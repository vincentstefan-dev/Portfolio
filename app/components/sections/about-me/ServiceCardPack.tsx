"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { CardPack, themeOf } from "@react-cards-opening/ui";
import "@react-cards-opening/ui/styles.css";
import { pickWeightedLogo } from "@/app/components/template/theme/logoUtils";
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
  const [deal, setDeal] = useState(0);
  const [opened, setOpened] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string>();
  const cards = useMemo(
    () => services.map((service) => ({ ...service, name: service.title, rarity: "common" })),
    [services],
  );
  const revealed = services.filter(({ id }) => opened.includes(id));
  const selected = revealed.find(({ id }) => id === selectedId);

  return (
    <>
      <CardPack
        key={deal}
        className={styles.pack}
        style={{ "--koyote-pack-logo": `url("${logo.src}")` } as CSSProperties}
        classNames={{
          backdrop: "[background:transparent]! [box-shadow:none]! [backdrop-filter:none]!",
          sideButton: "hidden!",
        }}
        actions={
          <button
            type="button"
            className="rounded-md border border-blue-300/35 px-3 py-1.5 font-mono text-sm text-blue-100"
            onClick={() => {
              setOpened([]);
              setSelectedId(undefined);
              setDeal((current) => current + 1);
            }}
          >
            Reopen pack
          </button>
        }
        cards={cards}
        opened={opened}
        onOpen={(id) => {
          setOpened((current) => current.includes(id) ? current : [...current, id]);
          setSelectedId(id);
        }}
        theme={theme}
        effects={false}
        labels={{ tear: "Tear open the Koyote service pack", flip: "Reveal a service", done: "Finish opening", hint: () => "" }}
        readingOf={(card) => [card.title]}
        renderBack={() => <img className={styles.backLogo} src={logo.src} alt="" draggable={false} />}
        renderFace={(card) => opened.includes(card.id) ? (
          <span className={styles.face} style={{ "--service-color": card.color } as CSSProperties}>
            <span className={styles.number}>[{card.n}]</span>
            {serviceArt[card.id] && (
              <span className={styles.artViewport} aria-hidden="true">
                <span className={styles.artStrip}>{serviceArt[card.id].join("\n")}</span>
              </span>
            )}
            <strong className={`${styles.title} ${headingClass}`}>{card.title}</strong>
          </span>
        ) : null}
      />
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
            <h3 className={`${headingClass} text-base`} style={{ color: selected.color }}>{selected.title}</h3>
            <p className="mt-1 font-mono text-sm leading-snug sm:text-base">{selected.text}</p>
          </div>
        </div>
      )}
    </>
  );
}
