import type { Metadata } from "next";
import { Bungee } from "next/font/google";
import ArchitectureFlow from "./ArchitectureFlow";
import "./second-screen.css";
import SecondScreenShowcase from "./SecondScreenShowcase";

export const metadata: Metadata = {
  title: "The Second Screen — Koyote Lab",
  description: "A Koyote Lab portfolio case study on second-screen companions for GBA Duo and the design of their web showcase.",
};

const face = Bungee({ subsets: ["latin"], weight: "400" });

function PortfolioBackdrop() {
  return (
    <div className="duo-color-background" aria-hidden="true">
      <div className="duo-tile-field">
        {Array.from({ length: 9 }, (_, row) => <div className="duo-tile-row" key={row} />)}
      </div>
      <div className="duo-wave-field"><i /><i /><i /></div>
    </div>
  );
}

export default function SecondScreenPage() {
  return (
    <SecondScreenShowcase
      headingClass={face.className}
      backdrop={<PortfolioBackdrop />}
      story={
        <section className="duo-case-section" id="project-story" aria-labelledby="project-story-title">
          <header>
            <p className="duo-kicker">The project</p>
            <h2 id="project-story-title" style={face.style}>From play to companion.</h2>
            <p>What should stay visible while the game keeps running?</p>
          </header>
          <div className="duo-case-columns">
            <div className="duo-story-steps">
              <article><h3>Track the run</h3><p>Track gems, prisoners and progress toward 100.</p></article>
              <article><h3>Give each screen a job</h3><p>Play shows scores, Quest lists objectives, and Map locates pickups.</p></article>
              <article><h3>Build for each game</h3><p>Wario tracks rooms and loot. Star Wars tracks combat and missions.</p></article>
            </div>
            <figure className="duo-story-visual">
              <div className="case-capture" role="img" aria-label="Lady Sia map with player location and pickup markers" style={{ backgroundImage: "url(/second-screen/captures/lady-sia-companion-3.webp)" }} />
              <figcaption>Royal Chronicle map</figcaption>
            </figure>
          </div>
        </section>
      }
      architecture={
        <section className="duo-case-section duo-architecture" id="system-architecture" aria-labelledby="system-architecture-title">
          <header>
            <p className="duo-kicker">Wario Land 4 · Treasure Terminal</p>
            <h2 id="system-architecture-title" style={face.style}>System architecture.</h2>
          </header>

          <ArchitectureFlow />

          <p className="duo-architecture-reference">Treasure Terminal V16 / 0.7.3 · <a href="/second-screen/wario-v16-system-architecture.png" target="_blank" rel="noreferrer">Full-size diagram</a></p>
        </section>
      }
      footer={
        <footer className="duo-portfolio-footer">
          <h2>Project links</h2>
          <ul>
            <li><a href="https://gbaduo.com/packs">GBA Duo pack catalog</a></li>
            <li><a href="https://github.com/khumam/gba-duo-companions#install-a-pack">Installation guide</a></li>
            <li><a href="https://github.com/khumam/gba-duo-companions/pull/8">Treasure Terminal contribution</a></li>
            <li><a href="https://github.com/khumam/gba-duo-companions/pull/9">Royal Chronicle contribution</a></li>
            <li><a href="https://github.com/khumam/gba-duo-companions/pull/10">Mission Companion contribution</a></li>
          </ul>

        </footer>
      }
    />
  );
}