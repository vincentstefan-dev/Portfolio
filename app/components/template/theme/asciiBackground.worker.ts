import { createAsciiPlayback, type AsciiPlaybackMessage } from "./asciiPlayback";

const playback = createAsciiPlayback((text) => globalThis.postMessage(text));
globalThis.addEventListener("message", (event: MessageEvent<AsciiPlaybackMessage>) => {
  playback.dispatch(event.data);
});
