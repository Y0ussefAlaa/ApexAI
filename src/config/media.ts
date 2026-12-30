/**
 * Intro video (Walkthrough section).
 *
 * To make it work: put the files in  public/videos/  with these exact names.
 * Only `src` is required; the rest are picked up automatically if they exist.
 * Full guide: docs/video.md
 *
 * Hosting the video elsewhere (YouTube/Vimeo file link, Cloudinary, Mux…)?
 * Put the full https:// URL in `src` instead.
 */
export const introVideo = {
  /** sound level once it's on: 0 = silent, 1 = full (0.8 = 80%) */
  volume: 0.8,
  /** required — MP4 (H.264 video + AAC audio), 16:9, e.g. 1920×1080; plays in every browser */
  src: "/videos/apex-demo.mp4",
  /** optional — the same video as WebM (AV1 + Opus): much smaller, used by browsers that support it */
  webm: "/videos/apex-demo.webm",
  /** optional — picture shown before playing (JPG, same size as the video) */
  poster: "/videos/apex-demo-poster.jpg",
  /** optional — subtitles per language (WebVTT .vtt files) */
  captions: {
    en: "/videos/apex-demo.en.vtt",
    ar: "/videos/apex-demo.ar.vtt",
  },
} as const;
