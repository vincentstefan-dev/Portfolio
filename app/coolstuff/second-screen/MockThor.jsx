"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { PACKS } from "./demo-data";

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

function captureUrl(path, index) {
  return `/second-screen/captures/${path}-${index + 1}.webp`;
}

function captureStyle(path, index, thumbnail = false) {
  const url = captureUrl(path, index);
  return { backgroundImage: `url("${thumbnail ? url.replace("/captures/", "/thumbs/") : url}")` };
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

export default function SecondScreenShowcase({ headingClass, backdrop, story, architecture, footer }) {
  const [selected, setSelected] = useState(PACKS[0].id);
  const [positions, setPositions] = useState({});
  const [galleryView, setGalleryView] = useState(null);
  const reducedMotion = useSyncExternalStore(subscribeToMotionPreference, readMotionPreference, readServerMotionPreference);
  const heroRef = useRef(null);
  const galleryRef = useRef(null);
  const [slidesVisible, setSlidesVisible] = useState(false);
  const playing = !reducedMotion && slidesVisible;
  const pack = PACKS.find((entry) => entry.id === selected);
  const views = screenshots[selected];
  const slide = positions[selected] ?? 0;
  const screenshot = captureStyle(pack.path, slide);
  const screenshotLabel = `${pack.title} · ${views[slide]}`;

  useEffect(() => {
    if (!playing) return;
    const next = (slide + 1) % views.length;
    const image = new window.Image();
    image.fetchPriority = "low";
    image.src = captureUrl(pack.path, next);

    const decoded = image.decode().catch(() => {});
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      await decoded;
      if (!cancelled) setPositions((current) => ({ ...current, [selected]: next }));
    }, 2600);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [playing, selected, slide, views.length, pack.path]);

  function selectPack(id) {
    setSelected(id);
    setGalleryView(null);
  }

  const galleryOpen = galleryView !== null;

  useEffect(() => {
    if (reducedMotion) return;

    const visible = new Set();
    const update = () => setSlidesVisible(!document.hidden && visible.size > 0);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      update();
    });

    observer.observe(heroRef.current);
    if (!galleryOpen) observer.observe(galleryRef.current);
    document.addEventListener("visibilitychange", update);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [galleryOpen, reducedMotion]);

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
      {backdrop}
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

        <section ref={heroRef} className="duo-feature" id="companion-gallery" aria-labelledby="second-screen-title">
          <div>
            <p className="duo-kicker">Portfolio case study · GBA Duo</p>
            <h1 id="second-screen-title" className={headingClass}><span className="duo-title-lead">The</span> Second <span>Screen<span className="duo-title-dot">.</span></span></h1>
            <p className="duo-intro">Three Game Boy Advance companions put maps, collectibles and guides on the lower screen of an AYN Thor.</p>
            <h2>Choose a companion</h2>
            <CompanionRail selected={selected} slide={slide} onSelect={selectPack} onOpen={openGallery} compact />
          </div>

          <figure className="duo-preview">
            <div className="duo-thor">
              <Image
                className="duo-thor-frame"
                src="/second-screen/thor.webp"
                alt=""
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 480px) 94vw, (max-width: 768px) 448px, (max-width: 1400px) 48vw, 640px"
              />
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

        {story}

        <section className="duo-case-section duo-screenshot-gallery" id="screenshot-gallery" aria-labelledby="screenshot-gallery-title">
          <header>
            <h2 id="screenshot-gallery-title" tabIndex={-1} className={headingClass}>Companion gallery.</h2>
            <p>Side cards switch games. The center card opens screenshots.</p>
          </header>
          <div ref={galleryRef} className="duo-gallery-stage">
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
                  <button id="duo-gallery-back" type="button" onClick={closeGallery}>All companions</button>
                  <div className="duo-gallery-thumbnails" role="group" aria-label="Choose a screenshot">
                    {views.map((view, index) => (
                      <button type="button" key={view} aria-label={view} aria-pressed={galleryView === index} onClick={() => setGalleryView(index)}>
                        <span className="case-capture" aria-hidden="true" style={captureStyle(pack.path, index, true)} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {architecture}

        {footer}
      </div>
    </main>
  );
}
