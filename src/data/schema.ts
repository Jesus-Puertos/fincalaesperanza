import { ACTUALIZADO, amenidades, cabanas, camping, contacto, dia, lema, llegada, MIN_PERSONAS, rutas, tours, type Cabana, type Pregunta, type Tour } from './site';

// Datos estructurados (schema.org). Todo sale de site.ts y se enlaza por @id para que buscadores
// y asistentes entiendan que la finca, las cabañas y los tours son del mismo negocio.
type Nodo = Record<string, unknown>;

export const crearSchema = (origen: string) => {
  const site = origen.replace(/\/$/, '');
  const abs = (ruta: string) => `${site}${ruta}`;
  const NEGOCIO = { '@id': `${site}/#negocio` };
  const mxn = (precio: number, extra: Nodo = {}): Nodo => ({
    '@type': 'Offer',
    price: precio,
    priceCurrency: 'MXN',
    availability: 'https://schema.org/InStock',
    seller: NEGOCIO,
    ...extra,
  });
  const servicios = (xs: string[]) => xs.map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true }));

  const cabana = (c: Cabana): Nodo => ({
    '@type': 'Accommodation',
    '@id': `${abs(rutas.cabana(c.id))}#cabana`,
    name: `Cabaña ${c.nombre}`,
    description: `${c.texto} ${c.extra}`,
    url: abs(rutas.cabana(c.id)),
    image: abs(`/og/cabana-${c.id}.jpg`),
    occupancy: { '@type': 'QuantitativeValue', maxValue: c.personas, unitText: 'personas' },
    bed: c.camas.map((b) => ({ '@type': 'BedDetails', numberOfBeds: b.n, typeOfBed: b.tipo })),
    ...(c.recamaras ? { numberOfBedrooms: c.recamaras } : {}),
    petsAllowed: true,
    amenityFeature: servicios(amenidades.cabana),
    containedInPlace: NEGOCIO,
  });
  const ofertaCabana = (c: Cabana) =>
    mxn(c.precio, {
      name: `Cabaña ${c.nombre}, por noche`,
      url: abs(rutas.cabana(c.id)),
      priceSpecification: { '@type': 'UnitPriceSpecification', price: c.precio, priceCurrency: 'MXN', unitCode: 'DAY', unitText: 'noche, cabaña completa' },
      itemOffered: { '@id': `${abs(rutas.cabana(c.id))}#cabana` },
    });

  const tour = (t: Tour): Nodo => ({
    '@type': 'TouristTrip',
    '@id': `${abs(rutas.tour(t.slug))}#tour`,
    name: `Tour ${t.nombre}`,
    ...(t.alias ? { alternateName: t.alias } : {}),
    description: `${t.tipo}. ${t.frase} Incluye: ${t.incluye.join(', ')}. Desde ${t.edadMin} años. Dura ${t.duracion}.`,
    url: abs(rutas.tour(t.slug)),
    image: abs(`/og/tour-${t.slug}.jpg`),
    touristType: t.edadMin < 12 ? ['Familias', 'Naturaleza'] : ['Turismo de aventura'],
    provider: NEGOCIO,
    itinerary: {
      '@type': 'ItemList',
      itemListElement: t.actividades.map((name, k) => ({ '@type': 'ListItem', position: k + 1, name })),
    },
    offers: t.opciones.map((o) =>
      mxn(o.precio, {
        name: o.nombre,
        url: abs(rutas.tour(t.slug)),
        validFrom: '2027-01-01',
        priceSpecification: { '@type': 'UnitPriceSpecification', price: o.precio, priceCurrency: 'MXN', unitText: 'por persona' },
        eligibleQuantity: { '@type': 'QuantitativeValue', minValue: MIN_PERSONAS, unitText: 'personas' },
      }),
    ),
  });

  const negocio: Nodo = {
    '@type': ['LodgingBusiness', 'TravelAgency'],
    ...NEGOCIO,
    name: contacto.nombre,
    alternateName: [contacto.marcaTours, 'Tours La Esperanza Zongolica', 'Tours y hospedajes Zongolica'],
    slogan: lema,
    description: `Hospedaje en cabañas junto al río, camping, acceso de día y rutas guiadas de rappel, cuevas y cascadas en ${llegada.localidad}. Negocio familiar en la antigua Hacienda de Puente Porras.`,
    url: `${site}/`,
    logo: { '@type': 'ImageObject', url: abs('/icono-512.png'), width: 512, height: 512 },
    image: [abs('/og.jpg'), abs('/og/cabanas.jpg'), abs('/og/tours.jpg')],
    telephone: '+52 278 103 4902',
    email: contacto.email,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'reservaciones',
      telephone: '+52 278 103 4902',
      url: `https://wa.me/${contacto.telefonoIntl}`,
      availableLanguage: 'es',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Puente Porras',
      addressLocality: 'Zongolica',
      addressRegion: 'Veracruz',
      postalCode: contacto.cp,
      addressCountry: 'MX',
    },
    geo: { '@type': 'GeoCoordinates', latitude: contacto.lat, longitude: contacto.lng },
    hasMap: contacto.mapa,
    areaServed: ['Zongolica', 'Sierra de Zongolica', 'Altas Montañas de Veracruz'].map((name) => ({ '@type': 'Place', name })),
    knowsLanguage: 'es',
    checkinTime: '14:00',
    checkoutTime: '12:00',
    petsAllowed: true,
    priceRange: '$40 - $3,500 MXN',
    currenciesAccepted: 'MXN',
    paymentAccepted: 'Transferencia, depósito y efectivo',
    award: 'Reconocimiento especial del H. Ayuntamiento de Zongolica y Turismo Zongolica, 2026',
    amenityFeature: servicios([...amenidades.cabana, ...amenidades.finca]),
    sameAs: [contacto.facebook, contacto.mapa],
    potentialAction: {
      '@type': 'ReserveAction',
      name: 'Reservar por WhatsApp',
      target: { '@type': 'EntryPoint', urlTemplate: `https://wa.me/${contacto.telefonoIntl}`, inLanguage: 'es-MX' },
    },
    makesOffer: [
      ...cabanas.map(ofertaCabana),
      mxn(dia.adulto, { name: 'Acceso de día, adulto', url: abs('/#dia-de-finca') }),
      mxn(dia.nino, { name: 'Acceso de día, niño', url: abs('/#dia-de-finca') }),
      mxn(camping, { name: 'Camping por persona', url: abs('/#dia-de-finca') }),
      ...tours.map((t) =>
        mxn(t.precio, {
          name: `Tour ${t.nombre}, por persona`,
          url: abs(rutas.tour(t.slug)),
          validFrom: '2027-01-01',
          itemOffered: { '@type': 'TouristTrip', '@id': `${abs(rutas.tour(t.slug))}#tour`, name: `Tour ${t.nombre}` },
        }),
      ),
    ],
    containsPlace: {
      '@type': 'TouristAttraction',
      '@id': `${site}/#dia-de-finca`,
      name: 'Día de finca: río, pozas y alberca',
      description: 'Acceso de día a la alberca, las pozas naturales del río, las hamacas y las áreas de juego.',
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '10:00',
        closes: '18:00',
      },
    },
  };

  return {
    abs,
    negocio,
    cabana: (c: Cabana): Nodo => ({ ...cabana(c), offers: ofertaCabana(c) }),
    tour,
    sitio: {
      '@type': 'WebSite',
      '@id': `${site}/#sitio`,
      url: `${site}/`,
      name: contacto.nombre,
      alternateName: contacto.marcaTours,
      inLanguage: 'es-MX',
      publisher: NEGOCIO,
    } as Nodo,
    pagina: (url: string, name: string, description: string, image: string, tipo = 'WebPage'): Nodo => ({
      '@type': tipo,
      '@id': `${url}#pagina`,
      url,
      name,
      description,
      inLanguage: 'es-MX',
      isPartOf: { '@id': `${site}/#sitio` },
      about: NEGOCIO,
      primaryImageOfPage: { '@type': 'ImageObject', url: image, width: 1200, height: 630 },
      dateModified: ACTUALIZADO,
    }),
    migas: (xs: { nombre: string; href: string }[]): Nodo => ({
      '@type': 'BreadcrumbList',
      itemListElement: xs.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: m.nombre, item: abs(m.href) })),
    }),
    preguntas: (url: string, xs: Pregunta[]): Nodo => ({
      '@type': 'FAQPage',
      '@id': `${url}#preguntas`,
      inLanguage: 'es-MX',
      mainEntity: xs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    }),
    lista: (name: string, xs: { nombre: string; href: string }[]): Nodo => ({
      '@type': 'ItemList',
      name,
      numberOfItems: xs.length,
      itemListElement: xs.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.nombre, url: abs(x.href) })),
    }),
    comoLlegar: {
      '@type': 'HowTo',
      '@id': `${abs(rutas.llegar)}#ruta`,
      name: 'Cómo llegar a Finca La Esperanza desde el centro de Zongolica',
      description: `Ruta en auto de ${llegada.desde[0].km} km (unos ${llegada.desde[0].tiempo}) del parque central de Zongolica a Finca La Esperanza, en Puente Porras, Veracruz.`,
      totalTime: 'PT50M',
      inLanguage: 'es-MX',
      step: llegada.pasos.map((p, i) => ({ '@type': 'HowToStep', position: i + 1, name: p.titulo, text: p.texto, url: abs(rutas.llegar) })),
    } as Nodo,
  };
};
