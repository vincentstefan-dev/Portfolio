import { memo, useCallback, useRef, useState, type KeyboardEvent } from "react";
import { art, HANDHELD, type CardInfo } from "../data";
import { useCardMotion } from "../hooks/useCardMotion";
import { useExpand } from "../hooks/useExpand";
import { useGyro } from "../hooks/useGyro";
import CardFace from "./CardFace";
import NeonText from "./NeonText";

type Props = { card: CardInfo; open: boolean; eager: boolean; onToggle: (id: string) => void };

function HoloCard({ card, open, eager, onToggle }: Props) {
  const slot = useRef<HTMLElement>(null);
  const mover = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const spin = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const flip = useCallback(() => setFlipped((f) => !f), []);
  const motion = useCardMotion(tilt, flip);
  useExpand(open, slot, mover, spin);
  const gyro = useGyro(open, motion.aim);

  const click = () => {
    if (open && window.matchMedia(HANDHELD).matches) flip(); /* second tap turns it over */
    else if (!motion.shook()) onToggle(card.id);
  };
  const key = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onToggle(card.id); }
    if (e.key.toLowerCase() === "f") flip();
  };

  return (
    <figure className="slot" ref={slot}>
      <div className="mover" ref={mover}>
        <div className="tilt" ref={tilt} role="button" tabIndex={0} aria-label={`${card.name} card`}
          onPointerMove={motion.move} onPointerLeave={motion.leave} onPointerCancel={motion.leave}
          onPointerDown={motion.press} onClick={click} onKeyDown={key}>
          <div className="spin" ref={spin}>
            <div className={flipped ? "flipper flipped" : "flipper"}>
              {[-1.5, 0, 1.5].map((z) => <i key={z} className="edge" style={{ transform: `translateZ(${z}px)` }} />)}
              <CardFace src={art(card.id)} alt={card.name} eager={eager} />
              <CardFace src={art("dorso")} alt="Card back" back />
            </div>
          </div>
        </div>
      </div>
      <figcaption><NeonText text={card.name} /></figcaption>
      {open && (
        <div className="controls">
          <button onClick={flip}>Flip</button>
          {gyro.ask && <button onClick={gyro.enable}>Tilt to shine</button>}
          <button onClick={() => onToggle(card.id)}>Close</button>
        </div>
      )}
    </figure>
  );
}

export default memo(HoloCard);
