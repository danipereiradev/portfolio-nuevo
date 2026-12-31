/**
 * Render en servidor para `scripts/prerender-meta.mjs` (solo se usa en el build).
 *
 * El HTML de cada página sale de los mismos componentes que ve el visitante:
 * no hay textos duplicados que mantener aparte. `main.tsx` lo hidrata.
 */
import { StrictMode } from 'react';
import {
  renderToPipeableStream,
  type RenderToPipeableStreamOptions,
} from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.tsx';

export { BLOG_POST_SLUGS, buildBlogPostJsonLd } from './seo/blogSnapshot';

export const renderApp = (
  url: string,
  options: RenderToPipeableStreamOptions,
) =>
  renderToPipeableStream(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    options,
  );
