# Foto del SEO antes del rediseño

Tomada el 1 de enero de 2027 sobre `main` (`311be1f`), con las 26 URLs del sitemap. Sustituye a la del 26 de diciembre, anterior a quitar las páginas de ciudad.

- `estatico.json`: lo que hay en el HTML sin ejecutar JavaScript. Es la referencia de `npm run seo:compare`.
- `renderizado.json`: la foto del 26 de diciembre en el navegador, con H2, enlaces y palabras reales de cada página.

## Comparar

```
npm run build
npm run seo:compare
```

Falla si una página desaparece, sale del sitemap, cambia de canonical, pierde enlaces internos o datos estructurados, o no tiene un único H1. Los cambios de title y H1 solo se listan para revisarlos, porque el copy va a cambiar.

No ejecutes `npm run seo:save` en la rama del rediseño: borraría la referencia.

## Velocidad móvil

Lighthouse 12 sobre el build local (`vite preview`), no sobre la web publicada. Sirve para comparar midiendo igual al final.

| Página | Rendimiento | LCP | CLS | TBT |
|---|---|---|---|---|
| / | 88 | 3,4 s | 0,087 | 20 ms |
| /servicios/seo/ | 90 | 3,1 s | 0,087 | 20 ms |
| /diseno-web/madrid/ | 87 | 3,5 s | 0,087 | 20 ms |
