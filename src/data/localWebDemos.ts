export const LOCAL_WEB_DEMO_BASE = 'https://demo-36web.vercel.app';

export const localWebDemoHref = (sector: string, citySlug: string): string =>
  `${LOCAL_WEB_DEMO_BASE}/${sector}/${citySlug}`;

export const localWebDemoImage = (imageFile: string): string =>
  `/img/local/${imageFile}`;
