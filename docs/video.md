# Intro video

The Walkthrough section (under the hero) shows the intro video. Until the file exists it shows a
"coming soon" box — nothing breaks.

## Where to put it

```
public/
└─ videos/
   ├─ apex-demo.mp4            ← required
   ├─ apex-demo-poster.jpg     ← optional: cover picture before playing
   ├─ apex-demo.en.vtt         ← optional: English subtitles
   └─ apex-demo.ar.vtt         ← optional: Arabic subtitles
```

- **Development:** copy the file there and refresh the page.
- **Production:** the file must be there **before** `npm run build` / deploying.
- Names are set in `src/config/media.ts` if you prefer different ones.

## How it plays

- It **plays by itself and loops**, with **no controls** (no bar, no volume button).
- It pauses while it's off screen and continues when the visitor scrolls back.
- **Sound:** browsers don't allow sound on a video that starts by itself. So it starts muted, and the
  sound turns on at **50%** the first time the visitor clicks, taps or presses a key anywhere on the page.
  Change the level with `volume` in `src/config/media.ts` (0 = silent, 1 = full).
- Subtitles in the page language are on by default (if the `.vtt` files exist).
- Same video for both languages.

## Preparing the file

| | Recommended |
| --- | --- |
| Format | MP4 — H.264 video + AAC audio |
| Size | 1920×1080 (16:9; the box is 16:9) |
| Length | 30–90 seconds (it loops) |
| File size | under ~20 MB (it downloads when the page opens) |

Compress with [HandBrake](https://handbrake.fr) (preset "Fast 1080p30", tick "Web Optimized"), or ffmpeg:

```bash
ffmpeg -i input.mov -c:v libx264 -crf 23 -preset slow -c:a aac -b:a 128k -movflags +faststart public/videos/apex-demo.mp4
```

`-movflags +faststart` lets the video start before it fully downloads.

Poster from a frame of the video (at 3 seconds):

```bash
ffmpeg -ss 3 -i public/videos/apex-demo.mp4 -frames:v 1 -q:v 3 public/videos/apex-demo-poster.jpg
```

## Subtitles (WebVTT)

```
WEBVTT

00:00.000 --> 00:04.000
Apex turns your business data into clear answers.

00:04.000 --> 00:08.000
Connect your sales, inventory and payments.
```

Save as UTF-8: `apex-demo.en.vtt` and `apex-demo.ar.vtt`.

## Big file or external hosting

Large videos make the Git repository heavy. If the file is over ~50 MB, host it elsewhere (Cloudinary,
Mux, Bunny, a storage bucket…) and put the full `https://…mp4` URL in `src` in `src/config/media.ts`.
The player works the same. (A YouTube page link won't work in `<video>`; it needs a direct video file URL.)
