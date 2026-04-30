# Job Circles

A community-first prototype for low-wage and early-career New Yorkers navigating AI-driven changes at work. Built for the Blue Ridge Labs Founder Fellowship application.

## What it is

Job Circles combines three things:

1. **AI Exposure Assessment** — a 6-step flow that gives workers a plain-English read on how exposed their role is to automation, with a score out of 100
2. **Peer Circles** — small cohorts of people in similar situations, meeting at ShapeShifter Lab in Park Slope and virtually
3. **Pathways** — adjacent roles where existing skills become more valuable, with real skill overlap percentages and NYC wage data

## Setup

### Prerequisites

- Node.js 18+
- Expo CLI: `npm install -g expo`
- Expo Go app on your phone (iOS or Android)

### Install

```bash
cd job-circles
npm install
```

### Run

```bash
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS).

To run in a web browser:

```bash
npx expo start --web
```

### Fonts

The app uses licensed fonts that are bundled in `assets/fonts/`:

- `CircularStd-Book.otf`, `CircularStd-Medium.otf`, `CircularStd-Bold.otf`, `CircularStd-Black.otf`
- `SQMarket-Light.otf`, `SQMarket-Bold.otf`
- Cormorant Garamond is loaded via `@expo-google-fonts/cormorant-garamond`

These are included in the repo. Do not redistribute.

## Project structure

```
app/                        Expo Router screens
  _layout.tsx               Root stack, font loading
  index.tsx                 Welcome screen
  assessment/
    step0.tsx               Language + background (optional)
    step1.tsx               Job title autocomplete
    step1-not-listed.tsx    Role not in list branch
    step2.tsx               Experience length
    step3.tsx               Daily tasks (multi-select)
    step4.tsx               Team change in last year
    step5.tsx               Tools used daily
    results.tsx             Score + exposure bar + next steps
  circles/
    index.tsx               Circles list with filter chips
    [id].tsx                Circle detail
  pathways/
    index.tsx               Pathways list
    [id].tsx                Pathway detail
  office-hours.tsx          ShapeShifter Lab booking modal

src/
  theme/
    colors.ts               All color tokens
    typography.ts           Font families + text styles
  data/
    assessment.ts           Job titles, tasks, tools, score weights
    circles.ts              6 mock circles
    pathways.ts             5 mock pathways
  lib/
    assessment-store.ts     Module-level state for assessment flow
  components/
    Button.tsx              Primary / secondary / ghost variants
    Card.tsx                Surface card with optional accent border
    ProgressBar.tsx         Segmented progress indicator
    SelectOption.tsx        Radio + checkbox option rows
    ScreenHeader.tsx        Back button + optional title/right element

assets/
  fonts/                    Circular Std + SQ Market .otf files
```

## Score calculation

The exposure score (0–100) is calculated from:

1. **Base score by job title** — hardcoded per role based on published AI automation research (45–85 range)
2. **Task modifier** — high-automation tasks (data entry, forms, document review) add up to +15
3. **Team change modifier** — smaller team +8, restructured +5, let go +15, grown −5
4. **Tools modifier** — generic commodity tools add up to +8; specialized/custom software subtracts
5. **Experience modifier** — 5+ years in role −5 (deeper expertise = more protected), <1 year +3

**Zones:**
- 0–44: Lower exposure
- 45–67: Moderate exposure
- 68–100: Higher exposure

## Copy principles

- Never say "displacement" — say "change" or describe specifically what's happening
- Never say "reskilling" — say "learning together" or "what's next"
- Direct, warm, plain English. Short sentences. "You" not "users."
- Not alarmist. Not pitying. Honest.

## Tech stack

Matches Whisper Cue exactly:
- React Native + Expo SDK 54
- TypeScript
- Expo Router v6 (file-based routing)
- No external state management (module-level store pattern)
- No real backend — all data mocked in `src/data/`

## Phase 2 (not built)

- Profile / progress screen
- In-person event calendar for ShapeShifter Lab
- Resource library
