/** Las fotos de Unsplash se piden al ancho que toca, no siempre a 1600 px. */
export const unsplashSrcSet = (src: string) =>
  src.startsWith('https://images.unsplash.com/') && /([?&])w=\d+/.test(src)
    ? [480, 800, 1200, 1600]
        .map((w) => `${src.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`)
        .join(', ')
    : undefined;
