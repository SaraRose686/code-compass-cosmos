# Code // Compass // Cosmos : _BU MET CS 601 Term Project Portfolio_

**Live Deployment:** [https://sararose686.github.io/code-compass-cosmos/](https://sararose686.github.io/code-compass-cosmos/)

**Code // Compass // Cosmos** is a multi-sector, WCAG-accessible interactive engineering and astronomy portfolio built from scratch with React 19, TypeScript, React Router, Vite, semantic HTML5, and pure CSS Modules. Designed around an orbital HUD aesthetic on a custom 13-column prime grid, the application bridges twenty years of software engineering evolution (`2006 C++ CLI → 2026 TypeScript`) with amateur astronomy, dark-sky navigation, and live NASA telemetry.

## Project Purpose & Term Project Context

The objective of this term project is to design and engineer a responsive, accessible, data-driven Single-Page Application (SPA) without relying on external CSS frameworks. The portfolio demonstrates:

- **Framework-Free Design System:** Custom CSS design tokens (`--bg-void`, `--accent-nebula`, `--accent-celestial`, `--accent-aurora`, `--accent-starlight`), corner-bracket HUD framing, and an asymmetric 13-column desktop grid built purely with CSS Grid and CSS Modules.
- **Strict Separation of Concerns:** Static domain content (`src/data/*.json`), TypeScript interface contracts (`src/types/*.ts`), mathematical and API utilities (`src/utils/*.ts`), reusable UI primitives (`src/components/ui/`), and feature-specific components (`src/components/<sector>/`) are cleanly decoupled.
- **Browser & External REST APIs:** Integrates live NASA Astronomy Picture of the Day (APOD) data, `localStorage` persistence, the HTML5 Geolocation API with Haversine spherical trigonometry, and accessible interactive SVG graphics.
- **Framework-Free Design System:** Custom CSS design tokens (`--bg-void`, `--accent-nebula`, `--accent-celestial`, `--accent-aurora`, `--accent-starlight`), corner-bracket HUD framing, an ambient multi-layered starfield backdrop (`StarfieldBackdrop.tsx`) with `prefers-reduced-motion` support, and an asymmetric 13-column desktop grid built purely with CSS Grid and CSS Modules[cite: 3, 4].

## Sector Overview & Custom Functionality

### 1. `01 Core` — Mission Deck (`src/pages/Home.tsx`)

- **Orbital Hero & Sector Launchpad:** Introduces the portfolio with quick-jump navigation (`Start at Code Journey`, `Jump to Dark-Sky Compass`) and floating HUD preview cards summarizing each primary domain.
- **Interactive Telemetry Highlights:** Surfaces live career span metrics (`2006 C++ CLI → 2026 TypeScript`), dark-sky observatory coordinates, and a direct gateway (`Explore Vault →`) into the NASA APOD archive.

### 2. `02 Code` — Software Engineering Timeline (`src/pages/CodeJourney.tsx`)

- **Era Comparison Matrix (`EraComparisonCard.tsx`):** Contrasts foundational software eras (`Early CLI & Desktop`, `Enterprise Full-Stack`, `Modern Typed Web`) across tooling, architectural patterns, and quality practices.
- **Filterable Milestone Log (`MilestoneCard.tsx`):** Interactive era filter controls (`All Eras`, `Foundations`, `Industry`, `Grad School`) dynamically filter 9 engineering and Boston University MET milestones (`MET CS 622`, `MET CS 673`, `MET CS 601`), displaying architectural notes and technology stack badges.

### 3. `03 Compass` — Dark-Sky Navigation & Azimuthal HUD (`src/pages/CompassLog.tsx`)

- **Live Geolocation & Haversine Calculator (`src/utils/geoMath.ts`):** Requests user coordinates via `navigator.geolocation` (with a graceful fallback to Northern California reference coordinates `38.54° N, 121.24° W`) and calculates great-circle distance (in miles) and initial compass bearing (`0°–360°` plus 16-point cardinal direction) to International Dark Sky Parks.
- **Interactive Azimuthal Compass Dial (`CompassDial.tsx`):** Custom SVG compass rose with animated needle rotation, degree ticks, and target bearing lock.
- **Dark-Sky Sanctuary Cards (`SanctuaryCard.tsx`):** Displays Bortle Dark-Sky Scale ratings, peak viewing seasons, target deep-sky objects, and interactive **Lock Bearing** buttons that orient the compass dial toward the selected site.

### 4. `04 Cosmos` — NASA APOD Spotlight & 9-Slot Vault (`src/pages/CosmosVault.tsx`)

- **Live NASA APOD Integration (`src/utils/nasaApod.ts`):** Fetches daily astronomy imagery and explanations via NASA's WordPress REST endpoint (`science.nasa.gov/wp-json/wp/v2/apod-basic/{YYMMDD}/`), formatting dates into `YYMMDD` route slugs, parsing HTML safely via `DOMParser`, and falling back to curated local archive entries (`src/data/cosmos.json`) when offline or when a date lacks an entry.
- **Interactive Date & Random Discovery Controls (`ApodSpotlight.tsx`):** Supports loading the latest APOD, querying any historical date since June 16, 1995, or triggering a **Random Deep-Sky Jump**.
- **Persistent 9-Slot `localStorage` Vault (`SavedApodCard.tsx`):** Allows visitors to pin favorite APOD discoveries into a staggered `2 × 1 × 2 × 1` asymmetric grid persisted across browser sessions in `localStorage`.

### 5. `05 Constellations` — Interactive Northern Hemisphere Star Chart (`src/pages/ConstellationMap.tsx`)

- **Accessible SVG Star Map (`ConstellationCanvas.tsx`):** Renders six Northern Hemisphere constellations (_Orion_, _Ursa Major_, _Cassiopeia_, _Cygnus_, _Lyra_, _Scorpius_) with coordinate grid lines, toggleable asterism connection lines, and alpha/brightest star labels (_Betelgeuse_, _Rigel_, _Alioth_, _Schedar_, etc.) on the active selection.
- **Keyboard & Pointer Selection:** Every constellation group is implemented as an interactive `<g role="button" tabIndex={0}>` supporting mouse clicks as well as `Enter` and `Space` activation.
- **Seasonal Field Guide (`ConstellationCard.tsx`):** Filterable by visibility season (`All Seasons`, `Winter`, `Spring`, `Summer`, `Autumn`) with spectral classifications, Messier/NGC deep-sky targets, star-hopping cues, and chart synchronization.

### 6. `06 Comms` — Subspace Contact Terminal (`src/pages/Contact.tsx` & `src/utils/validation.ts`)

- **Real-Time Validated Form (`validateContactForm`):** Controlled inputs for Name/Callsign (`2+` chars), Return Email, Transmission Channel (`contact.json`), and Message Payload (`15+` chars) backed by pure validation logic in `src/utils/validation.ts`, with blur/submit triggers, `aria-invalid` / `aria-describedby` error bindings, and accessible confirmation feedback[cite: 5].
- **Live Signal Diagnostics HUD:** Real-time checklist sidebar reflecting field readiness (`0 / 4` to `4 / 4 READY`) alongside centralized external links (`GitHub` and `LinkedIn`) driven by `src/data/contact.json`.

### 7. Design System Sandbox & 404 Route (`StyleGuide.tsx` & `NotFound.tsx`)

- **Design System (`/style-guide`):** Live token and primitive showcase documenting color palettes, typography scales, `Card` tones, `Badge` variants, `Button` states, and the reusable `<Sep />` divider primitive.
- **Uncharted Sector Fallback (`NotFound.tsx`):** Custom 404 recovery view guiding users back to the `01 Core` Mission Deck.

## Applied Technologies

- **React 19:** Functional components, `useState`, `useEffect`, `useMemo`, and unidirectional typed data flow.
- **React Router (`react-router-dom`):** Client-side SPA routing via `<HashRouter>` (for seamless GitHub Pages deep-link and refresh compatibility), `<Routes>`, `<Route>`, `<NavLink>`, and `<ScrollToTop />`.
- **TypeScript:** Strict interface contracts (`src/types/*.ts`), type-only imports (`import type`), and compile-time type checking (`tsc -b`).
- **Vite:** Fast HMR development server and static production bundling configured with `base: '/code-compass-cosmos/'`.
- **Semantic HTML5 & CSS Modules:** Landmarks (`<header>`, `<main>`, `<nav>`, `<section>`, `<aside>`, `<footer>`), ARIA live regions, `:focus-visible` keyboard rings, custom properties (`:root`), and scoped `*.module.css` stylesheets.

## File Structure, Components & Responsibilities

```text
code-compass-cosmos/
├── index.html                        # Root HTML5 shell, Google Fonts, and metadata
├── package.json                      # Dependencies and scripts (dev, build, preview, deploy)
├── tsconfig.json / tsconfig.*.json   # Strict TypeScript compiler configurations
├── vite.config.ts                    # Vite config with GitHub Pages base path
├── src/
│   ├── main.tsx                      # React DOM entry point mounting <App /> inside <HashRouter>
│   ├── App.tsx                       # Root route configuration and persistent <AppShell /> layout
│   ├── styles/                       # Global CSS variables, reset, typography, and 13-col grid tokens
│   ├── types/                        # TypeScript interfaces (code, compass, constellations, contact, cosmos, ui)
│   ├── data/                         # Structured JSON datasets (navigation, pageHeaders, milestones, sanctuaries, constellations, cosmos, contact)
│   ├── utils/
│   │   ├── geoMath.ts                # Haversine great-circle distance & compass bearing math
│   │   ├── nasaApod.ts               # NASA /apod-basic/{YYMMDD}/ fetcher, HTML sanitizer & fallback handler
│   │   └── validation.ts             # Client-side validation logic for the Comms Sector
│   ├── components/
│   │   ├── codeJourney/              # EraComparisonCard, MilestoneCard
│   │   ├── compass/                  # CompassDial, SanctuaryCard
│   │   ├── constellations/           # ConstellationCanvas (interactive SVG), ConstellationCard
│   │   ├── cosmos/                   # ApodSpotlight, SavedApodCard
│   │   ├── layout/
│   │   │   ├── AppShell.tsx          # Outer structural wrapper (<Header />, <main>, <Footer />)
│   │   │   ├── Header.tsx            # Primary navigation bar with sector numbers and active indicators
│   │   │   ├── Footer.tsx            # Telemetry footer pulling external links from contact.json
│   │   │   └── ScrollToTop.tsx       # Resets viewport scroll position on route changes
│   │   ├── ui/
│   │   │   ├── Badge.tsx             # Monospace status and sector tag pill
│   │   │   ├── Button.tsx            # Polymorphic action button and React Router <Link> wrapper
│   │   │   ├── Card.tsx              # HUD-framed container with corner brackets, tone, and float drift
│   │   │   ├── PageHeader.tsx        # Standardized sector eyebrow, title, and subtitle header
│   │   │   ├── Sep.tsx               # Accessible decorative separator defaulting to "//"
│   │   │   └── StarfieldBackdrop.tsx # Decorative multi-layered starfield and nebula ambient background
│   └── pages/
│       ├── Home.tsx                  # 01 Core: Mission Deck landing view
│       ├── CodeJourney.tsx           # 02 Code: Engineering timeline & era filter
│       ├── CompassLog.tsx            # 03 Compass: Geolocation & dark-sky sanctuary explorer
│       ├── CosmosVault.tsx           # 04 Cosmos: Live NASA APOD & 9-slot localStorage vault
│       ├── ConstellationMap.tsx      # 05 Constellations: Interactive star chart & field guide
│       ├── Contact.tsx               # 06 Comms: Real-time validated contact terminal
│       ├── StyleGuide.tsx            # Design system token & primitive sandbox
│       └── NotFound.tsx              # Custom 404 fallback route view
└── README.md                         # Project documentation, setup, and verification guide
```

## Installation & Local Development

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Local Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal (default: `http://localhost:5173/code-compass-cosmos/`) to explore the app with Hot Module Replacement.

### 3. Type-Check & Build for Production

```bash
npm run build
```

Runs `tsc -b` followed by `vite build`, compiling the TypeScript and CSS Modules into the static `dist/` directory.

## Testing & Verification Checklist

- **Routing & Refresh Persistence:** Navigate across all six sectors (`01 Core` through `06 Comms`), `/style-guide`, and an invalid hash route (`/#/unknown`) on GitHub Pages to verify clean rendering and `NotFound` recovery without server 404s.
- **NASA APOD & Vault Persistence:** Load today's APOD, pick a custom historical date, trigger **Random Deep-Sky Jump**, pin items to the 9-slot vault, and refresh the page to confirm `localStorage` persistence.
- **Geolocation & Compass Bearing:** Test both granted browser geolocation and fallback coordinates; click **Lock Bearing** on multiple Dark-Sky Sanctuaries to verify needle rotation and Haversine mileage updates.
- **Keyboard Accessibility & Focus States:** Navigate the header, interactive SVG constellations (`Enter`/`Space`), date controls, and contact form using only the keyboard (`Tab` / `Shift+Tab`) to confirm visible `:focus-visible` indicators and screen-reader announcements.
- **Responsive Viewports:** Verify clean grid reflow from desktop (`1440px`, 13-column asymmetric layout) down to tablet (`768px`) and mobile (`375px`) without horizontal scrolling.

## Acknowledgments & AI Usage Disclosure

- **Author Contributions:** All architectural direction, visual design tokens, 13-column wireframe layouts, domain content (`src/data/*.json`), core page implementations (`Home.tsx`, `Contact.tsx`), and manual accessibility/deployment verification were authored by **Sara Orion** for **Boston University MET CS 601 (Front-End Web Development)**.
- **AI Collaboration Disclosure:** Google Gemini was utilized as a collaborative development tool during this project to assist with initial TypeScript interface scaffolding, CSS Grid module boilerplate, NASA `/apod-basic/` slug routing integration, SVG star-chart coordinate rendering, and documentation drafting. Every file header includes an explicit attribution block documenting its origin.
