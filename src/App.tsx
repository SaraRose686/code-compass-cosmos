/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Root application component managing active view state inside
 *               AppShell (prior to react-router-dom integration).
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import { useState } from 'react';

import type { RouteId } from './types/navigation';

import { AppShell } from './components/layout/AppShell';
import { Card, PageHeader } from './components/ui';
import Contact from './pages/Contact';
import Home from './pages/Home';
import StyleGuide from './pages/StyleGuide';

function ComingSoonPage({ title, sector }: { title: string; sector: string }) {
  return (
    <section aria-labelledby="placeholder-heading">
      <PageHeader
        eyebrow={`SEC // ${sector}`}
        title={title}
        subtitle="Module shell online. Ready for page layout and data wiring."
      />
      <Card tone="celestial">
        <p style={{ margin: 0 }}>
          This sector is docked inside the shared <code>AppShell</code>. Once built, it will mount
          here and connect via <code>react-router-dom</code>.
        </p>
      </Card>
    </section>
  );
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<RouteId>('style-guide');

  const renderPage = () => {
    switch (activeRoute) {
      case 'home':
        return <Home onNavigate={setActiveRoute} />;
      case 'code':
        return <ComingSoonPage title="The Code Journey" sector="02-CODE" />;
      case 'cosmos':
        return <ComingSoonPage title="Cosmos Vault (NASA APOD)" sector="03-COSMOS" />;
      case 'constellations':
        return <ComingSoonPage title="Interactive Star Map" sector="04-STARS" />;
      case 'compass':
        return <ComingSoonPage title="Dark-Sky Compass Finder" sector="05-COMPASS" />;
      case 'contact':
        return <Contact />;
      case 'style-guide':
        return <StyleGuide />;
    }
  };

  return (
    <AppShell activeRoute={activeRoute} onNavigate={setActiveRoute}>
      {renderPage()}
    </AppShell>
  );
}
