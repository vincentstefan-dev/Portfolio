"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import ThemedBackground from "@/app/components/template/theme/ThemedBackground";
import DiscountEgg from "@/app/components/Discounts/DiscountEggSection";
import ServiceCardPack from "@/app/components/sections/about-me/ServiceCardPack";
import { serviceCards } from "@/app/components/sections/about-me/ServicesSection";
import { projects } from "@/app/components/sections/about-me/projects/projectsData";
import { bungee } from "@/app/components/sections/Portfolio/selected-projects/font";
import Fireworks from "@/app/personalprojects/holocards/components/Fireworks";
import NeonText from "@/app/personalprojects/holocards/components/NeonText";
import Swipe from "@/app/portfolio-test/Swipe";
import "@/app/portfolio-test/portfolio-test.css";
import "./aboutme-test.css";

const STEPS = [
  { title: "Define", color: "#2688FF", art: "   ...   \n  .   .  \n .  +  . \n  .   .  \n   ...   ", text: "I start by identifying the real problem behind the request: what is being solved, why it matters, and what constraints shape the solution.", items: ["Graph theory", "Context mapping", "Project insights"] },
  { title: "Deconstruct", color: "#FF2A8A", art: "    o    \n    |    \n  +-+-+  \n  |   |  \n  o   o  ", text: "I design the structure before building: the pipeline, dependencies, inputs, outputs, and contracts between each layer of the system.", items: ["Pipeline logic", "Input / output mapping", "Data contracts"] },
  { title: "Scaffold", color: "#FFD22E", art: "+-------+\n| > _   |\n|       |\n|       |\n+-------+", text: "I use AI referencing, data patterns, and existing code buckets to create the first workable version of the idea without reinventing the wheel.", items: ["AI scaffolding", "Pattern research", "Data buckets"] },
  { title: "Prototype", color: "#39D2E6", art: "    ^    \n   /o\\   \n  /_|_\\  \n    |    \n    .    ", text: "I turn the structure into a proof of concept, test the logic, refine the system, and prepare it for interface, brand, or product-level execution.", items: ["Proof of concept", "Applied code", "Iteration loop"] },
];

export default function AboutTest() {
  const bye = useRef<HTMLElement>(null);
  const [atEnd, setAtEnd] = useState(false);
  /* the pack picks a random logo, so it is drawn in the browser only */
  const inBrowser = useSyncExternalStore(() => () => {}, () => true, () => false);

  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setAtEnd(e.intersectionRatio > 0.8), { threshold: [0, 0.85] });
    seen.observe(bye.current!);
    return () => seen.disconnect();
  }, []);

  return (
    <main className="pt am">
      <ThemedBackground />
      <div className="pt-wrap">
        <header className="am-screen am-hero">
          <p className="am-eyebrow">This is me:</p>
          <h1 className={bungee.className}>
            M.Sc. in <b style={{ color: "#2688FF" }}>Business</b>, <b style={{ color: "#39D2E6" }}>Marketing</b> &amp; <b style={{ color: "#FF2A8A" }}>Game Theory.</b><br />
            I love to <b style={{ color: "#2688FF" }}>code</b> &amp; to <b style={{ color: "#FFD22E" }}>create.</b>
          </h1>
          <Image className="am-photo" src="/aboutme/about-stack.webp" alt="Vincent" width={1000} height={660} sizes="100vw" priority />
          <div className="am-cta">
            <Link className="pt-cta primary" href="/contact">Let&apos;s talk!</Link>
            <a className="pt-cta" href="#process">How I think ↓</a>
          </div>
        </header>

        <section className="am-screen">
          <h2><NeonText text="Hi, I'm Vincent" /></h2>
          <p className="am-lead">
            I help people and projects turn rough ideas into clear, ready-to-launch digital concepts. I combine marketing, strategy, game theory, statistics, web design and code to create websites <span className="animate-rainbow-text">[apps coming soon!]</span>, prototypes and brand experiences.
          </p>
          <Swipe className="am-facts" label="fact" fit>
            <article className="pt-chapter">
              <h3><NeonText text="About me" /></h3>
              <Image className="am-about" src="/aboutme/about-me3.png" alt="" width={240} height={180} sizes="240px" />
              <p>I am 28 years old, with a Guatemalan and German background. I grew up in the forests of Guatemala with a beautiful Siamese cat named Mishi.</p>
            </article>
            <article className="pt-chapter">
              <h3><NeonText text="Skills" /></h3>
              <p>Marketing strategy, business analysis, statistics, React, Python, R, Tailwind, and brand systems.</p>
            </article>
            <article className="pt-chapter">
              <h3><NeonText text="Working on" /></h3>
              <p>Koyote, Python-based apps, statistical data projects, client-facing design systems, brand concepts, and C++ console modding.</p>
            </article>
          </Swipe>
        </section>

        <section className="am-screen">
          <h2><NeonText text="What I do" /></h2>
          <div className="am-center"><Link className="pt-cta" href="/contact">Start a project</Link></div>
          <div className="am-pack">
            {inBrowser && <ServiceCardPack services={serviceCards} headingClass={bungee.className} />}
          </div>
        </section>

        <section className="am-screen" id="process">
          <h2><NeonText text="How I build" /></h2>
          <Swipe className="pt-story" label="step" fit>
            {STEPS.map((s, i) => (
              <article key={s.title} className="pt-chapter am-step" style={{ "--c": s.color } as React.CSSProperties}>
                <pre aria-hidden="true">{s.art}</pre>
                <h3>0{i + 1} · {s.title}</h3>
                <p>{s.text}</p>
                <p className="pt-tags">{s.items.map((x) => <span key={x}>{x}</span>)}</p>
              </article>
            ))}
          </Swipe>
          <div className="am-egg"><DiscountEgg /></div>
        </section>

        <section className="am-screen">
          <h2><NeonText text="Projects" /></h2>
          <Swipe className="pt-deck" label="project">
            {projects.map((p) => (
              <article key={p.title} className="pt-card">
                <span className="pt-art">
                  <Image src={p.img} alt="" fill sizes="(max-width: 500px) 76vw, 340px" loading="lazy" />
                </span>
                <NeonText text={p.title} />
                <Link className="pt-cta primary" href={p.href}>View project</Link>
                <details className="am-more">
                  <summary>Details</summary>
                  <p><b>Role</b> {p.role}</p>
                  <p><b>Scope</b> {p.scope}</p>
                  <p><b>Stack</b> {p.stack}</p>
                </details>
              </article>
            ))}
          </Swipe>
        </section>

        <footer className="am-screen pt-bye" ref={bye}>
          <Fireworks on={atEnd} className="am-fireworks" />
          <h2><NeonText text="Say hi" /></h2>
          <p className="am-lead">Have an idea, a problem to solve, or a project in progress? Let&apos;s talk.</p>
          <ul className="am-links">
            <li><a href="mailto:Vincentstefan@Icloud.com"><b>Email</b>Vincentstefan@Icloud.com</a></li>
            <li><a href="https://wa.me/4915778786924?text=Hi%20Vincent%2C%20I%20wanted%20to%20reach%20out." target="_blank" rel="noopener noreferrer"><b>Text me</b>WhatsApp 📬</a></li>
            <li><Link href="/portfolio"><b>Portfolio</b>The studio.</Link></li>
            <li><Link href="/contact"><b>Start a project</b>Open for freelance &amp; collaborations</Link></li>
          </ul>
          <p className="am-from">Built from Berlin · Working globally</p>
        </footer>
      </div>
    </main>
  );
}
