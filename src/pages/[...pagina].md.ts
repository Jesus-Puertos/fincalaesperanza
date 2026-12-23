import type { APIRoute } from 'astro';
import { aMarkdown, docs, type Doc } from '../data/texto';

export const getStaticPaths = () => docs.map((d) => ({ params: { pagina: d.ruta.replace(/^\/|\/$/g, '') }, props: { d } }));

export const GET: APIRoute<{ d: Doc }> = ({ site, props }) =>
  new Response(aMarkdown(props.d, site!.toString().replace(/\/$/, '')), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
