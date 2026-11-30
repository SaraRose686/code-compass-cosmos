# Code, Compass & Cosmos

A personal portfolio and interactive web application tracing a 20-year journey in software development alongside passions for astronomy, stargazing, and global travel.

## Project Overview

Built with **React**, **TypeScript**, and **pure CSS3 (Flexbox & Grid)**, this multi-page application explores three core themes:

- **Code:** A retrospective contrasting mid-2000s web development and legacy programming tools with modern frontend architecture.
- **Compass:** A travel archive documenting memorable destinations and dark-sky stargazing locations around the world.
- **Cosmos:** Interactive astronomy tools featuring NASA's Astronomy Picture of the Day (APOD) space imagery and a constellation-drawing mini-game.

## Site Architecture (6 Pages)

1. **Home (`Home.tsx`)**  
   Personal biography, project introduction, and quick-navigation cards linking to each major section of the hub.
2. **My Code Journey (`CodeJourney.tsx`)**  
   An interactive "Then vs. Now" comparison matrix highlighting the evolution of web standards over two decades, paired with a filterable archive of undergraduate, legacy workplace, and graduate projects.
3. **Cosmos Vault (`CosmosVault.tsx`)**  
   A daily space gallery powered by the **NASA Astronomy Picture of the Day (APOD) API**, featuring historical date lookups and browser `localStorage` to bookmark favorite celestial images.
4. **Constellation Playground (`ConstellationGame.tsx`)**  
   An interactive "Connect the Stars" mini-game built using the **HTML5 Canvas API**, allowing visitors to trace recognizable constellations and unlock astronomical trivia.
5. **Compass Time-Machine (`CompassLog.tsx`)**  
   A curated travel photo gallery and dark-sky log using the **HTML5 Geolocation API** to calculate distances from the visitor's current location and explore night-sky visibility by location and date.
6. **Contact (`Contact.tsx`)**  
   An accessible, web-based contact form featuring real-time client-side validation and interactive submission feedback.

## Tech Stack & Features

- **Core Framework:** React with TypeScript (`.tsx`) & React Router
- **Styling:** Custom responsive layouts built exclusively with CSS3 Variables, Flexbox, and CSS Grid (zero external CSS frameworks)
- **Web APIs & Data:**
  - NASA APOD REST API
  - HTML5 Canvas 2D Context
  - HTML5 Geolocation API
  - Web Storage API (`localStorage`)

## Local Setup & Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/YOUR-USERNAME/code-compass-cosmos.git
   cd code-compass-cosmos
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment variables (Optional for NASA API):**
   Create a `.env` file in the root directory if using a personal NASA API key (defaults to `DEMO_KEY`):

   ```env
   VITE_NASA_API_KEY=your_api_key_here
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

---

```text
index.html                              <-- Google Fonts (Exo 2, Plus Jakarta Sans, JetBrains Mono)
src/
├── main.tsx                            <-- Loads constants.css before index.css
├── styles/
│   ├── constants.css                   <-- Finalized colors, glows, fonts, fluid type & spacing tokens
│   └── index.css                       <-- Global reset, Exo 2 headings, focus rings & reduced-motion
└── components/
    └── ui/
        ├── StarfieldBackdrop.module.css
        ├── StarfieldBackdrop.tsx       <-- Twinkling stars + nebula/aurora wash
        ├── Badge.module.css
        ├── Badge.tsx                   <-- Aurora, Nebula, Celestial, Starlight & Neutral pills
        ├── Button.module.css
        ├── Button.tsx                  <-- Decoupled variant (primary/secondary/ghost) × tone
        ├── PageHeader.module.css
        ├── PageHeader.tsx              <-- Borderless atmospheric header with nebula halo
        ├── Card.module.css
        ├── Card.tsx                    <-- Translucent glass, medium glow, HUD reticles & Zero-G float
        └── index.ts                    <-- Barrel export for all UI components & types
```
