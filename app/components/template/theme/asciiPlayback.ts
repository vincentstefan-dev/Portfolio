import { prepareAsciiScene, type Frame, type Sample } from "./asciiScenes";
import type { AsciiScene } from "./asciiSettings";

type AsciiViewport = {
  scene: AsciiScene;
  width: number;
  height: number;
  fontSize: number;
  cellWidth: number;
  centered: boolean;
};

export type AsciiPlaybackMessage =
  | { kind: "resize"; viewport: AsciiViewport }
  | { kind: "playback"; playing: boolean; frameInterval: number };

const glyphs = " .,:;-~=+*ox%#@";

export function createAsciiPlayback(onFrame: (text: string) => void) {
  let scene: AsciiScene | undefined;
  let time = 0;
  let columns = 0;
  let rows = 0;
  let lines: string[] = [];
  let stars: Float64Array;
  let dither: Float64Array;
  let renderScene: ReturnType<typeof prepareAsciiScene> | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let lastText: string | undefined;

  function draw() {
    if (!renderScene) return;

    const frame: Frame = {
      t: time,
      moon: .27 * Math.sin(time * .22),
      lens: .27 * Math.sin(time * .32),
      shell: .45 + .26 * (.5 - .5 * Math.cos(time * .44)),
      binaryX: .37 * Math.cos(time * .55),
      binaryY: .23 * Math.sin(time * .55),
      shipDistance: .22 + .45 * (.5 + .5 * Math.cos(time * .38)),
      enginePulse: .65 + .35 * Math.sin(time * 11),
      streaks: scene === "meteors" ? Array.from({ length: 5 }, (_, i) => {
        const phase = (time * (.12 + i * .017) + i * .237) % 1;
        return {
          x: -1.78 + phase * 3.75 + i * .13,
          y: -1.12 + phase * 2.10 + (i % 3 - 1) * .44,
          fade: Math.min(1, phase * 14, (1 - phase) * 11),
        };
      }) : [],
    };
    for (let row = 0; row < rows; row++) {
      let line = "";
      for (let col = 0; col < columns; col++) {
        const index = row * columns + col;
        const value = renderScene(index, frame);
        const shadow = typeof value !== "number" && value.shadow;
        const star = shadow ? 0 : stars[index];
        const light = (typeof value === "number" ? value : value.light) + star;
        const glyph = Math.floor(light * 11 + dither[index]);
        line += glyphs[Math.min(glyphs.length - 1, Math.max(0, glyph))];
      }
      lines[row] = line;
    }
    const next = lines.join("\n");
    if (next !== lastText) {
      lastText = next;
      onFrame(next);
    }
  }

  function configure(viewport: AsciiViewport) {
    const { width, height, fontSize, cellWidth, centered } = viewport;
    if (scene !== viewport.scene) {
      scene = viewport.scene;
      time = scene === "comet" ? 5.2 : 2;
    }
    columns = Math.floor(width / cellWidth);
    rows = Math.floor(height / fontSize);
    const scale = Math.min(width * .36, height * .42);
    const verticalCenter = centered ? rows / 2 : rows * .56;
    const samples: Sample[] = [];
    lines = new Array<string>(rows);
    stars = new Float64Array(columns * rows);
    dither = new Float64Array(stars.length);
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) {
        const x = ((col + .5 - columns / 2) * cellWidth) / scale;
        const y = ((row + .5 - verticalCenter) * fontSize) / scale;
        const seed = ((col * 73856093 ^ row * 19349663) >>> 0) % 997 / 997;
        const index = samples.length;
        stars[index] = seed > .992 ? .11 + .16 * (seed - .992) / .008 : 0;
        dither[index] = (seed - .5) * 1.15;
        samples.push({ x, y, radius: Math.hypot(x, y), angle: Math.atan2(y, x), seed });
      }
    }
    renderScene = prepareAsciiScene(scene, samples);
    draw();
  }

  function stop() {
    if (timer !== undefined) clearTimeout(timer);
    timer = undefined;
  }

  function dispatch(message: AsciiPlaybackMessage) {
    if (message.kind === "resize") {
      configure(message.viewport);
      return;
    }

    stop();
    if (!message.playing) return;

    const { frameInterval } = message;
    let lastFrame = performance.now();
    function tick() {
      const now = performance.now();
      time += Math.min(100, now - lastFrame) / 1000;
      lastFrame = now;
      draw();
      timer = setTimeout(tick, Math.max(0, frameInterval - (performance.now() - now)));
    }
    timer = setTimeout(tick, frameInterval);
  }

  return { dispatch, stop };
}
