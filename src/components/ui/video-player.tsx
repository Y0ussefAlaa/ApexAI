"use client";

/**
 * <VideoPlayer> — a background-style video: plays by itself, loops,
 * and shows no controls (no bar, no volume button).
 *
 * Sound: browsers (Chrome, Safari, Firefox) block sound on videos that start
 * by themselves. So it starts muted, and the sound turns on at `volume`
 * the first time the visitor clicks, taps or presses a key anywhere on the page.
 *
 * Loading: only the poster loads with the page. The video starts downloading after
 * the page has finished loading, once the visitor is near it. With the browser's
 * Data Saver on, the poster stays and the video is never downloaded.
 *
 * It also pauses while it's off screen, to save battery and data.
 */
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type VideoCaption = { src: string; srcLang: string; label: string };

type VideoPlayerProps = {
  /** MP4 file, plays in every browser */
  src: string;
  /** smaller AV1 WebM version, tried first */
  webm?: string;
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

// AV1 (8-bit, up to 1080p30) + Opus. The exact codecs let browsers without AV1 skip straight to the MP4.
const WEBM_TYPE = 'video/webm; codecs="av01.0.08M.08, opus"';

// how far below the screen the video can be when it starts downloading
const LOAD_DISTANCE = "300px";

// events that count as "the visitor interacted", which lets the browser play sound
const INTERACTIONS = ["pointerdown", "pointerup", "keydown", "touchend"] as const;

export function VideoPlayer({
  src,
  webm,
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

    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData) return; // the poster is enough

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

    // start downloading a little before it comes on screen
    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        video.preload = "auto";
        loader.disconnect();
      },
      { rootMargin: LOAD_DISTANCE },
    );

    // both wait for the page itself, so the video never competes with it
    const start = () => {
      loader.observe(video);
      observer.observe(video);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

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
      window.removeEventListener("load", start);
      loader.disconnect();
      observer.disconnect();
      stopListening();
    };
  }, [volume]);

  return (
    <div className={cn("relative size-full", className)}>
      <video
        ref={videoRef}
        poster={poster}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        disableRemotePlayback
        // React also passes up errors from the sources below; a failed WebM still has the MP4 to try
        onError={(event) => {
          if (event.target === event.currentTarget) setFailed(true);
        }}
        className="pointer-events-none size-full object-cover"
      >
        {webm ? <source src={webm} type={WEBM_TYPE} /> : null}
        {/* the browser reports a failed file on the last source, not on the video */}
        <source src={src} type="video/mp4" onError={() => setFailed(true)} />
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
