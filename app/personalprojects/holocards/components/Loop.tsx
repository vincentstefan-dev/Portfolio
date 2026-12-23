import { useEffect, useRef } from "react";
import { MEDIA } from "../data";
import { reducedMotion } from "../hooks/useCardMotion";

/** The real-life clip. Nothing but the poster downloads until it scrolls into view. */
export default function Loop() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current!;
    const calm = reducedMotion(); /* reduced motion keeps the still poster */
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) video.pause();
      else if (!calm) video.play().catch(() => {});
    }, { threshold: 0.35 });
    seen.observe(video);
    return () => seen.disconnect();
  }, []);

  return (
    <div className="video">
      <video ref={ref} src={`${MEDIA}loop.mp4`} poster={`${MEDIA}poster.webp`} muted loop playsInline preload="none"
        disablePictureInPicture aria-label="The holographic Charizard cards tilted in hand" />
    </div>
  );
}
