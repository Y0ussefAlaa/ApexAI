# Apex — web

Frontend for **Apex**, an AI business agent (graduation project).
Business owners connect their sales, inventory and payments, then ask questions
in English or Arabic and get clear answers and next steps.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · next-intl (English / العربية)

---

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000. It redirects to `/en`; the Arabic page is `/ar`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (also checks TypeScript) |
| `npm run start` | Runs the production build |
| `npm run lint` | ESLint |
| `npm run check:messages` | Checks that `en.json` and `ar.json` have the same keys |

## The intro video

Put your video at **`public/videos/apex-demo.mp4`** and refresh. That's it.
It plays by itself, loops, and has no controls; the sound (80%) turns on at the visitor's first click or tap.
Optional: `apex-demo.webm` (smaller version, replace it together with the MP4), `apex-demo-poster.jpg` (cover picture), `apex-demo.en.vtt` / `apex-demo.ar.vtt` (subtitles).
Details and compression tips: [docs/video.md](docs/video.md).

## Where things are

```
messages/            all visible text (en.json + ar.json)
public/              static files: share images, intro video
src/app/             routes (thin files)
src/components/      generic building blocks (button, section, heading…)
src/features/        product areas: marketing (landing), auth, app-shell, dashboard, agent
src/config/          links, section anchors, data sources, video settings
src/data/            sample numbers used by the landing
src/i18n/            language setup
src/lib/             helpers: cn(), number/money/date formatting
docs/                documentation
```

## Documentation

| | |
| --- | --- |
| [Project structure](docs/project-structure.md) | Every folder and file, one by one |
| [Architecture](docs/architecture.md) | How a request becomes a page; server vs client; data flow |
| [Conventions](docs/conventions.md) | The rules: naming, imports, styling, RTL, accessibility |
| [Styling & tokens](docs/styling-and-tokens.md) | Colors, type scale and utilities from Figma |
| [Translations (i18n)](docs/i18n.md) | Adding text, plurals, numbers, Arabic layout |
| [Recipes](docs/recipes.md) | Step-by-step: add a section, a page, a component… |
| [Intro video](docs/video.md) | Where to put it, formats, captions |
| [Deployment](docs/deployment.md) | Environment variables, Vercel |
| [Roadmap](docs/roadmap.md) | Next phases (data, overview, chat, approvals…) and open questions |
| [دليل بالعربي](docs/ar/README.md) | ملخص بالعربي للهيكل والقواعد ومكان الفيديو |

Design source: Figma file **APEX** (frames "Apex Landing — v2 (EN)", "(AR)", "Mobile" and the Components board).
