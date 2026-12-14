# kavindu116.github.io — v2

Portfolio built with **React 19 + Vite + Framer Motion + Lenis**.

## Run locally

```bash
npm install
npm run dev
```

## Edit content

Everything you'd normally change lives in `src/data.js`: name, roles, about text, tech stack, projects (highlights, stack, links) and education.

Add these to `public/`:

- `profile.jpg` — your photo (falls back to a "KL" tile if missing)
- `cv.pdf` — your CV (used by the nav button and the contact section)

## Deploy to GitHub Pages

1. Push this project to the `main` branch of the `kavindu116.github.io` repo (replace the old single HTML file).
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`, builds the site and publishes `dist/`.

## What's animated

| Section | Animation |
|---|---|
| Loader | Terminal "boot" lines, then a wipe reveal |
| Hero | Live canvas network: drifting service nodes, packets travelling along links, nodes push away from the cursor |
| Hero | Name rises letter by letter, rotating role line, live log panel streaming API/lock/Kafka events |
| Hero | Parallax + fade as you scroll away |
| Tech stack | Infinite marquee that tilts with scroll |
| About | Text lights up word by word as you scroll; photo wipes in |
| Projects | Sticky stacking cards that shrink as the next one slides over, cursor spotlight on each card |
| Education | Timeline line draws itself with scroll |
| Contact | Headline rises word by word, magnetic "Say hello" button, click-to-copy email |
| Global | Smooth scroll, cursor glow, scroll progress bar in the nav |

All motion respects the OS "reduce motion" setting.

## Structure

```
src/
  data.js              ← content
  App.jsx              ← page + smooth scroll
  styles.css           ← all styles
  components/
    Loader, Cursor, Nav, Hero, NetworkCanvas, LiveLog,
    Marquee, About, Projects, Education, Contact
```
