"use client";

import React, { useId, useState } from "react";
import { Play, Pause, Volume2, VolumeX, Music2 } from "lucide-react";

type AtomicPlayerProps = {
  playerRef: React.RefObject<any>;
  isPlaying: boolean;
  setIsPlaying: React.Dispatch<React.SetStateAction<boolean>>;
  isMuted: boolean;
  setIsMuted: React.Dispatch<React.SetStateAction<boolean>>;
  volume: number;
  setVolume: React.Dispatch<React.SetStateAction<number>>;
};

export default function AtomicPlayer({
  playerRef,
  isPlaying,
  setIsPlaying,
  isMuted,
  setIsMuted,
  volume,
  setVolume,
}: AtomicPlayerProps) {
  const [controlsOpen, setControlsOpen] = useState(false);
  const controlsId = useId();

  const togglePlay = () => {
    const player = playerRef.current;
    if (!player || !window.YT) return;

    const state = player.getPlayerState?.();

    if (state === window.YT.PlayerState.PLAYING) {
      player.pauseVideo();
      setIsPlaying(false);
      return;
    }

    if (player.isMuted?.()) {
      player.unMute();
      player.setVolume(volume);
      setIsMuted(false);
    }

    player.playVideo();
    setIsPlaying(true);
  };

  const toggleMute = () => {
    const player = playerRef.current;
    if (!player) return;

    if (player.isMuted?.()) {
      player.unMute();
      player.setVolume(volume || 20);
      setIsMuted(false);
    } else {
      player.mute();
      setIsMuted(true);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const player = playerRef.current;
    if (!player) return;

    const newVolume = Number(e.target.value);
    setVolume(newVolume);

    if (newVolume === 0) {
      player.mute();
      setIsMuted(true);
      return;
    }

    if (player.isMuted?.()) {
      player.unMute();
      setIsMuted(false);
    }

    player.setVolume(newVolume);
  };

  return (
    <div className="group absolute bottom-4 left-4 z-50 lg:pointer-fine:bottom-0 lg:pointer-fine:right-0 lg:pointer-fine:left-auto lg:pointer-fine:p-8">
      <button
        type="button"
        aria-label="Atomic Player controls"
        aria-expanded={controlsOpen}
        aria-controls={controlsId}
        onClick={() => setControlsOpen((open) => !open)}
        className="flex size-11 items-center justify-center rounded-full border border-[#c084fc]/25 bg-[#3b1363]/45 text-white backdrop-blur-md lg:pointer-fine:hidden"
      >
        <Music2 className="size-5" />
      </button>
      <div
        id={controlsId}
        className={`absolute bottom-full left-0 mb-2 w-[min(320px,calc(100vw-2rem))] rounded-2xl border border-[#c084fc]/25 bg-[#3b1363]/45 p-4 text-white shadow-[0_0_30px_rgba(168,85,247,0.12)] backdrop-blur-md transition-all duration-300 lg:pointer-fine:relative lg:pointer-fine:mb-0 lg:pointer-fine:visible lg:pointer-fine:pointer-events-none lg:pointer-fine:translate-y-4 lg:pointer-fine:opacity-0 lg:pointer-fine:group-hover:pointer-events-auto lg:pointer-fine:group-hover:translate-y-0 lg:pointer-fine:group-hover:opacity-100 ${
          controlsOpen ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
        }`}
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-medium tracking-wide text-[#e9d5ff]/70">
            Atomic Player
          </span>

          <span className="text-xs text-[#e9d5ff]/70">
            {isPlaying ? "Playing" : "Paused"} •{" "}
            {isMuted ? "Muted" : `${volume}%`}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause background video" : "Play background video"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c084fc]/20 bg-[#6d28d9]/18"
            type="button"
          >
            {isPlaying ? (
              <Pause className="h-5 w-5" />
            ) : (
              <Play className="h-5 w-5" />
            )}
          </button>

          <button
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute background video" : "Mute background video"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c084fc]/20 bg-[#6d28d9]/18"
            type="button"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-5 w-5" />
            ) : (
              <Volume2 className="h-5 w-5" />
            )}
          </button>

          <input
            type="range"
            aria-label="Background volume"
            min="0"
            max="100"
            step="1"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="w-full accent-[#c084fc]"
          />
        </div>
      </div>
    </div>
  );
}