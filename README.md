# Peno Website

Official website for [Peno](../peno) — an AI coding workspace for macOS that puts Claude Code,
Codex, Pi and more in one app, with sessions that keep running after you close the window and
remote control from your phone.

Built with Astro 7 as a static single-page site. No UI or CSS framework — the design uses the
Peno logo palette: warm charcoal `#332F2B`, cream `#FFF9EE`, and orange `#FE8006`, with
self-hosted Inter Tight (display), Inter (body) and JetBrains Mono (labels) in `public/fonts/`.

## Commands

Run from this directory:

| Command                     | Action                                     |
| :-------------------------- | :----------------------------------------- |
| `bun install`               | Install dependencies                       |
| `bun dev`                   | Start the dev server at `localhost:4321`  |
| `astro dev --background`    | Start the dev server in background mode    |
| `astro dev status` / `stop` | Inspect or stop the background dev server  |
| `bun build`                 | Build the production site to `./dist/`     |
| `bun preview`               | Preview the production build locally       |

## Structure

```text
/
├── public/
│   └── logo.png                 # Peno app icon / favicon
├── src/
│   ├── consts.ts                # Shared links (GitHub repo and Releases URL)
│   ├── components/
│   │   ├── Nav.astro
│   │   ├── Hero.astro           # Hero copy + agent marquee
│   │   ├── AppMockup.astro      # CSS-built desktop workspace mockup
│   │   ├── Pillars.astro        # Three product promises
│   │   ├── FeatureBento.astro   # Feature grid with mini product UIs
│   │   ├── Privacy.astro        # User-facing privacy and trust section
│   │   ├── MobileSection.astro  # Mobile remote control + phone mockup
│   │   ├── Download.astro       # Download steps, release card and roadmap
│   │   ├── Footer.astro
│   │   ├── Logo.astro
│   │   └── Icon.astro
│   ├── layouts/Layout.astro     # Head, fonts, scroll reveal script
│   ├── pages/index.astro        # Page composition
│   └── styles/global.css        # Brand tokens, buttons, shared layout
└── package.json
```

The site speaks to end users, not Peno contributors: keep copy focused on outcomes and avoid
internal architecture terms. The GitHub repository link is `REPO_URL`, macOS download buttons
point to `RELEASES_URL`, and the Android APK link is `ANDROID_APK_URL` in `src/consts.ts`.
