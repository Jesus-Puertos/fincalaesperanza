import type { APIRoute } from 'astro';
import { ACTUALIZADO, MIN_PERSONAS, VIGENCIA_TOURS, amenidades, cabanas, camping, contacto, dia, llegada, pagos, rutas, tours } from '../data/site';

// Catálogo para agentes: los mismos precios del sitio, sin tener que interpretar la página.
export const GET: APIRoute = ({ site }) => {
  const u = (r: string) => new URL(r, site).toString();
  return Response.json({
    negocio: contacto.nombre,
    actualizado: ACTUALIZADO,
    moneda: 'MXN',
    reservar: { whatsapp: `https://wa.me/${contacto.telefonoIntl}`, telefono: `+52 ${contacto.telefonoVisible}`, correo: contacto.email, pagos },
    ubicacion: { lugar: llegada.localidad, lat: contacto.lat, lng: contacto.lng, plusCode: llegada.plusCode, mapa: contacto.mapa, desde: llegada.desde },
    cabanas: cabanas.map((c) => ({
      nombre: c.nombre, precioPorNoche: c.precio, precioEs: 'cabaña completa', capacidad: c.personas, camas: c.camas, entrada: '14:00', salida: '12:00', mascotas: true, url: u(rutas.cabana(c.id)),
    })),
    amenidades,
    camping: { precioPorPersona: camping },
    diaDeFinca: { adulto: dia.adulto, nino: dia.nino, dias: dia.dias, horario: dia.horario },
    tours: {
      vigencia: VIGENCIA_TOURS,
      minimoPersonas: MIN_PERSONAS,
      lista: tours.map((t) => ({
        nombre: t.nombre, tipo: t.tipo, edadMinima: t.edadMin, duracion: t.duracion, salida: t.salida, regreso: t.regreso, opciones: t.opciones, incluye: t.incluye, url: u(rutas.tour(t.slug)),
      })),
    },
  });
};
