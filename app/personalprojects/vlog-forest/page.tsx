"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Press_Start_2P, Space_Mono } from "next/font/google";

import styles from "./vlog.module.css";

const pixel = Press_Start_2P({ subsets: ["latin"], weight: "400" });
const mono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"] });

const episodes = [
  { no: "001", icon: "red", topic: "Research", title: "What does success look like on Upwork?", blurb: "Opening episode: the question behind the dissertation." },
  { no: "002", icon: "blue", topic: "Platforms", title: "Managed by an algorithm", blurb: "Working title: how digital labor management shapes a working day." },
  { no: "003", icon: "gold", topic: "Making of", title: "Building the theory map", blurb: "Working title: a making-of for the interactive map." },
  { no: "004", icon: "violet", topic: "Next", title: "From platforms to social ecosystems", blurb: "Working title: where the research could expand next." },
];

const nodes = [
  { name: "Algorithmic work", text: "Work assigned, ranked and judged through platform systems. Add your own definition and sources here." },
  { name: "Labor management", text: "How Upwork steers freelancers without a human manager. Add your findings here." },
  { name: "Qualities of success", text: "What the platform and its freelancers treat as doing well. Add your coded themes here." },
  { name: "Social ecosystems", text: "The planned expansion: the same questions asked of social media. Add your hypotheses here." },
];

export default function ForestVlogPage() {
  const [episode, setEpisode] = useState(0);
  const [node, setNode] = useState(0);
  const [playing, setPlaying] = useState(false);
  const current = episodes[episode];

  return (
    <main className={`${styles.world} ${mono.className}`}>
      <header className={styles.canopy}>
        <nav aria-label="Vlog" className={styles.nav}>
          <a href="#latest">Latest</a>
          <a href="#episodes">Episodes</a>
          <a href="#map">Theory map</a>
          <a href="#about">About</a>
          <Link href="/personalprojects/vlog">Version 1</Link>
          <Link href="/personalprojects">Back</Link>
        </nav>
      </header>

      <div aria-hidden="true" className={`${styles.edge} ${styles.edgeLeft}`} />
      <div aria-hidden="true" className={`${styles.edge} ${styles.edgeRight}`} />

      <section className={`${styles.column} ${styles.hero}`}>
        <Image src="/vlog-forest/stump.png" alt="" width={144} height={132} unoptimized className={styles.sprite} />
        <div className={styles.dialog}>
          <h1 className={pixel.className}>KOYOTE.VLOG</h1>
          <p>Field notes on algorithmic work, design and code, by Vincent Lambour.</p>
          <a href="#latest" className={styles.button}>Watch the latest</a>
        </div>
        <Image src="/vlog-forest/coyote.png" alt="" width={96} height={64} unoptimized className={`${styles.sprite} ${styles.hop}`} />
      </section>

      <section id="latest" className={styles.column}>
        <h2 className={`${styles.sign} ${pixel.className}`}>Now playing</h2>
        <div className={styles.dialog}>
          <div className={styles.player}>
            <button type="button" className={`${styles.play} ${pixel.className}`} aria-label={playing ? "Pause episode" : "Play episode"} onClick={() => setPlaying(!playing)}>
              {playing ? "II" : "▶"}
            </button>
          </div>
          <div className={styles.track}>
            <div style={{ width: playing ? "42%" : "0%" }} />
          </div>
          <h3>EP {current.no}: {current.title}</h3>
          <p>{current.blurb}</p>
          <small>{playing ? "Playing (demo): add your video here" : "Ready: add your video here"}</small>
        </div>
      </section>

      <div aria-hidden="true" className={styles.cliff} />

      <section id="episodes" className={styles.column}>
        <h2 className={`${styles.sign} ${pixel.className}`}>Episodes</h2>
        <ul className={styles.list}>
          {episodes.map((item, i) => (
            <li key={item.no} className={styles.dialog}>
              <Image src={`/vlog-forest/shroom-${item.icon}.png`} alt="" width={72} height={72} unoptimized />
              <div>
                <small>EP {item.no} · {item.topic}</small>
                <h3>{item.title}</h3>
                <p>{item.blurb}</p>
              </div>
              <a
                href="#latest"
                className={styles.button}
                onClick={() => {
                  setEpisode(i);
                  setPlaying(true);
                }}
              >
                Watch
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="map" className={styles.pond}>
        <div className={styles.column}>
          <h2 className={`${styles.sign} ${pixel.className}`}>Theory map</h2>
          <div className={styles.trail}>
            {nodes.map((n, i) => (
              <button key={n.name} type="button" aria-pressed={i === node} onClick={() => setNode(i)}>
                <span className={pixel.className}>{i + 1}</span>
                {n.name}
              </button>
            ))}
          </div>
          <div className={styles.dialog} aria-live="polite">
            <h3>{nodes[node].name}</h3>
            <p>{nodes[node].text}</p>
          </div>
        </div>
      </section>

      <section id="about" className={styles.column}>
        <h2 className={`${styles.sign} ${pixel.className}`}>About</h2>
        <div className={`${styles.dialog} ${styles.about}`}>
          <p>
            I am researching digital labor management on Upwork for my dissertation, with a focus on algorithmic work and qualities of success. This vlog is where I plan to publish interactive work, such as the theory map.
          </p>
          <a href="https://koyote.studio" className={styles.button}>koyote.studio</a>
        </div>
      </section>

      <footer className={styles.footer}>Designed by Vincent Lambour</footer>
    </main>
  );
}
