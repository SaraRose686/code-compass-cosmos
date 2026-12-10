// src/main.tsx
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
