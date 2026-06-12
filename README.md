# SteadySkies ✈

**Calm tools for nervous flyers** — an English-language web product for people with fear of flying (aviophobia).

A static, dependency-free web app: no build step, no framework, no backend required. It installs as a PWA and the entire site (including the Panic Kit) works **offline in airplane mode**.

## Features

| Feature | Page | What it does |
| --- | --- | --- |
| ✈ Flight Calm Plan | `flight-plan.html` | Enter a flight number (e.g. `BA117`) → a personalized, phase-by-phase reassurance plan; adapts to your fear-type test result, airline, seat, and flight length. Printable. |
| 🌬 Turbulence Outlook + Calm Explainer | `turbulence.html` | Illustrative route bumpiness outlook (clearly labelled as a demo model) plus the educational content that actually retires the fear. |
| 🆘 In-Flight Panic Kit | `panic-kit.html` | A guided 4-step "I'm panicking now" flow (breathe → ground → reframe → release) + quick cards for common spirals. Fully offline via service worker. |
| 🔊 Sounds & Sensations Explainer | `sounds.html` | 25 searchable entries decoding every ding, thunk, whirr, and stomach-drop by flight phase. |
| 📅 21-Day Fearless Flyer Course | `course.html` | Three weeks (Understand → Train → Fly), 15 min/day, progress saved in `localStorage`. |
| 🧭 Fear-Type Test & Report | `quiz.html` | 12 questions → 4 fear archetypes (Control Seeker, Safety Worrier, Space Keeper, Alarm Watcher) with a personalized plan. Other tools read the result. |
| 👨‍✈️ Pilot & Therapist Q&A | `experts.html` | 14 in-depth answers split between an airline captain and a clinical psychologist, plus a question inbox. |
| 🪜 Exposure & VR Training | `exposure.html` | 10-rung graded exposure ladder with before/after anxiety logging, a Web-Audio cabin simulator with a turbulence dial, VR waitlist. |
| 💬 Community | `community.html` | Milestone wall with seeded stories, hearts, and device-local posting (accounts on the roadmap). |
| 🎧 Calm Sounds & Meditation | `relax.html` | White/pink/brown noise + cabin-hum preset synthesized live with Web Audio, breathing pacers (box, 4-7-8, coherent), and 3 timed guided meditations written for flying. |

## Run locally

Any static file server works:

```bash
python3 -m http.server 8080
# → http://localhost:8080
```

(Service worker/offline features require `localhost` or HTTPS.)

## Deploy

Pushes to the configured branches auto-deploy to **GitHub Pages** via `.github/workflows/pages.yml`. All asset paths are relative, so the site works from a sub-path (`/fearoflying/`) or a root domain.

## Architecture notes

- **No dependencies**: hand-written HTML/CSS/JS. `css/styles.css` is the design system; `js/main.js` injects the shared header/footer and registers the service worker.
- **Offline-first**: `sw.js` precaches every page; audio is synthesized (not streamed) so it works mid-flight.
- **Privacy**: no accounts, no tracking; quiz results, course progress, and posts live in the browser's `localStorage`.
- **Honest demo data**: the turbulence outlook is a deterministic seasonal model and is labelled as illustrative in the UI.

## Roadmap

- Live turbulence data (aviation weather APIs) behind the existing outlook UI
- Real community backend + flight-buddy matching
- VR exposure app (Quest) synced with the exposure ladder
- Localization (the product is English-first by design)

## Disclaimer

SteadySkies is an educational self-help tool, not medical care, and does not replace diagnosis or treatment by a licensed clinician.
