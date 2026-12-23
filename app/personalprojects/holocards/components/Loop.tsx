import { useEffect, useRef, useState } from "react";
import { MEDIA } from "../data";
import { reducedMotion } from "../hooks/useCardMotion";

/** The real-life clip. Nothing but the poster downloads until it scrolls into view. */
export default function Loop() {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  const play = () => { ref.current?.play().catch(() => {}); };

  useEffect(() => {
    stopped.current = reducedMotion();
    const video = ref.current!;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) video.pause();
      else if (!stopped.current) play();
    }, { threshold: 0.35 });
    seen.observe(video);
    return () => seen.disconnect();
  }, []);

  const toggle = () => {
    stopped.current = playing;
    if (playing) ref.current?.pause();
    else play();
  };

  return (
    <div className="video">
      <video ref={ref} src={`${MEDIA}loop.mp4`} poster={`${MEDIA}poster.webp`} muted loop playsInline preload="none"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-label="The holographic Charizard cards tilted in hand" />
      <button onClick={toggle}>{playing ? "Pause" : "Play"}</button>
    </div>
  );
}
