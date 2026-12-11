import { Bungee } from "next/font/google";
import { servicesRc as rc } from "./config/servicesConfig";

const bungee = Bungee({ subsets: ["latin"], weight: "400" });

const sidePanels = [
  {
    title: "CURRENT WORKSTREAMS 🍃",
    items: [
      { id: "build", label: "BUILD", text: "Interface design and web builds" },
      { id: "design", label: "DESIGN", text: "Brand logic and identity" },
      { id: "strategy", label: "STRATEGY", text: "Structured Game Theory" },
      { id: "brandLogic", label: "BRAND LOGIC", text: "Brand logic and identity" },
      { id: "experiment", label: "EXPERIMENTS", text: "Experimental digital prototypes" },
    ],
  },
  {
    title: "BEST FIT FOR PROJECTS 🌳:",
    items: [
      "> Small brands and startups",
      "> Founders and solo builders",
      "> Creative projects",
      "> Digital products",
    ],
  },
  {
    title: "WORKING PRINCIPLES 🫸",
    items: [
      "◎ CLARITY — make ideas legible",
      "▣ SYSTEMS — structure before scale",
      "ϟ IMPACT — build what is useful",
      "☻ CURIOSITY — test what feels alive",
    ],
  },
] as const;

export default function ServiceSidePanels({
  services,
}: {
  services: readonly { id: string; color: string }[];
}) {
  return (
    <aside className="grid gap-3" aria-label="Workstreams and project fit">
      {sidePanels.map((panel) => (
        <section key={panel.title} className={`${rc.sidePanel.base} ${rc.sidePanel.mobile}`}>
          <h3 className={rc.sidePanel.title}>{panel.title}</h3>
          <div className={rc.sidePanel.items}>
            {panel.items.map((item) => {
              if (typeof item === "string") return <p key={item}>{item}</p>;
              const service = services.find(({ id }) => id === item.id);
              return (
                <p key={item.id}>
                  <span className={bungee.className} style={{ color: service?.color }}>{item.label}</span>
                  {" → "}{item.text}
                </p>
              );
            })}
          </div>
        </section>
      ))}
    </aside>
  );
}
