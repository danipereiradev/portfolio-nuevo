# Rediseño de 36web

Web de 36web (https://36web.es): React, Vite y Tailwind, publicada en Netlify. El rediseño se hace en la rama `rediseno-2027`. `main` es la web publicada.

## Reglas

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
| Home | `src/redesign/homeContent.ts` y `src/redesign/HomeV2.tsx` |
| Servicios | `src/redesign/services.ts` |
| Ciudades | `src/data/localWebCities.ts` |
| Casos de éxito | `src/redesign/cases.ts` |
| Portfolio | `src/data/portfolioPage.ts` |
| Contacto | `src/redesign/ContactV2.tsx` |
| Blog | `src/blog/posts.tsx` |
| Title y description | `src/seo/pagesMeta.json`; los de ciudad, también en `src/data/localWebCities.ts` |
| Inglés | `src/redesign/i18n/` y los textos `en` dentro de cada componente |

**El HTML estático va aparte.** Google y los buscadores de IA leen el que genera `scripts/prerender-meta.mjs`. Algunos textos de la home y de los servicios están copiados a mano en `src/seo/siteSnapshot.ts`: si cambias uno en React, cámbialo también ahí.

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

Si tocas ciudades, ejecuta también `npm run local-web:similar`.

## Vista previa

Cada push a `rediseno-2027` se publica en https://rediseno-2027--danipereiraweb.netlify.app

En Netlify, todo lo que no es producción sale con `X-Robots-Tag: noindex` y sin analítica en `*.netlify.app`. Los formularios y los enlaces de pago sí son los reales: no completes pagos y marca los envíos como prueba.

## Tareas

Los tickets están en los issues del repositorio, ordenados por día (`D1` a `D7`).
