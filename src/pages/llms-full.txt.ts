import type { APIRoute } from 'astro';
import { aMarkdown, docs, presentacion } from '../data/texto';
import { contacto } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const base = site!.toString().replace(/\/$/, '');
  return new Response(`# ${contacto.nombre}\n\n${presentacion}\n\n---\n\n${docs.map((d) => aMarkdown(d, base)).join('\n---\n\n')}`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
