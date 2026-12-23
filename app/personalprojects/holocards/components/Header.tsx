import Link from "next/link";
import { MEDIA, TAGS } from "../data";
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
          <p>A collection of trading cards I drew by hand and made holographic. This is the digital display: each card tilts and shines as you move across it.</p>
          <p className="hint">Click a card to bring it forward. Shake your cursor over it to see the back.</p>
        </section>
        <aside>
          <h2>Tags</h2>
          <ul>{TAGS.map((t) => <li key={t}>{t}</li>)}</ul>
        </aside>
      </div>
    </header>
  );
}
