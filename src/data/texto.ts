// Versión en texto (Markdown) de cada página. La usan llms.txt, llms-full.txt y las rutas .md,
// para que asistentes y agentes lean los mismos datos que ve la gente.
import { cuandoIr, datosSierra, eleccion, faqGuia, fuenteInegi, planes, queLlevar } from './guia';
import {
  ACTUALIZADO, MIN_PERSONAS, VIGENCIA_TOURS, amenidades, cabanas, camping, certificacion, contacto, dia, estancia, faq, faqCabana, faqTour,
  gruposFaq, llegada, pagos, pesos, rutas, servicios, tours, type Cabana, type Pregunta, type Tour,
} from './site';

const lista = (xs: string[]) => xs.map((x) => `- ${x}`).join('\n');
const pregs = (xs: Pregunta[], n = '###') => xs.map((f) => `${n} ${f.q}\n\n${f.a}`).join('\n\n');
const tabla = (cab: string[], filas: string[][]) => [cab, cab.map(() => '---'), ...filas].map((f) => `| ${f.join(' | ')} |`).join('\n');

const reservar = `Reservas por WhatsApp o teléfono: +52 ${contacto.telefonoVisible} (https://wa.me/${contacto.telefonoIntl}). Pago: ${pagos
  .map((p) => `${p.pct} % ${p.cuando.toLowerCase()}`)
  .join(', ')}.`;

export type Doc = { ruta: string; titulo: string; resumen: string; cuerpo: (base: string) => string };

const docTour = (t: Tour): Doc => ({
  ruta: rutas.tour(t.slug),
  titulo: `Tour ${t.nombre}${t.alias ? ` (${t.alias})` : ''}`,
  resumen: `${t.tipo}. ${t.opciones.length > 1 ? 'Desde ' : ''}${pesos(t.precio)} por persona, desde ${t.edadMin} años, ${t.duracion}.`,
  cuerpo: () => `${t.frase}

${tabla(['Opción', 'Precio por persona', 'Detalle'], t.opciones.map((o) => [o.nombre, `${pesos(o.precio)} MXN`, o.detalle ?? '']))}

- Vigencia: ${VIGENCIA_TOURS}
- Mínimo: ${MIN_PERSONAS} personas
- Edad mínima: ${t.edadMin} años
- Salida: ${t.salida} del centro de Zongolica
- Regreso: ${t.regreso}
- Duración: ${t.duracion}

## Actividades

${lista(t.actividades)}

## Incluye

${lista(t.incluye)}
${t.nota ? `\n${t.nota}\n` : ''}
${certificacion}

## Preguntas

${pregs(faqTour(t))}`,
});

const docCabana = (c: Cabana): Doc => ({
  ruta: rutas.cabana(c.id),
  titulo: `Cabaña ${c.nombre}`,
  resumen: `${pesos(c.precio)} por noche, cabaña completa, hasta ${c.personas} personas, junto al río.`,
  cuerpo: () => `${c.texto}

${lista(c.espacios.map((e) => `${e.titulo}: ${e.texto}`))}

${c.extra}

## Preguntas

${pregs(faqCabana(c))}`,
});

