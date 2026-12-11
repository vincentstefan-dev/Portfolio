// Queue decorative setup and browser-only state reads after hydration.
export function onNextFrame(run: () => void) {
  const frame = requestAnimationFrame(run);
  return () => cancelAnimationFrame(frame);
}
