<p align="center">
  <img src="./public/trendz-logo.svg" alt="Trendz — Build something trendy today." width="100%" />
</p>

<h3 align="center">
  <em>Made with intention. Shipped with speed.</em>
</h3>

<p align="center">
  A brutalist-editorial prompt-to-app studio where you describe an idea in a sentence, watch it come together in a live builder canvas, and remix templates in a click.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-1F1B16?style=for-the-badge&logo=react&logoColor=A9EF29" alt="React 19" />
  <img src="https://img.shields.io/badge/TanStack_Start-1.167-1F1B16?style=for-the-badge&logo=reactquery&logoColor=A9EF29" alt="TanStack Start" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-1F1B16?style=for-the-badge&logo=typescript&logoColor=A9EF29" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-1F1B16?style=for-the-badge&logo=tailwindcss&logoColor=A9EF29" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Vite-8-1F1B16?style=for-the-badge&logo=vite&logoColor=A9EF29" alt="Vite 8" />
</p>

---

## ✦ What is Trendz?

**Trendz** turns short creative briefs into interactive app previews. Designed with a warm paper-and-ink editorial aesthetic paired with electric chartreuse (`#A9EF29`) highlights, Trendz gives makers a playful, focused studio to:

- **Write a brief** — Describe an app in up to 600 characters, choose **Public** or **Private** visibility, or jump in with one-click starter prompts.
- **Watch it build** — Each spark gets its own `/project/$id` workspace with a 6-step animated build log, chat panel for quick tweaks, live sandboxed `<iframe>` preview, and generated code tab.
- **Remix curated templates** — Start from 9 ready-made launchpads across design, wellness, music, AI, and commerce.
- **Browse the community grid** — Public sparks automatically surface on `/community` so makers can explore what's being built.
- **Sign in locally** — Built-in client-side auth and project persistence via `localStorage` so everything runs out of the box with zero backend setup.

---

## ◈ Aesthetic & Design System

Trendz pairs magazine-style serif typography with brutalist offset card stamps:

| Token | Value | Role |
| --- | --- | --- |
| **Paper** | `oklch(0.965 0.012 90)` (`#F6F2E9`) | Warm cream canvas with subtle dot-grid grain |
| **Ink** | `oklch(0.18 0.015 60)` (`#1F1B16`) | Typography, 1.5px borders, hard offset shadows |
| **Lime** | `oklch(0.86 0.22 130)` (`#A9EF29`) | Electric chartreuse highlights, badges & hover states |
| **Display Font** | `Instrument Serif` | Italic editorial headlines & wordmark |
| **Body Font** | `Outfit` | Clean UI copy and cards |
| **Mono Font** | `JetBrains Mono` | Uppercase tracked labels, ticker & CTAs |

---

## ⌘ Pages & Routes

Built with **TanStack Router** file-based routing:

| Route | Description |
| --- | --- |
| `/` | Editorial home with marquee ticker, brief composer, starter prompts, stats strip, recent sparks search, community preview, and template highlights |
| `/project/$id` | Interactive builder workspace with chat log, 6-step build progress, live **Preview** iframe, generated **Code** viewer, rebuild toggle & share link copy |
| `/templates` | Full gallery of 9 remixable templates — click any card to spin up a new project immediately |
| `/community` | Public community grid showcasing sparks published with **Public** visibility |
| `/pricing` | Three-tier pricing page (**Spark** `$0/mo`, **Studio** `$19/mo`, **Crew** `$49/mo`) |
| `/enterprise` | Team-focused overview covering SOC 2 readiness, workspaces, priority builds, and SSO/SCIM |
| `/auth` | Tabbed **Sign in / Sign up** flow (`?mode=signin\|signup`) backed by local browser storage |
| `/about` | Studio story, careers, and contact links |
| `/privacy` | Local-storage privacy disclosure and user data controls |
| `/terms` | Terms of use and remixing guidelines |

---

## ◎ Template Library

Nine built-in templates live in `src/lib/templates.ts`:

| Template | Tag | Summary |
| --- | --- | --- |
| **Neon Portfolio** | Trending | Bold one-page portfolio with motion and grain |
| **Creator Store** | New | Sell digital products with a single share link |
| **Pulse Dashboard** | Popular | Real-time analytics for tiny teams |
| **Loop Journal** | Fresh | Calm daily journal with streaks |
| **Booking Studio** | Pro | Take appointments on autopilot |
| **Lyric Cards** | Indie | Share quotes as gradient cards |
| **Habit Orbit** | Wellness | Track habits as orbiting planets |
| **Recipe Remix** | AI | AI-generated weeknight dinners |
| **Indie Band EPK** | Music | Press kit with bio, tour dates & streaming links |

---

## ◐ Project Structure

```text
trendz-project/
├── public/
│   ├── trendz-logo.svg          # Editorial README hero banner logo
│   └── trendz-mark.svg          # Brutalist square stamp mark & favicon
├── src/
│   ├── components/
│   │   ├── SiteHeader.tsx       # Sticky header, nav, auth menu & mobile drawer
│   │   ├── SiteFooter.tsx       # Editorial footer with links & socials
│   │   ├── TrendzLogo.tsx       # Inline SVG stamp mark + serif wordmark
│   │   └── ui/                  # Radix + Tailwind UI primitives
│   ├── lib/
│   │   ├── auth.tsx             # Local AuthProvider (trendz.auth.v1)
│   │   ├── projects.ts          # Project CRUD in localStorage (trendz.projects.v1)
│   │   ├── templates.ts         # Curated 9-template catalog
│   │   └── utils.ts             # Class name helpers
│   ├── routes/                  # TanStack Start file-based routes
│   ├── router.tsx               # Router configuration
│   ├── server.ts                # SSR server entry
│   └── styles.css               # Tailwind v4 theme, tokens & stamp utilities
├── package.json
└── vite.config.ts
```

---

## ✺ Getting Started

### Prerequisites

- **Node.js** 18+ (or **Bun**)
- **npm** (included with Node.js)

### Run locally

```bash
# 1. Clone the repository
git clone https://github.com/sansar28v-cmyk/Trendz.git
cd Trendz

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open **http://localhost:8080/** in your browser.

### Available scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Start the Vite + TanStack Start dev server |
| `npm run build` | Build for production |
| `npm run build:dev` | Build in development mode |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |
| `npm run format` | Format files with Prettier |

---

## ❖ Privacy & Local Storage

This demo runs 100% in your browser — nothing leaves your device:

- **`trendz.projects.v1`** stores your created sparks (title, prompt, visibility, emoji, gradient hue, timestamp).
- **`trendz.auth.v1`** stores demo user accounts and session state locally.

Clearing your browser's `localStorage` resets everything instantly.

---

<p align="center">
  Crafted with intention · Built and maintained by <strong>Sandeep</strong>
</p>
