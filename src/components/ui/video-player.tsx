"use client";

/**
 * <VideoPlayer> — a background-style video: plays by itself, loops,
 * and shows no controls (no bar, no volume button).
 *
 * Sound: browsers (Chrome, Safari, Firefox) block sound on videos that start
 * by themselves. So it starts muted, and the sound turns on at `volume`
 * the first time the visitor clicks, taps or presses a key anywhere on the page.
 *
 * It also pauses while it's off screen, to save battery and data.
 */
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type VideoCaption = { src: string; srcLang: string; label: string };

type VideoPlayerProps = {
  src: string;
  poster?: string;
  captions?: VideoCaption[];
  /** language whose captions are on by default (usually the page language) */
  defaultCaption?: string;
  /** 0–1, used once the sound is on (0.5 = middle) */
  volume?: number;
  /** accessible name of the video */
  label: string;
  /** shown if the browser can't play the file */
  errorText: string;
  className?: string;
};

// events that count as "the visitor interacted", which lets the browser play sound
const INTERACTIONS = ["pointerdown", "pointerup", "keydown", "touchend"] as const;

export function VideoPlayer({
  src,
  poster,
  captions = [],
  defaultCaption,
  volume = 0.5,
  label,
  errorText,
  className,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const play = () => video.play().catch(() => {});
    let onScreen = false;
    video.muted = true; // required for autoplay
    video.volume = volume;

    // play only while on screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = Boolean(entry?.isIntersecting);
        if (onScreen) play();
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);

    // first interaction anywhere → sound on at the chosen volume
    const stopListening = () => INTERACTIONS.forEach((e) => window.removeEventListener(e, turnSoundOn));
    function turnSoundOn() {
      stopListening();
      if (!video) return;
      video.muted = false;
      video.volume = volume;
      if (onScreen) play();
    }
    INTERACTIONS.forEach((e) => window.addEventListener(e, turnSoundOn, { passive: true }));

    return () => {
      observer.disconnect();
      stopListening();
    };
  }, [volume]);

  return (
    <div className={cn("relative size-full", className)}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={label}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        onError={() => setFailed(true)}
        className="pointer-events-none size-full object-cover"
      >
        {captions.map((caption) => (
          <track
            key={caption.srcLang}
            kind="captions"
            src={caption.src}
            srcLang={caption.srcLang}
            label={caption.label}
            default={caption.srcLang === defaultCaption}
          />
        ))}
      </video>

      {failed ? (
        <p role="alert" className="absolute inset-x-0 bottom-0 bg-background/80 px-4 py-3 text-center text-meta text-foreground">
          {errorText}
        </p>
      ) : null}
    </div>
  );
}
