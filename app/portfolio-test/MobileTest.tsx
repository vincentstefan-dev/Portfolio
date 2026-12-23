"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import ThemedBackground from "@/app/components/template/theme/ThemedBackground";
import { projects } from "@/app/components/sections/Portfolio/selected-projects/data";
import NeonText from "@/app/personalprojects/holocards/components/NeonText";
import Swipe from "./Swipe";
import "./portfolio-test.css";

const PROJECTS = projects;

const TEAM = [
  ["Vini Creator of Koyote", "babyvini"],
  ["Antonia Amazing Girlfriend", "antonia"],
  ["Daniela Designer", "danielabit"],
  ["Dominique Designer", "dominique"],
  ["Alex Project Friend", "alex"],
  ["Koyote Support", "mishi"],
];

function Chapter({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="pt-chapter">
      <h3><NeonText text={title} /></h3>
      {children}
    </article>
  );
}

const Star = ({ src, className }: { src: string; className: string }) => (
  <Image className={`pt-star ${className}`} src={`/website-icons/${src}.webp`} alt="" width={120} height={100} sizes="80px" />
);

export default function MobileTest() {
  return (
    <main className="pt">
      <ThemedBackground />
      <div className="pt-wrap">
        <header className="pt-hero">
          <Star src="bluestarthingy" className="a" />
          <Star src="star thing" className="b" />
          <h1>
            {["Portfolio:", "Projects", "Brands", "Codes"].map((w) => <NeonText key={w} text={w} />)}
          </h1>
          <p>Hi 🥳! Highlights, client work, and what we can create together.</p>
        </header>

        <section aria-label="Selected projects">
          <Swipe className="pt-deck" label="project">
            {PROJECTS.map((p, i) => (
              <Link key={p.number} className="pt-card" href={p.href}>
                <span className="pt-art">
                  <Image style={p.backdrop ? { objectFit: "contain" } : undefined} src={p.image} alt="" fill sizes="(max-width: 500px) 76vw, 340px" priority={i === 0} unoptimized={p.image.endsWith(".gif")} />
                </span>
                <NeonText text={p.title} />
                <small>{p.category}</small>
                <span className="pt-go">View project →</span>
              </Link>
            ))}
          </Swipe>
        </section>

        <section>
          <h2><NeonText text="All projects" /></h2>
          <div className="pt-tiles">
            {PROJECTS.map((p) => (
              <Link key={p.number} href={p.href}>
                <span className="pt-art">
                  <Image style={p.backdrop ? { objectFit: "contain" } : undefined} src={p.image} alt="" fill sizes="(max-width: 500px) 44vw, 220px" loading="lazy" unoptimized={p.image.endsWith(".gif")} />
                </span>
                {p.title}
              </Link>
            ))}
          </div>
        </section>

        <section id="story">
          <h2><NeonText text="The making of Koyote" /></h2>
          <p className="pt-sub">Concept to identity. Swipe through the chapters.</p>
          <Swipe className="pt-story" label="chapter" fit>
            <Chapter title="Where does it start?">
              <p>Koyote is my personal creative project, where I combine what I have learned throughout my university career in Business, Marketing, and Game Theory with my deep personal passions for coding, illustration, and, most importantly, creative flexibility.</p>
              <p>I believe that, for both myself and Koyote, the essence of good work comes from flexibility, growth, and the desire to change. Being experimental and learning as a project is assembled is the key to creating something functional, aligned, and sustainable.</p>
              <p>I align deeply and personally with Koyote, and I hope that this alignment can meet you.</p>
            </Chapter>
            <Chapter title="The mentality">
              <p>My small team and I address project challenges by being boldly experimental without being chaotic. We agreed to approach each project the same way we explored and completed our favorite video games: with curiosity, strategy, and a weirdly huge amount of research.</p>
              <p>Our team’s key pillars are:</p>
              <ul>
                <li>Creativity</li>
                <li>Game Theory, for strategic solutions</li>
                <li>Business acumen, after all, that is why we got these degrees</li>
                <li>Human interaction above all</li>
              </ul>
              <p>Our goal is to create projects that are sustainable, and to ensure that every handshake, virtual or in real life, leaves a lasting impression of friendship.</p>
            </Chapter>
            <Chapter title="Goal">
              <p><strong>Our final Goal with you</strong> is to deliver a project that meets the German standard of technical expertise, Strategy and Implementation <strong>without</strong> losing our Latin American roots deeply embedded in bold creative expression.</p>
              <p className="pt-tags"><span>Strategy</span><span>Sustainability</span><span>Creativity</span><span>Technical expertise</span></p>
              <p>You should check the <Link href="/personalprojects/blog">Blog area</Link> to see our creative expression at the fullest.</p>
            </Chapter>
            <Chapter title="Logo">
              <Image className="pt-logo" src="/logos/home.webp" alt="Koyote logo" width={160} height={86} />
              <p className="pt-tags"><span>Help</span><span>Growth</span><span>Movement</span></p>
              <p>The KOYOTE logo represents help as the foundation of growth. Its three human silhouettes show a person moving forward through different phases of development. Each step symbolizes progress, transformation, and evolution.</p>
              <p>The core idea is that growth does not happen alone. We move forward by helping others, and through helping others, we also help ourselves.</p>
              <p><strong>Core message:</strong> KOYOTE stands for the belief that goals are achieved collectively, not individually. Each silhouette marks a phase of movement, showing that personal and creative growth is a process. The final message is simple: we grow when we help, and we help because growth is shared.</p>
            </Chapter>
          </Swipe>
        </section>

        <section>
          <h2><NeonText text="The team" /></h2>
          <Swipe className="pt-team" label="portrait">
            {TEAM.map(([name, file]) => (
              <figure key={file}>
                <figcaption>{name}<i aria-hidden="true">×</i></figcaption>
                <span className="pt-art"><Image src={`/potraits/${file}.png`} alt={name} fill sizes="240px" loading="lazy" /></span>
              </figure>
            ))}
          </Swipe>
        </section>

        <footer className="pt-bye">
          <div className="pt-fan" aria-hidden="true">
            {PROJECTS.map((p, i) => (
              <span key={p.number} style={{ "--n": i - 2 } as React.CSSProperties}>
                <Image style={p.backdrop ? { objectFit: "contain" } : undefined} src={p.image} alt="" fill sizes="90px" loading="lazy" unoptimized={p.image.endsWith(".gif")} />
              </span>
            ))}
          </div>
          <h2><NeonText text="Let's create" /></h2>
          <Link className="pt-cta primary" href="/contact">Start a project</Link>
          <Link className="pt-cta" href="/aboutme">About me</Link>
        </footer>
      </div>
    </main>
  );
}
