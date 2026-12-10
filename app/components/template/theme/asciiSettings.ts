export type AsciiColors = readonly [string, string, string];

export const asciiScenes = {
  pulsar: { label: "Pulsar", colors: ["#739fff", "#eaf7ff", "#8ca4ff"] },
  meteors: { label: "Meteor shower", colors: ["#6681df", "#f1fcff", "#a6cfff"] },
  eclipse: { label: "Solar eclipse", colors: ["#626bd4", "#f5fcff", "#86bdff"] },
  lensing: { label: "Gravitational lensing", colors: ["#6579c5", "#e7f4ff", "#959dff"] },
  remnant: { label: "Supernova remnant", colors: ["#879bff", "#f3ecff", "#ae81ed"] },
  aurora: { label: "Planetary aurora", colors: ["#6e9edb", "#c6fff0", "#66cbc5"] },
  blackhole: { label: "Black hole", colors: ["#4f79ca", "#f6fcff", "#619bff"] },
  saturn: { label: "Saturn ring flyby", colors: ["#777bd2", "#f3eaff", "#8b9cff"] },
  spiral: { label: "Spiral galaxy", colors: ["#6177db", "#e8f1ff", "#b095fb"] },
  comet: { label: "Comet flyby", colors: ["#5d93db", "#f1fcff", "#88d8ff"] },
  binary: { label: "Binary stars", colors: ["#7eb6ff", "#f7f5ff", "#ffe2a4"] },
  lunar: { label: "Lunar terminator", colors: ["#4e6d9d", "#e2f0ff", "#a5bde3"] },
  rendezvous: { label: "Orbital rendezvous", colors: ["#7497d3", "#edf8ff", "#8fd8fc"] },
  signal: { label: "Deep-space signal", colors: ["#586eac", "#eefaff", "#76c4ed"] },
} as const satisfies Record<string, { label: string; colors: AsciiColors }>;

export type AsciiScene = keyof typeof asciiScenes;
export const asciiSceneIds = Object.keys(asciiScenes) as AsciiScene[];

export const asciiPalettes = {
  starlight: { label: "Starlight", colors: ["#4f79ca", "#f6fcff", "#619bff"] },
  aurora: { label: "Aurora", colors: ["#378799", "#d7fff1", "#64d9b8"] },
  violet: { label: "Violet", colors: ["#825dd5", "#f5edff", "#a991fa"] },
  amber: { label: "Amber", colors: ["#b76436", "#fff3ca", "#ed9a50"] },
} as const satisfies Record<string, { label: string; colors: AsciiColors }>;

export type AsciiPalette = keyof typeof asciiPalettes | "scene" | "custom";

export type AsciiSettings = {
  scene: AsciiScene;
  palette: AsciiPalette;
  custom: AsciiColors;
};

export const defaultAsciiSettings: AsciiSettings = {
  scene: "pulsar",
  palette: "starlight",
  custom: asciiPalettes.starlight.colors,
};

const storageKey = "koyote-ascii-background";

export function readAsciiSettings(): AsciiSettings {
  const fallback = {
    ...defaultAsciiSettings,
    scene: asciiSceneIds[Math.floor(Math.random() * asciiSceneIds.length)],
  };

  try {
    const saved: Partial<AsciiSettings> | null = JSON.parse(
      window.sessionStorage.getItem(storageKey) ?? "null",
    );
    if (!saved) return fallback;

    return {
      scene: saved.scene && Object.prototype.hasOwnProperty.call(asciiScenes, saved.scene)
        ? saved.scene : fallback.scene,
      palette: saved.palette && (Object.prototype.hasOwnProperty.call(asciiPalettes, saved.palette) ||
        saved.palette === "scene" || saved.palette === "custom") ? saved.palette : fallback.palette,
      custom: Array.isArray(saved.custom) && saved.custom.length === 3 &&
        saved.custom.every((color) => typeof color === "string" && /^#[0-9a-f]{6}$/i.test(color))
        ? saved.custom : fallback.custom,
    };
  } catch {
    return fallback;
  }
}

export function storeAsciiSettings(settings: AsciiSettings) {
  try {
    window.sessionStorage.setItem(storageKey, JSON.stringify(settings));
  } catch {
    // The provider still keeps the settings for the mounted tab.
  }
}

export function getAsciiColors({ scene, palette, custom }: AsciiSettings): AsciiColors {
  if (palette === "scene") return asciiScenes[scene].colors;
  if (palette === "custom") return custom;
  return asciiPalettes[palette].colors;
}
