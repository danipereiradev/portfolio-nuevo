import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import { prefersEnglish } from './redesign/prefs';
import './index.css';

const root = document.getElementById('root')!;

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// El HTML del build está en español. Con inglés guardado no coincidiría, así
// que se pinta desde cero. El tema solo cambia una clase en <html>.
if (root.firstElementChild && !prefersEnglish()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
