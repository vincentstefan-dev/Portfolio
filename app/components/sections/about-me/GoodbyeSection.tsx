"use client";

import Fireworks from "@/app/personalprojects/holocards/components/Fireworks";

import { SplitHeading } from "@/app/components/motion/PointerEffect";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { ReactNode, CSSProperties, MouseEvent } from "react";
import Link from "next/link";
import { Bungee } from "next/font/google";
import {
  ArrowUpRight,
  Mail,
  Globe,
  Clock3,
  Sparkles,
  Plus,
} from "lucide-react";
import { goodbyeRc as rc } from "./config/goodbyeConfig";
import { AsciiArt, AsciiLine, AsciiStar, useAsciiPlayback } from "@/app/components/motion/AsciiArt";

const bungee = Bungee({ subsets: ["latin"], weight: "400" });


const heartFrames = [
  " .+. .+. \n +++++++ \n  +++++  \n   +++   \n    +    ",
  " .*.*.*. \n ******* \n  *****  \n   ***   \n    *    ",
  " .#.#.#. \n ####### \n  #####  \n   ###   \n    #    ",
];

const catFrames = [
  "  /\\_/\\  \n ( o.o ) \n  > ^ <  \n  /   \\  \n (_____) ",
  "  /\\_/\\  \n ( -.- ) \n  > ^ <  \n  /   \\  \n (_____) ",
  "  /\\_/\\  \n ( o.o ) \n  > ^ <  \n  /   \\~ \n (_____) ",
];

type FireworkSpark = {
  id: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  size: number;
  glyph: string;
  color: string;
};

export default function GoodbyeSection() {
  const sectionRef = useAsciiPlayback();

  return (
    <section ref={sectionRef} className={rc.section}>
      <BackgroundDecor />

      <div className={rc.shell}>
        <div className={rc.layout}>
          <div className={rc.introPanel}>
            <IntroContent />
          </div>
          <ContactPanel />
        </div>

        <div className={rc.signoff}>
          <BlobStatus />
        </div>
      </div>
    </section>
  );
}

function BackgroundDecor() {
  return (
    <>
      <div className={rc.background.gridWrapper}>
        <div className={rc.background.grid} />
      </div>

      <div className={rc.background.cornerTopLeft} />
      <div className={rc.background.cornerTopRight} />
      <div className={rc.background.cornerBottomLeft} />
      <div className={rc.background.cornerBottomRight} />

      <div className={rc.background.smallDot} />

      <div className={rc.background.star}><AsciiStar className="text-[#FFD22E]/70" /></div>

      <div className={rc.background.sparkle}><AsciiStar className="text-[#39D2E6]/65" /></div>
    </>
  );
}

function IntroContent() {
  return (
    <div className={rc.intro.wrapper}>
      <div className={rc.intro.eyebrow}>
        <span className={rc.intro.eyebrowDot} />
        Final Signal
      </div>

      <SplitHeading as="h2" className={`${rc.intro.title} ${bungee.className}`}>
        <span className="text-[#2688FF]">Goodbye,</span>
        <br />
        for <span className="text-[#39D2E6]">now.</span>
      </SplitHeading>

      <p className={rc.intro.subtitle}>
        If you like my work, let&apos;s build something meaningful together.
      </p>

      <div className={rc.intro.body}>
        <p>
          I&apos;m always open to new projects, collaborations, and experiments;
          anything that can help me grow, I am willing to give my attention and
          skills to.
          <br />I would love to hear about your projects and dreams.
        </p>

        <p>
          Have an idea, a problem to solve, or a project in progress? Let&apos;s
          talk.
        </p>
      </div>

      <div className={rc.intro.ctaArea}>
        <div className={rc.intro.ctaRow}>
          <Link href="/contact" className="rainbow-project-button group">
            <span className="rainbow-project-button-icon">
              <ArrowUpRight className="h-5 w-5 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            Start a project
          </Link>

          <a
            href="https://wa.me/4915778786924?text=Hi%20Vincent%2C%20I%20wanted%20to%20reach%20out."
            target="_blank"
            rel="noopener noreferrer"
            className={rc.intro.whatsapp}
          >
            <span className={rc.intro.whatsappIcon}>
              <Mail className="h-5 w-5" />
            </span>
            Text me 📬
          </a>
        </div>

        <div className={rc.intro.locationPill}>
          <Globe className={rc.intro.locationIcon} />
          <span className={rc.intro.locationText}>
            Built from Berlin · Working globally
          </span>
          <span className={rc.intro.locationDot} />
        </div>
      </div>
    </div>
  );
}

function FireworkPortal({ sparks }: { sparks: FireworkSpark[] }) {
  if (sparks.length === 0) return null;

  return createPortal(
    <div className={rc.fireworks.portal} aria-hidden="true">
      {sparks.map((spark) => (
        <span
          key={spark.id}
          className="firework-particle"
          style={
            {
              left: `${spark.x}px`,
              top: `${spark.y}px`,
              fontSize: `${spark.size}px`,
              color: spark.color,
              textShadow: `0 0 8px ${spark.color}`,
              "--tx": `${spark.tx}px`,
              "--ty": `${spark.ty}px`,
            } as CSSProperties
          }
        >
          {spark.glyph}
        </span>
      ))}
    </div>,
    document.body
  );
}

