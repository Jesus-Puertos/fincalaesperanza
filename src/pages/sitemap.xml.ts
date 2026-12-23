import type { APIRoute } from 'astro';
import { ACTUALIZADO, cabanas, rutas, tours } from '../data/site';

// lastmod usa la fecha real del último cambio (ACTUALIZADO), no la de compilación:
// Google deja de hacerle caso si cambia sin que cambie el contenido.
const paginas: { path: string; img?: string }[] = [
  { path: '/', img: '/og.jpg' },
  { path: rutas.tours, img: '/og/tours.jpg' },
  ...tours.map((t) => ({ path: rutas.tour(t.slug), img: `/og/tour-${t.slug}.jpg` })),
  { path: rutas.cabanas, img: '/og/cabanas.jpg' },
  ...cabanas.map((c) => ({ path: rutas.cabana(c.id), img: `/og/cabana-${c.id}.jpg` })),
  { path: rutas.llegar, img: '/og/como-llegar.jpg' },
  { path: rutas.guia, img: '/og/guia.jpg' },
  { path: rutas.preguntas, img: '/og/preguntas.jpg' },
  { path: rutas.historia, img: '/og/historia.jpg' },
  { path: rutas.aviso },
];

export const GET: APIRoute = ({ site }) => {
  const u = (r: string) => new URL(r, site).toString();
  const urls = paginas
    .map((p) => `  <url>
    <loc>${u(p.path)}</loc>
    <lastmod>${ACTUALIZADO}</lastmod>${p.img ? `\n    <image:image><image:loc>${u(p.img)}</image:loc></image:image>` : ''}
  </url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
