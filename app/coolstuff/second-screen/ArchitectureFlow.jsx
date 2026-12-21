"use client";

import { useEffect, useRef, useState } from "react";

const stages = [
  [
    { id: "game", title: "Wario Land 4", tag: "GBA Duo runtime", detail: "The game runs on the upper screen. GBA Duo reads RAM, ROM and VRAM and exposes the graphics layers and tile maps that the companion can inspect." },
    { id: "assets", title: "Visual assets", tag: "Lua sprite modules", detail: "Sprite and pose modules make game art available to the companion. The layout can also reference the theme rims and screen-state artwork directly." },
    { id: "data", title: "Packaged data", tag: "Lua data modules", detail: "Room maps, door links, coins and breakable tiles provide map context. A packaged catalogue provides the Monsterpedia entries." },
  ],
  [
    { id: "lua", title: "main.lua", tag: "15 Hz update loop", detail: "The main loop validates and decodes live values, then combines them with packaged assets, reference data and session state. It keeps a snapshot during pauses and transitions." },
  ],
  [
    { id: "map", title: "Map engine", tag: "Rooms & markers", detail: "The map engine builds the current view from live tile layers, with a static fallback. It adds the camera, actor positions and markers for features such as doors and coins." },
    { id: "progress", title: "Game progress", tag: "Health, score & treasure", detail: "Decoded values track health, score, treasure, the escape timer, collection flags and high scores. The companion also tracks Wario’s current form and facing." },
    { id: "session", title: "UI state", tag: "Pages, zoom & filters", detail: "The companion keeps its own selected page, zoom, filters and theme. It detects screen states such as startup, lobby and completion." },
  ],
  [
    { id: "layout", title: "layout.json + style.css", tag: "Bind and render", detail: "The layout and stylesheet bind the processed state to text, sprites, controls and visibility. That produces Play, Monsterpedia, Map, Settings and the special screen states." },
  ],
  [
    { id: "thor", title: "Thor lower screen", tag: "Read-only companion", detail: "Touch actions change the companion session, such as the page or zoom. The optional game.lua effects also leave game memory untouched." },
  ],
];

const stageTitles = [
  "Read game memory, assets and pack data",
  "Decode the inputs in Lua",
  "Update the map, progress and interface state",
  "Bind the output to the layout",
  "Show the companion on the Thor",
];

const routes = ["merge", "split", "merge", "straight"];

export default function ArchitectureFlow() {
  const [selected, setSelected] = useState({ stage: 0, index: 0 });
  const [runStep, setRunStep] = useState(null);
  const [inspecting, setInspecting] = useState(false);
  const backButton = useRef(null);
  const inspectedBlock = useRef(null);

  useEffect(() => {
    if (inspecting && backButton.current?.getClientRects().length) {
      backButton.current.focus({ preventScroll: true });
    }
  }, [inspecting]);
  const phase = runStep ?? selected.stage;
  const running = runStep !== null && runStep < stages.length - 1;
  const node = stages[phase][runStep === null ? selected.index : 0];

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setRunStep(runStep + 1), 1150);
    return () => window.clearTimeout(timer);
  }, [running, runStep]);

  function closeInspection() {
    setInspecting(false);
    requestAnimationFrame(() => inspectedBlock.current?.focus({ preventScroll: true }));
  }

  function inspect(stage, index, button) {
    inspectedBlock.current = button;
    setInspecting(true);
    setSelected({ stage, index });
    setRunStep(null);
  }

  return (
    <div className="duo-flow" data-inspecting={inspecting}>
      <div className="duo-flow-toolbar">
        <button type="button" className="duo-flow-run" onClick={() => { setInspecting(false); setRunStep(0); }}>
          {running ? "Restart data flow" : "Run data flow"}
        </button>
        <p>Select a block for details.</p>
      </div>

      <div className="duo-flow-inspector" aria-live={running ? "off" : "polite"} aria-atomic="true">
        <h3>{running ? stageTitles[phase] : node.title}</h3>
        <p>{node.detail}</p>
        <button className="duo-flow-back" ref={backButton} type="button" onClick={closeInspection}>Back to flow</button>
      </div>

      <div className="duo-flow-graph" aria-label="Treasure Terminal data flow">
        {stages.map((stage, stageIndex) => (
          <div key={stage[0].id}>
            <div className={`duo-flow-row${stage.length === 1 ? " duo-flow-row-single" : ""}`}>
              {stage.map((block, index) => (
                <button
                  type="button"
                  className="duo-flow-node"
                  data-current={phase === stageIndex && (running || node.id === block.id)}
                  aria-pressed={node.id === block.id}
                  key={block.id}
                  onClick={(event) => inspect(stageIndex, index, event.currentTarget)}
                >
                  <strong>{block.title}</strong>
                  <span>{block.tag}</span>
                </button>
              ))}
            </div>
            {stageIndex < routes.length && (
              <div
                aria-hidden="true"
                className="duo-flow-route"
                data-shape={routes[stageIndex]}
                data-lit={stageIndex < phase}
                data-moving={running && stageIndex === runStep}
              >
                <span className="duo-flow-port duo-flow-port-left" />
                <span className="duo-flow-port duo-flow-port-center" />
                <span className="duo-flow-port duo-flow-port-right" />
                <span className="duo-flow-junction" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
