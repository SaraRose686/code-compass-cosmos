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

import { Route, Routes } from 'react-router-dom';

import { AppShell, ScrollToTop } from './components/layout/';
import {
  CodeJourney,
  CompassLog,
  ConstellationMap,
  Contact,
  CosmosVault,
  Home,
  NotFound,
  StyleGuide,
} from './pages';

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
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AppShell>
    </>
  );
}
