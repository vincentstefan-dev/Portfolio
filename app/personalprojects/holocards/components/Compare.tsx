import { useState } from "react";
import { art, MEDIA, SETS } from "../data";
import Loop from "./Loop";
import Switch from "./Switch";

export default function Compare() {
  const [set, setSet] = useState(SETS[0]);
  return (
    <section className="block">
      <h2>From design to reality</h2>
      <p className="lead">The flat artwork on one side, the printed holographic card on the other.</p>
      <Switch options={SETS} value={set} label={(s) => s.label} onChange={setSet} />
      <div className="compare">
        <div className="pane">
          <div className={`design ${set.id}`}>
            {set.cards.map((id) => <img key={id} src={art(id)} alt={`${id} design`} loading="lazy" decoding="async" />)}
          </div>
          <p className="cap">The design</p>
        </div>
        <div className="pane">
          {set.id === "charizard"
            ? <Loop />
            : <img className="photo" src={`${MEDIA}fan.webp`} alt="Three printed holographic cards held in a fan" loading="lazy" decoding="async" />}
          <p className="cap">In reality</p>
        </div>
      </div>
    </section>
  );
}
