"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bungee } from "next/font/google";
import { PACKS } from "./demo-data";
import ArchitectureFlow from "./ArchitectureFlow";
import "./second-screen.css";

const face = Bungee({ subsets: ["latin"], weight: "400" });
const companionColors = {
  wario: "var(--duo-mint)",
  sia: "var(--duo-lavender)",
  "star-wars": "var(--duo-bubblegum)",
};

const screenshots = {
  wario: ["Portrait wall", "Lobby", "Boss list", "Catbat profile", "Item list", "Apple profile"],
  sia: ["Play", "Quest journal", "Map", "Map explore view", "Guide", "Settings"],
  "star-wars": ["Status", "Force abilities", "Force Heal", "Jedi style", "Move guide", "Missions"],
};

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange) {
  const preference = window.matchMedia(reducedMotionQuery);
  preference.addEventListener("change", onChange);
  return () => preference.removeEventListener("change", onChange);
}

function readMotionPreference() {
  return window.matchMedia(reducedMotionQuery).matches;
}

function readServerMotionPreference() {
  return true;
}

function captureStyle(path, index) {
  return {
    backgroundImage: `url("/second-screen/${path}.png")`,
    backgroundPosition: `${(8 + 428 * (index % 3)) / 872 * 100}% ${(26 + 392 * Math.floor(index / 3)) / 426 * 100}%`,
  };
}

function PortfolioBackdrop() {
  return (
    <div className="duo-color-background" aria-hidden="true">
      <div className="duo-tile-field">
        {Array.from({ length: 9 }, (_, row) => (
          <div className="duo-tile-row" key={row}>
            {Array.from({ length: 24 }, (_, tile) => <i key={tile} />)}
          </div>
        ))}
      </div>
      <div className="duo-wave-field"><i /><i /><i /></div>
    </div>
  );
}

