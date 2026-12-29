# Peno Website

Official website for [Peno](../peno) — an AI coding workspace for macOS that puts Claude Code,
Codex, Pi and more in one app, with sessions that keep running after you close the window and
remote control from your phone.

Built with Astro 7 as a static single-page site. No UI or CSS framework — the design follows the
V2 app design ("Signal"): the Peno logo palette of charcoal `#312F2C`, ivory `#FFF9EF` and signal
orange `#FF8001`, set on a warm haze canvas `#F9F4EB` with fine hairline borders, tinted
selections and matching light/dark app surfaces. Typography is self-hosted Inter Tight (display),
Inter (body) and JetBrains Mono (labels) in `public/fonts/`. UI icons come from
[Lucide](https://lucide.dev) (`@lucide/astro`) and the GitHub mark from
[Simple Icons](https://simpleicons.org) — no hand-drawn SVG paths.

The site is available in 11 languages, matching the Orca language list: English (`/`),
Simplified Chinese (`/zh/`), Traditional Chinese (`/zh-tw/`), Korean (`/ko/`), Japanese (`/ja/`),
Spanish (`/es/`), French (`/fr/`), Brazilian Portuguese (`/pt-br/`), Russian (`/ru/`),
Turkish (`/tr/`) and German (`/de/`). Every page has a language switcher, localized metadata
and `hreflang` alternates.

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
| `bun run check`             | Astro + TypeScript diagnostics             |
| `bun run check:links`       | Verify internal links and anchors in dist  |

## Structure

```text
/
├── public/
│   ├── logo.png                 # Peno app icon source (1024×1024)
│   ├── favicon.ico              # 16/32/48 favicon
│   ├── favicon-32x32.png / favicon-48x48.png / apple-touch-icon.png
│   ├── icon-192.png / icon-512.png / site.webmanifest
│   ├── og.png                   # 1200×630 social share cards (one per locale)
│   ├── og-<locale>.png
│   ├── fonts/                   # Self-hosted Inter Tight, Inter, JetBrains Mono (latin / latin-ext / cyrillic)
│   ├── video/                   # 45s promo film (1080p + 720p faststart MP4) + WebP poster
│   └── mockups/                 # V2 product screens (WebP, light + dark) for the showcase
├── src/
│   ├── consts.ts                # Download links (macOS, Windows, Android, iOS TestFlight)
│   ├── changelog.ts             # Release notes data for the changelog page
│   ├── i18n/
│   │   ├── index.ts             # Locales, locale metadata, dictionaries and shared agent list
│   │   ├── en.ts                # English copy — source of truth for the Dictionary type
│   │   ├── zh.ts / zh-tw.ts / ko.ts / ja.ts / es.ts / fr.ts / pt-br.ts / ru.ts / tr.ts / de.ts
│   │   └── ...                  # Each locale is typed against Dictionary, so missing keys fail at build
│   ├── legal.ts                 # Privacy policy + support copy types and path helpers
│   ├── legal/
│   │   ├── en.ts                # Privacy policy + support copy per locale
│   │   ├── zh.ts / zh-tw.ts / ...
│   │   └── de.ts
│   ├── assets/agents/           # Provider marks copied from peno-provider-icons
│   ├── components/              # All copy comes from the locale dictionary
│   │   ├── Nav.astro            # Sticky glass nav, scrollspy, mobile menu, language switcher
│   │   ├── Hero.astro           # Hero copy, CTA buttons, agent marquee
│   │   ├── Showcase.astro       # Interactive product tour: desktop + phone, screens, light/dark
│   │   ├── Film.astro           # Click-to-play promo film with poster and chapter captions
│   │   ├── Pillars.astro        # Three product promises with V2-style mini visuals
│   │   ├── FeatureBento.astro   # Feature grid with mini product UIs + approval demo
│   │   ├── Privacy.astro        # User-facing privacy and trust section
│   │   ├── MobileSection.astro  # Phone remote control + switchable phone screens
│   │   ├── Download.astro       # Download steps, release card and roadmap
│   │   ├── Footer.astro
│   │   ├── Logo.astro
│   │   ├── PrivacyPolicy.astro  # Shared privacy policy page body
│   │   ├── SupportPage.astro    # Shared support page body (email, GitHub, FAQ)
│   │   ├── ChangelogPage.astro  # Release changelog page body
│   │   ├── AgentIcon.astro       # Monochrome provider marks (currentColor)
│   │   └── Icon.astro            # Lucide + Simple Icons wrapper
│   ├── layouts/
│   │   ├── Layout.astro         # Head, meta, hreflang, JSON-LD, fonts, scroll reveal
│   │   ├── Site.astro           # Shared page shell for every locale
│   │   └── Legal.astro          # Simplified header/footer shell for legal pages
│   ├── pages/
│   │   ├── index.astro           # English homepage (/)
│   │   ├── privacy.astro         # English privacy policy (/privacy/)
│   │   ├── support.astro         # English support page (/support/)
│   │   ├── changelog.astro       # English changelog page (/changelog/)
│   │   ├── [locale]/
│   │   │   ├── index.astro       # All non-default locale homepages
│   │   │   ├── privacy.astro     # All non-default locale privacy policies
│   │   │   └── support.astro     # All non-default locale support pages
│   │   ├── robots.txt.ts         # robots.txt endpoint
│   │   └── 404.astro             # Custom noindex 404 page
│   └── styles/global.css        # V2 design tokens, buttons, shared layout, fonts
├── scripts/check-links.mjs      # Internal link + anchor checker for dist/
├── .github/workflows/ci.yml     # Type check, build and link check on push/PR
└── package.json
```

The site speaks to end users, not Peno contributors: keep copy focused on outcomes and avoid
internal architecture terms. The GitHub repository link is `REPO_URL`, macOS download buttons
point to the platform download links (`MACOS_ARM64_URL`, `MACOS_X64_URL`, `WINDOWS_X64_URL`,
`LINUX_X64_URL`), `ANDROID_APK_URL` (the latest independent `android-v*` release) and
`IOS_TESTFLIGHT_URL` in `src/consts.ts`.

To add or change copy, edit the `en` dictionary in `src/i18n/en.ts` first; every other locale is
typed against the same `Dictionary`, so missing or extra keys fail at build time. Add a new locale
by adding its dictionary and legal copy, registering it in `src/i18n/index.ts`, `src/legal.ts`,
`astro.config.mjs` and adding its `public/og-<locale>.png` share card. Product screenshots and the
small sample data inside the mini mockups stay in English to match the real app UI.

Agent marks in the marquee, download steps, bento mockups and footer are the same SVG assets
shipped by the apps (`../peno/apps/peno-provider-icons/assets`) copied into `src/assets/agents/`
and rendered through `AgentIcon.astro` so they follow the surrounding text color.

Motion follows the design handoff: 120 ms hover washes, 180 ms crossfades, no looping motion
unless it carries state, and every animation is disabled under `prefers-reduced-motion`.

Social sharing uses canonical Open Graph, Twitter card and JSON-LD tags built in
`src/layouts/Layout.astro`, including localized titles, descriptions, `og:locale`, a localized
1200×630 share image (`og.png`, `og-<locale>.png`) and `hreflang` alternates for all 11 locales. The canonical origin is `https://peno.app` (override with the `SITE_URL` environment
variable at build time).

The privacy policy lives at `/privacy/` and the support page at `/support/` (plus a localized
`/<locale>/…` path for every other language), both linked from the footer. The changelog lives
at `/changelog/` and is linked from the footer in every language. `@astrojs/sitemap` generates localized sitemap files with
`hreflang` alternates (`/sitemap-index.xml`), and `/robots.txt` points crawlers at the sitemap.
A custom noindex `404.html` links back to the homepage and support page. Copy for all languages is split under `src/legal/` and re-exported by `src/legal.ts`; the
pages use `Legal.astro` (simplified legal header/footer), `Layout.astro` with `jsonLd={false}`
and their own `hreflang` alternates. The support page lists `hi@peno.app`, GitHub Issues and a
short FAQ with native `<details>` disclosure.
