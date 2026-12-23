import Image from "next/image";

import "./cool-stuff-intro.css";
import "./phone-gifs.css";

/** Three of the floating desktop pictures, shown on phones only. Each place has its own set. */
const SETS = {
  hero: ["/lab/lab-globe.png", "/website-icons/starrainbow.webp", "/website-icons/pc.webp"],
  heading: ["/website-icons/ufo.webp", "/website-icons/books.webp", "/website-icons/atom.webp"],
};

export default function PhoneGifs({ place }: { place: keyof typeof SETS }) {
  return (
    <div className={`phone-gifs phone-gifs--${place}`} aria-hidden="true">
      {SETS[place].map((src, i) => (
        <span key={src}>
          <Image loading={place === "hero" ? "eager" : "lazy"} className="cool-stuff-asset-image cool-stuff-asset-image--floating" style={{ animationDuration: `${4.8 + i * 0.6}s`, animationDelay: `-${i * 1.3}s` }} src={src} alt="" width={300} height={300} sizes={src.includes("globe") ? "300px" : "130px"} />
        </span>
      ))}
    </div>
  );
}
