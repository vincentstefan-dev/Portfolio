import { useState } from "react";
import { ANATOMY, art, SPECS } from "../data";
import CardFace from "./CardFace";
import Hint from "./Hint";
import Switch from "./Switch";

export default function Anatomy() {
  const [card, setCard] = useState(ANATOMY[0]);
  const [index, setIndex] = useState(0);
  const [hint, setHint] = useState(true); /* gone for good once a number is tried */
  const pick = (i: number) => { setIndex(i); setHint(false); };
  const spot = card.spots[index];
  const [x0, y0, x1, y1] = spot.area;
  const w = x1 - x0, h = y1 - y0;
  const ratio = (w * 63) / (h * 88); /* shape of the region on the card */

  return (
    <section className="block">
      <h2>Anatomy of a card</h2>
      <Switch options={ANATOMY} value={card} label={(c) => c.name} onChange={setCard} />
      <div className="anatomy">
        <div className="shot">
          <div className="acard">
            <CardFace src={art(card.id)} alt={`${card.name} card`} />
            <div className="focus" style={{ left: `${x0}%`, top: `${y0}%`, width: `${w}%`, height: `${h}%` }} />
          </div>
          {card.spots.map((s, i) => (
            <button key={s.name} className="spot" aria-label={s.name} aria-pressed={i === index} onClick={() => pick(i)} onPointerEnter={() => setHint(false)}
              style={{ left: `${Math.max(s.area[0], 4)}%`, top: `${Math.max(s.area[1], 3)}%` }}>
              {i + 1}
            </button>
          ))}
          {hint && <Hint />}
        </div>
        <div>
          <div className="chips">
            {card.spots.map((s, i) => <button key={s.name} aria-pressed={i === index} onClick={() => pick(i)}>{s.name}</button>)}
          </div>
          <div className="zoom" role="img" aria-label={`Close-up: ${spot.name}`}>
            <div style={{
              aspectRatio: ratio,
              [ratio > 4 / 3 ? "width" : "height"]: "100%",
              backgroundImage: `url(${art(card.id)})`,
              backgroundSize: `${10000 / w}% ${10000 / h}%`,
              backgroundPosition: `${(x0 / (100 - w)) * 100}% ${(y0 / (100 - h)) * 100}%`,
            }} />
          </div>
          <h3>{spot.name}</h3>
          <p aria-live="polite">{spot.text}</p>
          <dl>{SPECS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  );
}
