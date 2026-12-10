import HomeClient from "./HomeClient";

// Server component: ships real, crawlable text in the initial HTML.
// The interactive homepage (theme, player, effects) lives in HomeClient.
export default function HomePage() {
  return (
    <HomeClient>
      <div className="sr-only">
        <h1>Koyote | Web design, brand systems and experiments</h1>
        <p>
          Koyote is the studio of Vincent Lambour. I build websites, design
          brand systems, shape strategy and run experimental digital projects.
          Explore the portfolio, learn more about me, visit the laboratory or
          get in touch.
        </p>
      </div>
    </HomeClient>
  );
}
