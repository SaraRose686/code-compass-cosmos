// src/App.tsx
import { useState } from 'react';
import { AppShell } from './components/layout/AppShell';
import { Card, PageHeader } from './components/ui';
import type { RouteId } from './types/navigation';
import Home from './pages/Home';
import Contact from './pages/Contact';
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
