# harsh-pant.vercel.app

My portfolio site: a single page in the same viewfinder style and lavender/lime palette as my [GitHub profile](https://github.com/crockrocks).

**Live:** https://harsh-pant.vercel.app

## What's on it

- **Daily frame.** The hero shows the frame from [crockrocks/crockrocks](https://github.com/crockrocks/crockrocks), redrawn every morning by a GitHub Action: RF-DETR detects objects in Wikimedia's picture of the day, and Qwen3-VL 2B (llama.cpp on the CI runner) captions it and grades the caption. The site fetches the SVG at load time, reads the frame's date from it, and labels it "paused" if the Action hasn't run for more than a day.
- **Work.** Roles and the kind of work, at role level.
- **Projects.** Each one drawn as a system diagram, in the same style as the GitHub profile (`public/diagrams/`, drawn with `scripts/cards.py` from the profile repo).
- **Contact.** A form that posts to [FormSubmit](https://formsubmit.co), plus email and links.

## Architecture

A static single-page app. Everything live on it is fetched by the visitor's browser.

```mermaid
flowchart TB
  subgraph BUILD["Daily, in GitHub Actions"]
    FRAME["Profile repo redraws<br/>the daily frame"]
  end
  RAW["raw.githubusercontent.com<br/>frame SVG"]
  VERCEL["Vercel<br/>static React build"]
  BROWSER["Visitor's browser"]
  MAIL["FormSubmit<br/>contact form"]
  subgraph PC["My PC, only when switched on"]
    FUNNEL["Tailscale Funnel"] --> GATE["nginx gateway"]
    GATE --> WSB["WSmartBuy"]
    GATE --> IA["InterviewAssist"]
  end

  FRAME --> RAW
  VERCEL -->|page| BROWSER
  RAW -->|"today's frame"| BROWSER
  BROWSER -->|message| MAIL
  BROWSER -->|"health check, then demo link"| FUNNEL
```

Each live project asks its demo's health endpoint first. It shows "live demo" only if that answers, and "demo is off" otherwise, so the site never links to a dead page.

## Stack

React 18, Vite 6, Tailwind CSS 3 and Framer Motion. Static build, deployed on Vercel from `main`.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Editing

- All text lives in `src/content.js`; components only handle layout.
- Colours are in `tailwind.config.mjs` and match `THEMES` in the profile repo's `scripts/frame.py`.
- `public/og.png` is the link-preview image. Regenerate it with `python scripts/og_image.py` (needs Pillow and the Consolas fonts that ship with Windows).
