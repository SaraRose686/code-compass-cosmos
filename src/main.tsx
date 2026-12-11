/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Application entry point mounting the root React component into
 *               the DOM and configuring HashRouter for client-side navigation.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';

import App from './App.tsx';

import './styles/constants.css';
import './styles/index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Using HashRouter for GitHub Pages deployment */}
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);
