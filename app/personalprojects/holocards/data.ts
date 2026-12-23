export const MEDIA = process.env.NEXT_PUBLIC_HOLO_MEDIA ?? "/holocards/";
export const art = (id: string) => `${MEDIA}${id}.webp`;

export type CardInfo = { id: string; name: string };
export const CARDS: CardInfo[] = [
  { id: "charizard", name: "Charizard" },
  { id: "signal", name: "Signal" },
  { id: "lighter", name: "Lighter" },
  { id: "lugia", name: "Lugia" },
  { id: "franceska", name: "Françeska" },
  { id: "wraithburst", name: "Wraithburst" },
];

export const TAGS = ["Hand-drawn", "Holographic", "Trading cards", "Illustration", "React", "CSS 3D"];

export const SETS = [
  { id: "charizard", label: "Charizard", cards: ["charizard"] },
  { id: "trio", label: "Wraithburst, Lighter, Signal", cards: ["wraithburst", "lighter", "signal"] },
];

/** area = [left, top, right, bottom] in % of the card */
export type Spot = { name: string; area: [number, number, number, number]; text: string };
const spot = (name: string, area: Spot["area"], text: string): Spot => ({ name, area, text });

export const ANATOMY: (CardInfo & { spots: Spot[] })[] = [
  { id: "charizard", name: "Charizard", spots: [
    spot("Lettering", [3, 4, 97, 26], "The oversized name sits behind the drawing, so the art breaks into the title."),
    spot("Drawing", [5, 18, 94, 73], "Drawn by hand, with heavy black outlines and marker color."),
    spot("Moves", [3, 73, 62, 86], "Two attacks, Flamethrower and Air Slash, next to a short description."),
    spot("Signature", [68, 86, 97, 97], "Signed Koyote in the lower corner."),
  ] },
  { id: "signal", name: "Signal", spots: [
    spot("Lettering", [3, 4, 95, 21], "Each letter of the name gets its own color."),
    spot("Drawing", [22, 5, 76, 72], "A hand holding two antennae, over scattered blocks of color."),
    spot("Moves", [4, 71, 96, 85], "Two attacks: Signal Jam and Double Reception."),
    spot("Mark", [68, 84, 98, 97], "A small multicolor figure closes the lower corner."),
  ] },
  { id: "lighter", name: "Lighter", spots: [
    spot("Lettering", [5, 7, 82, 26], "Tall teal capitals that the lighter cap breaks into."),
    spot("Drawing", [20, 15, 80, 69], "A lighter with one bloodshot eye and a full set of yellow teeth."),
    spot("Moves", [4, 71, 96, 85], "Two attacks: Cheap Flick and Nicotine Glare."),
    spot("Signature", [68, 86, 97, 97], "Signed Koyote in the lower corner."),
  ] },
  { id: "wraithburst", name: "Wraithburst", spots: [
    spot("Lettering", [4, 7, 88, 22], "Narrow capitals running the full width of the card."),
    spot("Drawing", [10, 20, 89, 71], "A skeleton caught inside a burst of blue and yellow."),
    spot("Moves", [4, 71, 96, 85], "Two attacks: Soul Detonate and Echo Surge."),
    spot("Signature", [68, 87, 97, 97], "Signed Koyote in the lower corner."),
  ] },
];

export const SPECS = [["Size", "63 × 88 mm"], ["Art", "Hand-drawn"], ["Finish", "Holographic foil"], ["Back", "One shared design"]];

/** Phones and tablets. Keep in step with the media query in holocards.css. */
export const HANDHELD = "(max-width: 1023px), (pointer: coarse)";
