/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Root application component configuring client-side routes via
 *               react-router-dom inside the persistent AppShell layout.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';

import { AppShell } from './components/layout/AppShell';
import { Button, Card, PageHeader } from './components/ui';
import CodeJourney from './pages/CodeJourney';
import CompassLog from './pages/CompassLog';
import ConstellationMap from './pages/ConstellationMap';
import Contact from './pages/Contact';
import CosmosVault from './pages/CosmosVault';
import Home from './pages/Home';
import StyleGuide from './pages/StyleGuide';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function NotFoundPage() {
  return (
    <section aria-labelledby="not-found-heading">
      <PageHeader
        eyebrow="ERR // 404"
        eyebrowVariant="starlight"
        title="Sector Coordinates Uncharted"
        subtitle="The requested trajectory does not match any active module in this system."
      />
      <Card tone="nebula">
        <p style={{ marginBottom: '1rem' }}>
          Return to the Core Launchpad to reorient your navigation telemetry.
        </p>
        <Button to="/" variant="primary" tone="aurora">
          Return to Core →
        </Button>
      </Card>
    </section>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />

      <AppShell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/code" element={<CodeJourney />} />
          <Route path="/compass" element={<CompassLog />} />
          <Route path="/cosmos" element={<CosmosVault />} />
          <Route path="/constellations" element={<ConstellationMap />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/style-guide" element={<StyleGuide />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AppShell>
    </>
  );
}