function ContactPanel() {
  const [fireworks, setFireworks] = useState<FireworkSpark[]>([]);
  const clearBurst = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(clearBurst.current), []);

  const triggerFireworks = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    const colors = [
      "#67e8f9",
      "#22d3ee",
      "#a855f7",
      "#facc15",
      "#fb7185",
      "#ffffff",
      "#4ade80",
    ];

    const sparkCount = 32;
    const glyphs = ["*", "+", ".", "x"];

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const burst = Array.from({ length: sparkCount }, (_, i) => {
      const angle = (Math.PI * 2 * i) / sparkCount;
      const distance = reducedMotion ? 0 : 65 + Math.random() * 140;

      return {
        id: Date.now() + i,
        x: originX,
        y: originY,
        tx: Math.cos(angle) * distance,
        ty: Math.sin(angle) * distance,
        size: 10 + Math.random() * 9,
        glyph: glyphs[i % glyphs.length],
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    });

    setFireworks(burst);

    window.clearTimeout(clearBurst.current);
    clearBurst.current = window.setTimeout(() => {
      setFireworks([]);
    }, 1200);
  };

  return (
    <div className={rc.contact.wrapper}>
      <FireworkPortal sparks={fireworks} />

      <div className={rc.contact.panel}>
        <div className={rc.contact.glow} />

        <div className={rc.contact.header}>
          <SplitHeading as="h3" className={`${rc.contact.badge} ${bungee.className}`}>
            Let&apos;s Talk!
            <span className={rc.contact.badgeDot} />
          </SplitHeading>

          <button
            type="button"
            onClick={triggerFireworks}
            className={rc.contact.fireworkButton}
            aria-label="Trigger fireworks"
          >
            <ArrowUpRight className={rc.contact.fireworkIcon} />
          </button>
        </div>

        <div className={rc.contact.rows}>
          <ContactRow
            icon={<Mail className="h-5 w-5 sm:h-6 sm:w-6" />}
            label="Email"
            accent="text-[#39D2E6]"
            value="Vincentstefan@Icloud.com"
            href="mailto:Vincentstefan@Icloud.com"
          />

          <ContactRow
            icon={<Globe className="h-5 w-5 sm:h-6 sm:w-6" />}
            label="Portfolio"
            accent="text-[#FF2A8A]"
            value="The studio."
            href="/portfolio"
          />

          <ContactRow
            icon={<Clock3 className="h-5 w-5 text-emerald-400 sm:h-6 sm:w-6" />}
            label="Availability"
            accent="text-[#FFD22E]"
            value="Open for freelance & collaborations"
            href="/contact"
          />

          <ContactRow
            icon={<Sparkles className="h-5 w-5 text-cyan-300 sm:h-6 sm:w-6" />}
            label="Let’s start somewhere"
            accent="text-[#2688FF]"
            value="Send me your idea, even if it’s messy, we can shape it together 👾 ."
            href="/contact"
          />
        </div>

        <div className={rc.contact.footer}>
          <div className={rc.contact.footerBox}>
            <div className={rc.contact.footerContent}>
              <Plus className={rc.contact.footerIcon} />
              <span className={rc.contact.footerText}>
                Start with a message, let’s shape the next thing.
              </span>
            </div>

            <AsciiArt frames={heartFrames} className="shrink-0 text-[#FF2A8A]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function BlobStatus() {
  const ref = useRef<HTMLDivElement>(null);
  const [atEnd, setAtEnd] = useState(false);

  /* fireworks start once the sign-off is fully on screen, i.e. the page is scrolled to the end */
  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => setAtEnd(entry.intersectionRatio > 0.9), { threshold: [0, 0.95] });
    seen.observe(ref.current!);
    return () => seen.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${rc.blob.status} min-h-[190px] lg:min-h-[150px]`}>
      <Fireworks on={atEnd} className="pointer-events-none absolute inset-0 h-full w-full" />
      <span>Thanks for Watching</span>

      <div className={rc.blob.line}>
        <AsciiLine className="w-full" />
      </div>

      <span className={rc.blob.seeYou}>
        See you!
        <AsciiArt frames={catFrames} className="shrink-0 text-[#FFD22E]" />
      </span>
    </div>
  );
}

type ContactRowProps = {
  icon: ReactNode;
  label: string;
  accent: string;
  value: string;
  href: string;
};

function ContactRow({ icon, label, accent, value, href }: ContactRowProps) {
  return (
    <Link href={href} className={rc.contactRow.link}>
      <div className={rc.contactRow.left}>
        <div className={rc.contactRow.iconBox}>{icon}</div>

        <div className={rc.contactRow.textBox}>
          <h4 className={`${rc.contactRow.label} ${bungee.className} ${accent}`}>{label}</h4>

          <p className={rc.contactRow.value}>{value}</p>
        </div>
      </div>

      <ArrowUpRight className={rc.contactRow.arrow} />
    </Link>
  );
}