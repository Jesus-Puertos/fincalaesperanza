import type { APIRoute } from 'astro';
import { docs, mdDe, presentacion } from '../data/texto';
import { contacto } from '../data/site';

// Índice para asistentes de IA (formato llmstxt.org): resumen corto y enlaces a cada página en texto.
export const GET: APIRoute = ({ site }) => {
  const base = site!.toString().replace(/\/$/, '');
  const md = `# ${contacto.nombre}

${presentacion}

## Páginas

${docs.map((d) => `- [${d.titulo}](${base}${mdDe(d.ruta)}): ${d.resumen}`).join('\n')}

## Datos

- [Catálogo en JSON](${base}/catalogo.json): precios, capacidades, horarios y edades en formato estructurado
- [Todo en un archivo](${base}/llms-full.txt): el contenido completo del sitio en texto
`;
  return new Response(md, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
