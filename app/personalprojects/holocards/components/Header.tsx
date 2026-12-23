import Link from "next/link";
import { MEDIA, TAGS } from "../data";
import NeonText from "./NeonText";
import Title from "./Title";

export default function Header() {
  return (
    <header>
      <Link className="home" href="/" aria-label="Koyote home">
        <img src={`${MEDIA}logo.webp`} alt="Koyote" />
      </Link>
      <Link className="backlink" href="/personalprojects">← Project Archive</Link>
      <div className="titlerow">
        <Title />
        <pre className="arrow" aria-hidden="true">{" |\n |\n\\|/\n V"}</pre>
      </div>
      <p className="tagline">Swipe the deck. Tap a card, then tap again to flip it.</p>
      <div className="about">
        <section>
          <h2>About</h2>
          <p>I am generally bad at gift giving, so this Christmas I decided to give my friends a self-made gift.</p>
          <p>This is a small collection of trading cards that were originally drawn in my doodlebook and then got turned into holographic prints.</p>
          <p>In this digital display you can see how they shine and look.</p>
          <p className="how">Please <NeonText text="HOVER" /> over or click on a card to see its effect.</p>
          <p className="hint">Shake your cursor over a card to see the back.</p>
        </section>
        <aside>
          <h2>Tags</h2>
          <ul>{TAGS.map((t) => <li key={t}>{t}</li>)}</ul>
        </aside>
      </div>
    </header>
  );
}
