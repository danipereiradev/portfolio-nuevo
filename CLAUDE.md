# Rediseño de 36web

Web de 36web (https://36web.es): React, Vite y Tailwind, publicada en Netlify. El rediseño se hace en la rama `rediseno-2027`. `main` es la web publicada.

## Reglas

- **Diseño:** toda la web usa el diseño nuevo del 1 de enero de 2027 (clases `hm-`, estilos en `src/home/home.css` y `src/home/pages.css`, piezas comunes en `src/redesign/PageShell.tsx`). Solo `/condiciones-del-proyecto/` y `/pago` siguen con el anterior (`redesign.css`).
- **Copy:** solo la home tiene textos nuevos, a petición de Dani. El resto de páginas sigue estas reglas.
- **No escribas copy.** Los textos los escribe Dani en `copy/`. Colócalos tal cual, sin corregir el estilo, resumir ni completar. Si ves una errata, avisa.
- Si falta un texto, deja el actual y dilo. No inventes textos, cifras, reseñas ni resultados de clientes.
- **No cambies URLs**, canonical, `netlify.toml`, `public/_redirects` ni `netlify/edge-functions`. Si una URL tiene que cambiar, pregunta antes: necesita un 301.
- No quites enlaces internos ni datos estructurados.
- No toques los textos legales, `/condiciones-del-proyecto/` ni nada de `/pago`.
- Trabaja solo en `rediseno-2027`, con commits pequeños. No fusiones en `main` sin que Dani lo pida.
- El repositorio es público: no subas datos de Search Console, de clientes ni claves.

## Dónde vive cada texto

| Texto | Archivo |
|---|---|
| Home | `src/home/content.ts` (español e inglés) |
| Servicios | `src/redesign/services.ts` |
| Precios | `src/redesign/pricing.ts` |
| Equipo y Quiénes somos | `src/redesign/team.ts` y `src/redesign/AboutV2.tsx` |
| Casos de éxito | `src/redesign/cases.ts` |
| Portfolio | `src/data/portfolioPage.ts` |
| Contacto | `src/redesign/ContactV2.tsx` |
| Blog | `src/blog/posts.tsx` |
| Title y description | `src/seo/pagesMeta.json` |
| Inglés | `src/redesign/i18n/` y los textos `en` dentro de cada componente |

**El HTML estático sale de React.** `scripts/prerender-meta.mjs` pinta cada página con sus componentes (`src/entry-server.tsx`), así que el copy solo se cambia en un sitio. Todo lo que tenga que leer Google debe salir en ese primer pintado, sin esperar a `useEffect`.

`src/redesign/` es el diseño en uso. Varias páginas de `src/pages/` y `src/components/` son del anterior: mira en `src/App.tsx` qué componente usa cada ruta antes de editar.

## Colocar el copy

En `copy/`, cada bloque tiene `Ahora:` (texto actual) y `Nuevo:` (el de Dani). Vacío es pendiente, `=` se queda igual y `-` se elimina. Los detalles están en `copy/README.md`.

## Antes de cada commit

```
npm run check
npm run build
npm run seo:compare
```

`npm run check` ya daba un error de ESLint en `src/pages/Home.tsx` antes del rediseño. No añadas otros.

## Vista previa

Cada push a `rediseno-2027` se publica en https://rediseno-2027--danipereiraweb.netlify.app

En Netlify, todo lo que no es producción sale con `X-Robots-Tag: noindex` y sin analítica en `*.netlify.app`. Los formularios y los enlaces de pago sí son los reales: no completes pagos y marca los envíos como prueba.

## Tareas

Los tickets están en los issues del repositorio, ordenados por día (`D1` a `D7`).
