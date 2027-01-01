/**
 * Versiones por ancho de una foto, para que el móvil no baje la de escritorio.
 * Unsplash las genera al vuelo; las del portfolio tienen versiones `-680.webp` y `-800.webp`.
 */
export const photoSrcSet = (src: string) => {
  if (src.startsWith('https://images.unsplash.com/') && /[?&]w=\d+/.test(src)) {
    return [480, 800, 1200, 1600]
      .map((w) => `${src.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`)
      .join(', ');
  }
  const portfolio = src.match(/^(\/img\/portfolio\/new\/[\w-]+)\.webp$/);
  return portfolio ? `${portfolio[1]}-680.webp 680w, ${portfolio[1]}-800.webp 800w, ${src} 1536w` : undefined;
};
