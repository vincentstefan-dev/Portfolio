"use client";

import { useCallback, useEffect, useState } from "react";
import ThemedBackground from "@/app/components/template/theme/ThemedBackground";
import Anatomy from "./components/Anatomy";
import Compare from "./components/Compare";
import Deck from "./components/Deck";
import Goodbye from "./components/Goodbye";
import Header from "./components/Header";
import HoloCard from "./components/HoloCard";
import { CARDS } from "./data";
import "./holocards.css";

export default function HoloCards() {
  const [open, setOpen] = useState<string | null>(null);
  const [party, setParty] = useState(false);
  const toggle = useCallback((id: string) => setOpen((o) => (o === id ? null : id)), []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="relative min-h-screen bg-[#070c18] text-white">
      {/* the ASCII animation rests while a card is in front of it, or while the fireworks play */}
      <ThemedBackground pauseAscii={open !== null || party} />
      <main className="hc">
        <div className="wrap">
          <Header />
          <h2 className="cards">Cards</h2>
          <div className={open ? "backdrop on" : "backdrop"} onClick={() => setOpen(null)} />
          <Deck count={CARDS.length}>
            {CARDS.map((card, i) => <HoloCard key={card.id} card={card} eager={i < 3} open={open === card.id} onToggle={toggle} />)}
          </Deck>
          <Compare />
          <Anatomy />
          <Goodbye onParty={setParty} />
        </div>
      </main>
    </div>
  );
}