function CompanionRail({ selected, slide, onSelect, onOpen, compact = false }) {
  const activeIndex = PACKS.findIndex((entry) => entry.id === selected);

  return (
    <div className={`duo-crossroads${compact ? " duo-crossroads-compact" : ""}`} role="group" aria-label="Choose a companion">
      {PACKS.map((entry, index) => {
        const offset = (index - activeIndex + PACKS.length) % PACKS.length;
        const slot = ["center", "right", "left"][offset];
        const active = offset === 0;
        const title = entry.id === "star-wars" ? "Star Wars" : entry.game;

        return (
          <button
            type="button"
            className="duo-cross-card"
            key={entry.id}
            data-slot={slot}
            style={{ "--cross-color": companionColors[entry.id] }}
            aria-label={active ? `View ${entry.game} screenshots` : `Select ${entry.game}`}
            onClick={() => active ? onOpen() : onSelect(entry.id)}
          >
            <span className="case-capture duo-cross-capture" style={captureStyle(entry.path, active ? slide : 0)} aria-hidden="true" />
            <span className="duo-cross-label">
              <strong>{title}</strong>
              {active && !compact && <small>View screenshots</small>}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function SecondScreenShowcase() {
  const [selected, setSelected] = useState(PACKS[0].id);
  const [positions, setPositions] = useState({});
  const [galleryView, setGalleryView] = useState(null);
  const reducedMotion = useSyncExternalStore(subscribeToMotionPreference, readMotionPreference, readServerMotionPreference);
  const playing = !reducedMotion;
  const pack = PACKS.find((entry) => entry.id === selected);
  const views = screenshots[selected];
  const slide = positions[selected] ?? 0;
  const screenshot = captureStyle(pack.path, slide);
  const screenshotLabel = `${pack.title} · ${views[slide]}`;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setPositions((current) => ({
        ...current,
        [selected]: ((current[selected] ?? 0) + 1) % views.length,
      }));
    }, 2600);
    return () => window.clearTimeout(timer);
  }, [playing, selected, slide, views.length]);

  function selectPack(id) {
    setSelected(id);
    setGalleryView(null);
  }

  const galleryOpen = galleryView !== null;

  useEffect(() => {
    if (galleryOpen) document.getElementById("duo-gallery-back")?.focus({ preventScroll: true });
  }, [galleryOpen]);

  function closeGallery() {
    setGalleryView(null);
    document.getElementById("screenshot-gallery-title").focus({ preventScroll: true });
  }

  function openGallery() {
    setGalleryView(slide);
    document.getElementById("screenshot-gallery-title").focus({ preventScroll: true });
    document.getElementById("screenshot-gallery").scrollIntoView();
  }
  return (
    <main className="duo duo-portfolio">
      <PortfolioBackdrop />
      <div className="duo-portfolio-shell">
        <header className="duo-portfolio-header">
          <Link className="duo-brand" href="/coolstuff#lab-projects">
            <Image src="/logos/default.webp" alt="Koyote Lab" width={112} height={56} />
          </Link>
          <nav aria-label="On this page">
            <a href="#screenshot-gallery">Gallery</a>
            <a href="#project-story">Project history</a>
            <a href="#system-architecture">Architecture</a>
          </nav>
        </header>

        <section className="duo-feature" id="companion-gallery" aria-labelledby="second-screen-title">
          <div>
            <p className="duo-kicker">Portfolio case study · GBA Duo</p>
            <h1 id="second-screen-title" style={face.style}><span className="duo-title-lead">The</span> Second <span>Screen<span className="duo-title-dot">.</span></span></h1>
            <p className="duo-intro">An early Koyote Lab project exploring what a second screen can add to Game Boy Advance games. The companions bring maps, collectibles and quick-reference tools to the lower screen of an AYN Thor.</p>
            <h2>Choose a companion</h2>
            <CompanionRail selected={selected} slide={slide} onSelect={selectPack} onOpen={openGallery} compact />
          </div>

          <figure className="duo-preview">
            <div className="duo-thor">
              <div className="duo-game-title">
                <Image
                  src={`/second-screen/${pack.id}-title.png`}
                  alt={`${pack.game} Game Boy Advance title screen`}
                  width={240}
                  height={160}
                  unoptimized
                />
              </div>
              <div className="mock-companion">
                <div className="mock-shot" id="duo-thor-shot" role="img" aria-label={screenshotLabel} style={screenshot} />
              </div>
            </div>
          </figure>
        </section>

        <section className="duo-case-section" id="project-story" aria-labelledby="project-story-title">
          <header>
            <p className="duo-kicker">The project</p>
            <h2 id="project-story-title" style={face.style}>From play to companion.</h2>
            <p>Lady Sia gave me a clear starting point: what should stay visible while the game keeps running?</p>
          </header>
          <div className="duo-case-columns">
            <div className="duo-story-steps">
              <article><h3>Find the player’s question</h3><p>A completion run made three things worth tracking: missing gems, missing prisoners and progress toward 100.</p></article>
              <article><h3>Give each view a job</h3><p>On the Thor, I put scores and counters on Play, objectives in Quest, and pickups on the map.</p></article>
              <article><h3>Explore different needs</h3><p>Treasure Terminal tracks rooms and collectibles. Mission Companion covers combat and mission progress.</p></article>
            </div>
            <figure className="duo-story-visual">
              <div className="case-capture" role="img" aria-label="Lady Sia map with player location and pickup markers" style={captureStyle("lady-sia-companion", 2)} />
              <figcaption>Royal Chronicle’s map puts pickup locations in view during a completion run.</figcaption>
            </figure>
          </div>
        </section>

        <section className="duo-case-section duo-screenshot-gallery" id="screenshot-gallery" aria-labelledby="screenshot-gallery-title">
          <header>
            <h2 id="screenshot-gallery-title" tabIndex={-1} style={face.style}>Companion gallery.</h2>
            <p>Choose a side card to switch games, or open the center card to browse screenshots.</p>
          </header>
          <div className="duo-gallery-stage">
            {galleryView === null ? (
              <CompanionRail selected={selected} slide={slide} onSelect={selectPack} onOpen={() => setGalleryView(slide)} />
            ) : (
              <div id="duo-gallery-details" className="duo-gallery-viewer" style={{ "--cross-color": companionColors[selected] }}>
                <figure className="duo-gallery-focus">
                  <div className="duo-gallery-image-box">
                    <div className="case-capture" role="img" aria-label={`${pack.title} · ${views[galleryView]}`} style={captureStyle(pack.path, galleryView)} />
                  </div>
                  <figcaption aria-live="polite">{pack.title} · {views[galleryView]}</figcaption>
                </figure>
                <div className="duo-gallery-tools">
                  <button id="duo-gallery-back" type="button" onClick={closeGallery}>Back to companions</button>
                  <div className="duo-gallery-thumbnails" role="group" aria-label="Choose a screenshot">
                    {views.map((view, index) => (
                      <button type="button" key={view} aria-label={view} aria-pressed={galleryView === index} onClick={() => setGalleryView(index)}>
                        <span className="case-capture" aria-hidden="true" style={captureStyle(pack.path, index)} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="duo-case-section duo-architecture" id="system-architecture" aria-labelledby="system-architecture-title">
          <header>
            <p className="duo-kicker">Wario Land 4 · Treasure Terminal</p>
            <h2 id="system-architecture-title" style={face.style}>System architecture.</h2>
          </header>

          <ArchitectureFlow />

          <p className="duo-architecture-reference">Treasure Terminal V16 / 0.7.3 · <a href="/second-screen/wario-v16-system-architecture.png" target="_blank" rel="noreferrer">Open the original full-size diagram</a></p>
        </section>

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
      </div>
    </main>
  );
}
