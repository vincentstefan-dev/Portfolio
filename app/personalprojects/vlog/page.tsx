"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Press_Start_2P, Space_Mono } from "next/font/google";

import styles from "./vlog.module.css";

const pixel = Press_Start_2P({ subsets: ["latin"], weight: "400" });
const mono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"] });

const stages = [
  { glyph: "▲", name: "Lava", code: "STAGE 1-1", img: "/vlog/lava.png", alt: "Pixel lava canyon at dusk with a steel walkway and a small coyote", title: "What does success look like on Upwork?", blurb: "Opening episode: the question behind the dissertation." },
  { glyph: "≋", name: "Dunes", code: "STAGE 1-2", img: "/vlog/sand.png", alt: "Pixel sand dunes seen through blue steel girders, with a coyote", title: "Managed by an algorithm", blurb: "Working title: how digital labor management shapes a working day." },
  { glyph: "◆", name: "Cave", code: "STAGE 1-3", img: "/vlog/cave.png", alt: "Pixel teal cave with ice-blue water, crystals and a coyote", title: "Building the theory map", blurb: "Working title: a making-of for the interactive map." },
  { glyph: "▦", name: "Deck", code: "STAGE 1-4", img: "/vlog/deck.png", alt: "Pixel steel deck with glowing windows, consoles and a coyote", title: "From platforms to social ecosystems", blurb: "Working title: where the research could expand next." },
];

const nodes = [
  { name: "Algorithmic work", color: "#6e2a50", text: "Work assigned, ranked and judged through platform systems. Add your own definition and sources here." },
  { name: "Labor management", color: "#40607e", text: "How Upwork steers freelancers without a human manager. Add your findings here." },
  { name: "Qualities of success", color: "#1f5458", text: "What the platform and its freelancers treat as doing well. Add your coded themes here." },
  { name: "Social ecosystems", color: "#39496b", text: "The planned expansion: the same questions asked of social media. Add your hypotheses here." },
];

export default function VlogPage() {
  const [stage, setStage] = useState(0);
  const [node, setNode] = useState(0);
  const [playing, setPlaying] = useState(false);
  const current = stages[stage];

  const load = (index: number, play: boolean) => {
    setStage(index);
    setPlaying(play);
  };

  return (
    <main className={`${styles.page} ${mono.className}`}>
      <header className={styles.topbar}>
        <strong>Koyote Systems | vlog v-0.1</strong>
        <nav aria-label="Vlog sections" className={styles.nav}>
          <a href="#stage">Stage</a>
          <a href="#map">World map</a>
          <a href="#levels">Levels</a>
          <Link href="/personalprojects/vlog-forest">Forest version</Link>
          <Link href="/personalprojects">Back</Link>
          <Link href="/">Home</Link>
        </nav>
      </header>

      <section id="stage" className={styles.stage}>
        <Image src={current.img} alt={current.alt} fill unoptimized priority className={styles.backdrop} />
        <div className={styles.stageTop}>
          <div className={styles.titleCard}>
            <h1 className={`${styles.title} ${pixel.className}`}>
              KOYOTE
              <br />
              .VLOG
            </h1>
            <p>Field notes on algorithmic work, design and code. Pick a stage.</p>
          </div>
          <div className={styles.picker}>
            {stages.map((s, i) => (
              <button key={s.code} type="button" className={styles.pick} aria-pressed={i === stage} onClick={() => load(i, false)}>
                <span className={`${styles.glyph} ${pixel.className}`}>{s.glyph}</span>
                <span>{s.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className={styles.window}>
          <div className={styles.windowBar}>
            <span>now_playing.exe</span>
            <span>{current.code}</span>
          </div>
          <div className={styles.windowBody}>
            <button type="button" className={`${styles.play} ${pixel.className}`} aria-label={playing ? "Pause episode" : "Play episode"} onClick={() => setPlaying(!playing)}>
              {playing ? "II" : "▶"}
            </button>
            <div className={styles.episode}>
              <h2>{current.title}</h2>
              <p>{current.blurb}</p>
              <div className={styles.track}>
                <div style={{ width: playing ? "42%" : "0%" }} />
              </div>
              <small>{playing ? "Playing (demo): add your video here" : "Ready: add your video here"}</small>
            </div>
          </div>
        </div>
      </section>

      <section id="map" className={styles.map}>
        <h2 className={`${styles.heading} ${pixel.className}`}>WORLD MAP</h2>
        <p>A playable theory map: each node is a region of the research. Select one to open it.</p>
        <div className={styles.nodes}>
          {nodes.map((n, i) => (
            <div key={n.name} className={styles.node}>
              <button type="button" aria-pressed={i === node} style={{ background: n.color }} onClick={() => setNode(i)}>
                <span className={pixel.className}>W{i + 1}</span>
                {n.name}
              </button>
              <div aria-hidden="true" />
            </div>
          ))}
        </div>
        <div className={styles.detail} aria-live="polite">
          <strong>&gt; {nodes[node].name}</strong>
          <p>{nodes[node].text}</p>
        </div>
      </section>

      <section id="levels" className={styles.levels}>
        <h2 className={`${styles.heading} ${pixel.className}`}>LEVELS</h2>
        <div className={styles.cards}>
          {stages.map((s, i) => (
            <article key={s.code} className={styles.card} style={{ marginTop: i * 24 }}>
              <Image src={s.img} alt={s.alt} width={1440} height={800} unoptimized />
              <div>
                <p className={pixel.className}>{s.code}</p>
                <h3>{s.title}</h3>
                <a
                  href="#stage"
                  onClick={() => load(i, true)}
                >
                  Load level
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <span>Designed by Vincent Lambour</span>
        <span className={styles.press}>PRESS START</span>
      </footer>
    </main>
  );
}
