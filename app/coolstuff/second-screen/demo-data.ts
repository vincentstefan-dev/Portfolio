export type PackId = "wario" | "sia" | "star-wars";
export type TabId = "map" | "collection" | "reference" | "quests" | "guide" | "stats" | "powers" | "missions";
export type Tab = { id: TabId; label: string };

export type Pack = {
  id: PackId;
  game: string;
  title: string;
  version: string;
  code: string;
  subtitle: string;
  accent: string;
  muted: string;
  ink: string;
  description: string;
  tabs: Tab[];
  path: string;
  author: string;
  source: string;
  labels: string[];
  caseStudy: { problem: string; solution: string; principle: string };
};

export const PACKS: Pack[] = [
  {
    id: "wario", game: "Wario Land 4", title: "Treasure Terminal", version: "0.9.5", code: "AWAE",
    subtitle: "Exploration & collection", accent: "#d7b6ff", muted: "#6947b7", ink: "#1d132d",
    description: "A second-screen companion for tracking rooms, health, treasures and encounters while exploring Wario Land 4.",
    tabs: [{id:"map",label:"Map"},{id:"collection",label:"Collectibles"},{id:"reference",label:"Monsterpedia"}],
    path: "wario-land-4-companion-pack", author: "Koyote Lab", source: "Treasure Terminal",
    labels: ["Entrance", "Passage", "Hidden room", "Jewel room", "Exit"],
    caseStudy: { problem: "Exploration asks the player to remember where rewards, exits and encounters are located.", solution: "A persistent map and collectible overview make information available without interrupting the game.", principle: "Recognition rather than recall" },
  },
  {
    id: "sia", game: "Lady Sia", title: "Royal Chronicle", version: "0.9.1", code: "ALDE",
    subtitle: "Quests & progression", accent: "#e7ce8d", muted: "#787b44", ink: "#272319",
    description: "A journal and exploration companion that brings health, magic, gems, prisoners and completion objectives together.",
    tabs: [{id:"map",label:"Map"},{id:"quests",label:"Quests"},{id:"guide",label:"Guide"}],
    path: "lady-sia-companion", author: "Koyote Lab", source: "Royal Chronicle",
    labels: ["Arrival", "Garden", "Side path", "Rescue room", "Gate"],
    caseStudy: { problem: "Completion objectives can become hard to remember when they are scattered across a level.", solution: "A quest journal and map place the player's progress beside the game.", principle: "Visibility of system status" },
  },
  {
    id: "star-wars", game: "Star Wars Episode III", title: "Mission Companion", version: "0.4.1", code: "BE3E",
    subtitle: "Combat & mission intel", accent: "#8de7f3", muted: "#327a9d", ink: "#10262d",
    description: "A tactical companion for character statistics, Force powers, combat reference and mission progress.",
    tabs: [{id:"stats",label:"Stats"},{id:"powers",label:"Powers"},{id:"missions",label:"Missions"}],
    path: "star-wars-episode-iii-companion", author: "GBA Duo community (public catalog)", source: "Episode III Companion",
    labels: ["Entry", "Checkpoint", "Side route", "Objective", "Extraction"],
    caseStudy: { problem: "Combat information competes with the action for attention.", solution: "A dedicated tactical view keeps statistics and ability references accessible in a consistent location.", principle: "Flexibility and efficiency of use" },
  },
];

// These are deliberately fictional demonstration frames, not emulator memory or ROM content.
export const FRAMES = [
  {room:0, health:100, energy:80, coins:0, gems:0, rescued:0, phase:0, event:"Session started"},
  {room:1, health:100, energy:76, coins:25, gems:1, rescued:0, phase:1, event:"New area discovered"},
  {room:1, health:85, energy:66, coins:50, gems:1, rescued:0, phase:1, event:"Encounter detected"},
  {room:2, health:85, energy:58, coins:85, gems:2, rescued:1, phase:2, event:"Side objective completed"},
  {room:3, health:72, energy:44, coins:120, gems:3, rescued:1, phase:2, event:"New objective reached"},
  {room:3, health:92, energy:72, coins:170, gems:4, rescued:2, phase:3, event:"Reward registered"},
  {room:4, health:92, energy:60, coins:200, gems:4, rescued:2, phase:4, event:"Demo objective completed"},
] as const;
export type Frame = (typeof FRAMES)[number];

export const HEURISTICS = [
  ["Visibility of system status", "A running/paused indicator, current frame and synchronized metrics show exactly what the demonstration is doing."],
  ["Match with the real world", "Two screens communicate the handheld experience; familiar game and companion names identify the pack."],
  ["User control and freedom", "Pause, step, reset and switch packs without losing your place in each tab."],
  ["Consistency and standards", "Every pack follows the same navigation and controls while retaining its own palette."],
  ["Error prevention", "The preview is explicitly labeled as simulated; no ROM upload, device connection or installation is needed."],
  ["Recognition rather than recall", "Visible tabs, labels, progress and map legends keep important information available."],
  ["Flexibility and efficiency", "Touch, pointer and keyboard interactions offer direct paths to the same information."],
  ["Aesthetic and minimalist design", "Shared hardware-inspired framing keeps the content in focus."],
  ["Recognize and recover from errors", "A completed session can be replayed; resetting is available at any time."],
  ["Help and documentation", "Installation documentation and source links are located beside each project's details."],
] as const;