export const docs: Doc[] = [
  {
    ruta: rutas.tours,
    titulo: 'Tours en Zongolica',
    resumen: `Comparativo de ${tours.length} tours con precio, duración, edad mínima y cuál conviene.`,
    cuerpo: (base) => `${tabla(
      ['Tour', 'Precio por persona', 'Duración', 'Edad mínima', 'Página'],
      tours.map((t) => [t.nombre, `${t.opciones.length > 1 ? 'desde ' : ''}${pesos(t.precio)}`, t.duracion, `${t.edadMin} años`, base + rutas.tour(t.slug)]),
    )}

${VIGENCIA_TOURS}. Mínimo ${MIN_PERSONAS} personas. Todos incluyen transporte desde el centro de Zongolica, guías certificados, accesos y equipo.

## Cuál conviene

${lista(eleccion.map((e) => `${e.si}: ${e.tour.nombre}. ${e.por}`))}

${certificacion}`,
  },
  ...tours.map(docTour),
  {
    ruta: rutas.cabanas,
    titulo: 'Hospedaje en Zongolica: cabañas junto al río',
    resumen: 'Dos cabañas completas: precios, capacidad, camas y qué incluyen.',
    cuerpo: (base) => `${tabla(
      ['Cabaña', 'Precio por noche', 'Capacidad', 'Página'],
      cabanas.map((c) => [c.nombre, pesos(c.precio), `${c.personas} personas`, base + rutas.cabana(c.id)]),
    )}

- En la cabaña: ${amenidades.cabana.join(', ')}.
- En la finca: ${amenidades.finca.join(', ')}.
${lista(estancia.map((e) => `${e.titulo}: ${e.texto}`))}

## Camping, día de finca y eventos

- Camping: ${pesos(camping)} por persona.
- Acceso de día: ${pesos(dia.adulto)} adulto, ${pesos(dia.nino)} niño. ${dia.dias}, ${dia.horario} ${dia.cerrado}.
${lista(servicios.map((s) => `${s.titulo} (con cotización): ${s.texto}`))}`,
  },
  ...cabanas.map(docCabana),
  {
    ruta: rutas.llegar,
    titulo: 'Cómo llegar a Finca La Esperanza',
    resumen: `${llegada.localidad}: rutas desde el centro de Zongolica, Orizaba y Córdoba, traslado y transporte público.`,
    cuerpo: () => `- Lugar: ${llegada.localidad}, C.P. ${contacto.cp}, México
- Coordenadas: ${contacto.lat}, ${contacto.lng}
- Plus Code: ${llegada.plusCode}
- Google Maps: ${contacto.mapa}
- Waze: ${llegada.waze}

## Distancias

${lista(llegada.desde.map((d) => `Desde ${d.lugar}: ${d.km} km, ${d.tiempo}, ${d.via}.`))}

## Ruta desde el parque central de Zongolica

${llegada.pasos.map((p, i) => `${i + 1}. ${p.titulo} (km ${p.km}): ${p.texto}`).join('\n')}

## Consejos

${lista(llegada.consejos.map((c) => `${c.titulo}: ${c.texto}`))}

## Sin auto

- Traslado privado: ${pesos(llegada.traslado.sencillo)} por viaje o ${pesos(llegada.traslado.redondo)} ida y vuelta, no por persona.
- Transporte público: cada hora aproximadamente, de ${llegada.publico.horario}, unos ${pesos(llegada.publico.precio)} por persona.`,
  },
  {
    ruta: rutas.guia,
    titulo: 'Qué hacer en Zongolica, Veracruz',
    resumen: 'Guía con lugares, planes de uno a tres días, clima, qué llevar y presupuesto.',
    cuerpo: () => `${lista(datosSierra.map((d) => `${d.valor} ${d.texto}`))}

Fuente: ${fuenteInegi.nombre} (${fuenteInegi.url}).

## Lugares

${lista(tours.map((t) => `${t.nombre}: ${t.frase}`))}

## Planes

${planes.map((p) => `### ${p.titulo}\n\n${pesos(p.costo)} por persona, ${p.grupo}. ${p.detalle}\n\n${lista(p.pasos.map(([h, x]) => `${h}: ${x}`))}`).join('\n\n')}

## Cuándo ir

${cuandoIr.join('\n\n')}

## Qué llevar

${lista(queLlevar.map(([t, d]) => `${t}: ${d}`))}

## Preguntas

${pregs(faqGuia)}`,
  },
  {
    ruta: rutas.preguntas,
    titulo: 'Preguntas frecuentes',
    resumen: 'Camino, cabañas, tours, mascotas, pagos y cancelaciones.',
    cuerpo: () => Object.entries(gruposFaq).map(([id, t]) => `## ${t}\n\n${pregs(faq.filter((f) => f.grupo === id))}`).join('\n\n'),
  },
];

export const mdDe = (ruta: string) => `${ruta.replace(/\/$/, '')}.md`;
export const aMarkdown = (d: Doc, base: string) => `# ${d.titulo}

> ${d.resumen}

Fuente: ${base}${d.ruta} · ${contacto.nombre}, ${llegada.localidad} · Precios en pesos mexicanos, actualizados el ${ACTUALIZADO}.

${d.cuerpo(base)}

${reservar}
`;

export const presentacion = `> Hospedaje en cabañas junto al río y rutas guiadas de aventura en la sierra de Zongolica, Veracruz, México. Está en ${llegada.localidad}, a ${llegada.desde[0].km} km (${llegada.desde[0].tiempo}) del centro de Zongolica.

También opera como «${contacto.marcaTours}». Es un negocio familiar en la antigua Hacienda de Puente Porras. Precios en pesos mexicanos (MXN), actualizados el ${ACTUALIZADO}. ${reservar}

Datos rápidos:

- Cabañas: ${cabanas.map((c) => `${c.nombre} ${pesos(c.precio)} por noche, hasta ${c.personas} personas`).join('; ')}.
- Tours, por persona: ${tours.map((t) => `${t.nombre} ${pesos(t.precio)}`).join('; ')}. Mínimo ${MIN_PERSONAS} personas.
- Camping ${pesos(camping)} por persona. Acceso de día ${pesos(dia.adulto)} adulto y ${pesos(dia.nino)} niño, ${dia.dias.toLowerCase()}, ${dia.horario}
- Mascotas bienvenidas. Hay Wi-Fi, no hay señal de celular. Llega cualquier auto.
- Coordenadas: ${contacto.lat}, ${contacto.lng}. Google Maps: ${contacto.mapa}
- Correo: ${contacto.email}. Facebook: ${contacto.facebook}`;
