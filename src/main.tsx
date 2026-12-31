import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import { hasCustomPrefs } from './redesign/prefs';
import './index.css';

const root = document.getElementById('root')!;

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// El HTML del build está en español y tema oscuro. Con otra preferencia
// guardada no coincidiría, así que se pinta desde cero.
if (root.firstElementChild && !hasCustomPrefs()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
