// Toda la información editable del sitio vive aquí.

/** Fecha del último cambio de precios o contenido. Actualízala al editar: se muestra en las páginas y en el sitemap. */
export const ACTUALIZADO = '2026-12-23';

/** Direcciones del sitio, siempre con barra final (así las sirve el hosting y así van en canonical y sitemap). */
export const rutas = {
  tours: '/tours/',
  tour: (slug: string) => `/tours/${slug}/`,
  cabanas: '/cabanas/',
  cabana: (id: string) => `/cabanas/${id}/`,
  llegar: '/como-llegar/',
  guia: '/que-hacer-en-zongolica/',
  preguntas: '/preguntas-frecuentes/',
  historia: '/nuestra-historia/',
  aviso: '/aviso-de-privacidad/',
};

export const contacto = {
  nombre: 'Finca La Esperanza',
  marcaTours: 'Zongolica Tours La Esperanza',
  telefonoVisible: '278 103 4902',
  telefonoIntl: '522781034902',
  email: 'fincalaesperanza2022@gmail.com',
  direccion: 'Av. Miguel Hidalgo 127, Col. Centro',
  ciudad: 'Zongolica, Veracruz',
  cp: '95000',
  facebook: 'https://www.facebook.com/profile.php?id=100082977050081',
  messenger: 'https://m.me/100082977050081',
  // Ubicación real de la finca (fuera del centro). La dirección de arriba es la del centro de Zongolica.
  lat: 18.6479796,
  lng: -96.9492676,
  coordsVisibles: '18.6480° N · 96.9493° W',
  mapa: 'https://maps.app.goo.gl/BHD5Pd8rqgA2Jvft9',
  llegar: 'https://www.google.com/maps/dir/?api=1&destination=18.6479796,-96.9492676',
  mapaEmbed: 'https://www.google.com/maps?q=18.6479796,-96.9492676&z=15&t=h&output=embed',
  web: 'https://www.fincalaesperanza.com.mx',
};

export const lema = 'Más que una ruta, una experiencia que enamora.';

/** Formato de precio: 1500 -> $1,500 */
export const pesos = (n: number) => `$${n.toLocaleString('en-US')}`;

// Cómo llegar: ruta de Google Maps; tiempo, tipo de camino y traslados confirmados por la finca (dic 2026).
export const llegada = {
  localidad: 'Puente Porras, Zongolica, Veracruz',
  plusCode: 'J3X2+57 Puente Porras, Veracruz',
  google: { rating: '4.9', resenas: 15 },
  waze: 'https://waze.com/ul?ll=18.6479796,-96.9492676&navigate=yes',
  streetView:
    'https://www.google.com/maps/@?api=1&map_action=pano&pano=aeTCaR1Sqa2wLx3L6mufmw&heading=129&pitch=0&fov=80',
  desde: [
    { lugar: 'el centro de Zongolica', km: '12.4', tiempo: '45 a 55 min', via: 'por la carretera a Xonamanca' },
    { lugar: 'Orizaba', km: '52', tiempo: '2 h 10 min', via: 'por la carretera federal 123' },
    { lugar: 'Córdoba', km: '51', tiempo: '2 h', via: 'por la carretera Córdoba–Cuichapa' },
  ],
  pasos: [
    {
      km: '0',
      titulo: 'Parque central de Zongolica',
      texto: 'Avanza hacia la calle Benito Juárez y, a 250 m, gira a la izquierda en Av. Miguel Hidalgo.',
    },
    {
      km: '0.4',
      titulo: 'Av. Miguel Hidalgo rumbo a Xonamanca',
      texto: 'Sigue la avenida: cruza el río Tecuanapa y empieza la subida por la carretera a Xonamanca (3.1 km).',
    },
    {
      km: '3.5',
      titulo: 'Vuelta a la derecha en Nepopoalco',
      texto: 'Junto a la Finca Cafetalera 400 Plumas toma la desviación a la derecha. Es la vuelta clave del camino.',
    },
    {
      km: '12.3',
      titulo: '8.8 km de curvas hasta el río',
      texto: 'Camino de montaña con curvas cerradas y tramos de terracería. Pasas por El Coxole y bajas hacia el río.',
    },
    {
      km: '12.4',
      titulo: 'Llegada a la finca',
      texto: 'Gira a la izquierda rumbo a Ayahualco Centro Ecoturístico. A 130 m, la finca queda a tu derecha.',
    },
  ],
  consejos: [
    { icon: 'car-profile', titulo: 'Llega cualquier auto', texto: 'No necesitas 4×4: entran hasta los compactos. Con lluvia también se pasa, más despacio.' },
    { icon: 'path', titulo: 'Mitad pavimento, mitad terracería', texto: 'Maneja con calma, sobre todo si la terracería está húmeda.' },
    { icon: 'cell-signal-slash', titulo: 'No hay señal de celular', texto: 'Descarga la ruta antes de salir. En la finca te conectas por Wi-Fi.' },
    { icon: 'sun-horizon', titulo: 'Mejor con luz de día', texto: 'El camino tiene curvas cerradas. La entrada a las cabañas es desde las 2:00 p. m.' },
  ],
  traslado: { sencillo: 600, redondo: 1200 },
  publico: { precio: 50, horario: '9:00 a. m. a 4:00 p. m.' },
};

export const whatsapp = (mensaje: string) =>
  `https://wa.me/${contacto.telefonoIntl}?text=${encodeURIComponent(mensaje)}`;

export type Tour = {
  id: string;
  slug: string;
  nombre: string;
  alias?: string;
  tipo: string;
  frase: string;
  actividades: string[];
  chips: string[];
  incluye: string[];
  precio: number;
  edadMin: number;
  salida: string;
  regreso: string;
  duracion: string;
  opciones: { nombre: string; precio: number; detalle?: string }[];
  nota?: string;
  etiqueta: string;
  dato: { valor: string; unidad: string };
  arte: 'boqueron' | 'sotano' | 'cueva' | 'atlahuitzia' | 'gachupin';
  color: string;
};

export const MIN_PERSONAS = 3;
export const VIGENCIA_TOURS = 'Tarifas por persona a partir de enero de 2027';

const base = [
  'Transporte de ida y vuelta desde el centro de Zongolica',
  'Guías certificados',
  'Accesos a los atractivos',
  'Equipo especializado y de seguridad',
];
const vertical = 'Equipo homologado e instrucción previa de descenso y ascenso';

export const tours: Tour[] = [
  {
    id: 'boqueron',
    slug: 'boqueron-rio-tonto',
    nombre: 'Boquerón – Río Tonto',
    tipo: 'Lancha, cueva y miradores',
    frase: 'Una lancha te mete 480 metros en la cueva por donde corre el Río Tonto.',
    actividades: [
      'Mirador del Perfil de Cristo',
      'Mirador del arco natural del Boquerón',
      'Paseo en lancha al interior de la cueva del Río Tonto, unos 480 metros',
    ],
    chips: ['Lancha', 'Dos miradores', 'Rappel y kayak opcionales'],
    incluye: [...base, 'Equipo acuático'],
    precio: 1000,
    edadMin: 3,
    salida: '8:30 a. m.',
    regreso: '4:00 a 5:00 p. m.',
    duracion: '7.5 a 8.5 h',
    opciones: [
      { nombre: 'Recorrido básico', precio: 1000, detalle: 'Miradores y lancha' },
      { nombre: 'Básico + rappel y espeleísmo', precio: 1600, detalle: 'En la cueva del Río Tonto' },
      { nombre: 'Básico + kayak', precio: 1600, detalle: 'Descenso en kayak' },
      { nombre: 'Paquete completo', precio: 2200, detalle: 'Lancha, rappel, espeleísmo y kayak' },
    ],
    nota: 'La edad mínima de 3 años es para el recorrido básico. Si van menores y quieres sumar rappel o kayak, pregúntanos antes.',
    etiqueta: 'Desde 3 años',
    dato: { valor: '480 m', unidad: 'en lancha' },
    arte: 'boqueron',
    color: 'rio',
  },
  {
    id: 'popocatl',
    slug: 'sotano-del-popocatl',
    nombre: 'Sótano del Popocatl',
    tipo: 'Rappel y cascada',
    frase: 'Bajas con cuerda por una boca de piedra, conoces la cascada y regresas subiendo por la cuerda.',
    actividades: [
      'Senderismo hasta el sótano',
      'Descenso en rappel',
      'Exploración de las formaciones naturales y la cascada',
      'Ascenso con técnicas de progresión vertical',
    ],
    chips: ['Senderismo', 'Rappel', 'Ascenso vertical', 'Un alimento'],
    incluye: [...base, vertical, 'Un alimento después de la actividad'],
    precio: 1400,
    edadMin: 12,
    salida: '8:30 a. m.',
    regreso: '4:00 a 5:00 p. m.',
    duracion: '7.5 a 8.5 h',
    opciones: [{ nombre: 'Tour completo', precio: 1400 }],
    etiqueta: 'Incluye alimento',
    dato: { valor: 'Rappel', unidad: 'bajada y subida' },
    arte: 'sotano',
    color: 'musgo',
  },
  {
    id: 'chicomeatl',
    slug: 'cueva-de-chicomeatl',
    nombre: 'Cueva de Chicomeatl',
    alias: 'Cueva de los Murciélagos',
    tipo: 'Espeleísmo y pinturas rupestres',
    frase: 'Setecientos metros bajo tierra, entre formaciones de piedra y pinturas rupestres.',
    actividades: [
      'Senderismo hasta la cueva',
      'Espeleísmo y exploración de unos 700 metros',
      'Rappel',
      'Observación de pinturas rupestres y formaciones naturales',
    ],
    chips: ['Espeleísmo', 'Rappel', 'Pinturas rupestres'],
    incluye: [...base, vertical, 'Equipo de iluminación y espeleología'],
    precio: 1500,
    edadMin: 12,
    salida: '8:30 a. m.',
    regreso: '4:00 a 5:00 p. m.',
    duracion: '7.5 a 8.5 h',
    opciones: [{ nombre: 'Tour completo', precio: 1500, detalle: '700 metros con rappel' }],
    nota: 'También la llaman Cueva de los Murciélagos. Si solo quieres asomarte, hay un recorrido introductorio de 120 metros sin rappel: va incluido en la Cabaña Canto de la Luna o se suma al tour de Atlahuitzia.',
    etiqueta: 'Desde 12 años',
    dato: { valor: '700 m', unidad: 'dentro de la cueva' },
    arte: 'cueva',
    color: 'cafe',
  },
  {
    id: 'atlahuitzia',
    slug: 'cascada-de-atlahuitzia',
    nombre: 'Cascada de Atlahuitzia',
    tipo: 'Cascada y agua',
    frase: 'Una caminata, una cascada y la mañana entera para meterte al agua.',
    actividades: ['Senderismo', 'Visita a la cascada', 'Actividades acuáticas'],
    chips: ['Senderismo', 'Cascada', 'Medio día'],
    incluye: [...base, 'Equipo acuático'],
    precio: 700,
    edadMin: 5,
    salida: '9:00 a. m.',
    regreso: '2:00 p. m.',
    duracion: '5 h',
    opciones: [
      { nombre: 'Cascada', precio: 700, detalle: 'De 9:00 a. m. a 2:00 p. m.' },
      { nombre: 'Cascada + Cueva de Chicomeatl', precio: 1000, detalle: '120 m de cueva, sin rappel. Regreso entre 5:00 y 6:00 p. m.' },
    ],
    etiqueta: 'Desde 5 años',
    dato: { valor: '5 h', unidad: 'medio día de agua' },
    arte: 'atlahuitzia',
    color: 'barro',
  },
  {
    id: 'gachupin',
    slug: 'sotano-de-gachupin',
    nombre: 'Sótano de Gachupín',
    tipo: 'Rappel de gran altura',
    frase: 'La ruta nueva: noventa metros de cuerda hacia lo oscuro, y la misma cuerda de regreso.',
    actividades: [
      'Senderismo hasta el sótano',
      'Descenso en rappel de unos 90 metros',
      'Espeleísmo y exploración subterránea',
      'Ascenso con técnicas de progresión vertical',
    ],
    chips: ['Senderismo', 'Rappel de 90 m', 'Espeleísmo'],
    incluye: [...base, vertical, 'Equipo de iluminación'],
    precio: 2100,
    edadMin: 12,
    salida: '8:30 a. m.',
    regreso: '5:00 p. m.',
    duracion: '8.5 h',
    opciones: [{ nombre: 'Tour completo', precio: 2100 }],
    etiqueta: 'Ruta nueva',
    dato: { valor: '90 m', unidad: 'de rappel' },
    arte: 'gachupin',
    color: 'ambar',
  },
];

export const certificacion =
  'Nuestros guías están certificados bajo la NOM-09-TUR-2002, para actividades específicas de turismo. También contamos con un guía acreditado bajo la NOM-08-TUR-2002, de carácter cultural.';

// ---------- Hospedaje ----------
export const cabanas = [
  {
    id: 'canto-de-la-luna',
    nombre: 'Canto de la Luna',
    arte: 'luna' as const,
    personas: 3,
    camas: [{ n: 1, tipo: 'King size' }, { n: 1, tipo: 'Individual' }],
    recamaras: 0, // sin confirmar
    precio: 2000,
    para: 'Para parejas o familias pequeñas',
    texto: 'Terraza con vista al río y todo a la mano: cama king size, una individual y baño privado dentro de la cabaña.',
    espacios: [
      { icon: 'bed', titulo: 'Camas', texto: 'Una king size y una individual' },
      { icon: 'shower', titulo: 'Baño', texto: 'Completo y privado, dentro de la cabaña' },
      { icon: 'waves', titulo: 'Terraza', texto: 'Con vista al río' },
    ],
    extra: 'Incluye un recorrido de 120 m por la Cueva de Chicomeatl, sin rappel y sin costo adicional.',
  },
  {
    id: 'voces-del-bosque',
    nombre: 'Voces del Bosque',
    arte: 'bosque' as const,
    personas: 12,
    camas: [{ n: 6, tipo: 'Matrimonial' }],
    recamaras: 4,
    precio: 3500,
    para: 'Para familias grandes y grupos de amigos',
    texto: 'Dos plantas, cuatro recámaras y seis camas matrimoniales para que nadie se quede fuera del viaje.',
    espacios: [
      { icon: 'arrow-down', titulo: 'Planta baja', texto: 'Dos recámaras con dos matrimoniales y baño completo cada una' },
      { icon: 'arrow-up', titulo: 'Planta alta', texto: 'Dos recámaras con una matrimonial cada una y medio baño compartido' },
      { icon: 'shower', titulo: 'Regaderas', texto: 'Están en los baños de la planta baja' },
    ],
    extra: 'Si se llena, sale en menos de $300 por persona la noche.',
  },
];

export const amenidades = {
  cabana: ['Agua caliente', 'Wi-Fi', 'Toallas y shampoo', 'Ventilador', 'Agua embotellada', 'Cafetera, café molido y té'],
  finca: [
    'Pozas naturales en el río',
    'Alberca',
    'Hamacas',
    'Brincolín y columpios',
    'Campo de fútbol y futbolito',
    'Asadores y cocineta campestre',
    'Estacionamiento',
  ],
};

export const estancia = [
  { icon: 'sign-in', titulo: 'Entrada', texto: 'Desde las 2:00 p. m.' },
  { icon: 'sign-out', titulo: 'Salida', texto: '12:00 p. m. Después puedes seguir en la alberca y el río sin costo.' },
  { icon: 'paw-print', titulo: 'Mascotas', texto: 'Bienvenidas, siempre bajo tu cuidado.' },
  { icon: 'wifi-high', titulo: 'Conexión', texto: 'Hay Wi-Fi. No hay señal de celular.' },
];

// ---------- Un día en la finca ----------
export const dia = {
  adulto: 80,
  nino: 40,
  horario: '10:00 a. m. a 6:00 p. m.',
  dias: 'Lunes y de miércoles a domingo',
  cerrado: 'Martes cerrado',
};
export const camping = 250;

export const servicios = [
  { icon: 'heart', titulo: 'Cenas románticas', texto: 'Ambientación, decoración y alimentos a su gusto, en la cabaña o en la finca.' },
  { icon: 'users-three', titulo: 'Campamentos y renta exclusiva', texto: 'Toda la finca para tu grupo, encuentro o convivencia.' },
  { icon: 'confetti', titulo: 'Fiestas y celebraciones', texto: 'Cumpleaños, aniversarios y reuniones, con opción de alimentos.' },
];

// ---------- Reservas ----------
export const pagos = [
  { pct: 50, titulo: 'Anticipo', cuando: 'Al confirmar la fecha' },
  { pct: 25, titulo: 'Segundo pago', cuando: '24 horas antes de llegar' },
  { pct: 25, titulo: 'Pago final', cuando: 'Al llegar, antes del servicio' },
];

export type Pregunta = { q: string; a: string };
export const gruposFaq = {
  llegar: 'Ubicación y camino',
  hospedaje: 'Cabañas, camping y día de finca',
  tours: 'Tours y seguridad',
  reservas: 'Reservas, pagos y cancelaciones',
};
/** `portada: true` son las que también salen en la página de inicio. */
export const faq: (Pregunta & { grupo: keyof typeof gruposFaq; portada: boolean })[] = [
  {
    grupo: 'hospedaje',
    portada: true,
    q: '¿Hay hospedaje y rutas en Zongolica en el mismo lugar?',
    a: `Sí. Finca La Esperanza tiene dos cabañas junto al río, desde ${pesos(Math.min(...cabanas.map((c) => c.precio)))} la noche, y cinco rutas guiadas por cuevas, sótanos y cascadas, desde ${pesos(Math.min(...tours.map((t) => t.precio)))} por persona. Las rutas salen del centro de Zongolica, a unos 12 km de la finca, con transporte incluido desde ahí.`,
  },
  {
    grupo: 'llegar',
    portada: true,
    q: '¿Dónde está Finca La Esperanza?',
    a: 'En Puente Porras, municipio de Zongolica, Veracruz, junto al río y a unos 12 km (de 45 a 55 minutos en auto) del centro de Zongolica. Coordenadas 18.6480, -96.9493 (Plus Code J3X2+57). En Google Maps y Waze aparece como «Finca la esperanza».',
  },
  {
    grupo: 'llegar',
    portada: true,
    q: '¿Puedo llegar en cualquier auto? ¿Y si llueve?',
    a: 'Sí. Entran autos compactos y no hace falta 4×4. El camino es mitad pavimento y mitad terracería, y es transitable en temporada de lluvias manejando despacio.',
  },
  {
    grupo: 'llegar',
    portada: false,
    q: '¿Cómo llego si no tengo auto?',
    a: 'Te llevamos: el traslado privado entre el centro de Zongolica y la finca cuesta $600 por viaje, o $1,200 ida y vuelta, no por persona. También hay transporte público local cada hora, aproximadamente, de 9:00 a. m. a 4:00 p. m., por unos $50 por persona. Confirma el horario antes de salir.',
  },
  {
    grupo: 'llegar',
    portada: false,
    q: '¿Cuánto tiempo se hace desde Orizaba o Córdoba?',
    a: 'Desde Orizaba son unos 52 km (alrededor de 2 h 10 min) por la carretera federal 123. Desde Córdoba son unos 51 km (alrededor de 2 h). Te recomendamos llegar con luz de día.',
  },
  {
    grupo: 'hospedaje',
    portada: true,
    q: '¿Cuánto cuesta hospedarse en las cabañas?',
    a: 'Canto de la Luna, para 3 personas, cuesta $2,000 por noche. Voces del Bosque, para 12 personas, cuesta $3,500 por noche. El precio es por la cabaña completa e incluye Wi-Fi, agua caliente, toallas, café y uso de la alberca, las pozas del río, los asadores y las áreas recreativas.',
  },
  {
    grupo: 'hospedaje',
    portada: true,
    q: '¿Aceptan mascotas?',
    a: 'Sí, la finca es pet friendly. Tu mascota es bienvenida siempre que sea un animal doméstico y esté bajo tu cuidado y supervisión.',
  },
  {
    grupo: 'hospedaje',
    portada: false,
    q: '¿Se puede acampar?',
    a: 'Sí. El camping cuesta $250 por persona e incluye el río, las pozas naturales, la alberca, los sanitarios, las regaderas y las áreas de descanso.',
  },
  {
    grupo: 'hospedaje',
    portada: true,
    q: '¿Puedo ir solo a pasar el día?',
    a: 'Sí. El acceso de día cuesta $80 por adulto y $40 por niño, de 10:00 a. m. a 6:00 p. m. Abrimos lunes y de miércoles a domingo; el martes está cerrado. Puedes llevar tu comida y usar los asadores.',
  },
  {
    grupo: 'tours',
    portada: true,
    q: '¿Cuánto cuestan los tours y qué incluyen?',
    a: 'Por persona, a partir de enero de 2027: Cascada de Atlahuitzia $700, Boquerón – Río Tonto $1,000, Sótano del Popocatl $1,400, Cueva de Chicomeatl $1,500 y Sótano de Gachupín $2,100. Todos incluyen transporte de ida y vuelta desde el centro de Zongolica, guías certificados, accesos y equipo. Salen con un mínimo de 3 personas.',
  },
  {
    grupo: 'tours',
    portada: true,
    q: '¿Desde qué edad pueden ir los niños?',
    a: 'Boquerón, en su recorrido básico, desde 3 años. Cascada de Atlahuitzia, desde 5. Las rutas con rappel y cueva (Popocatl, Chicomeatl y Gachupín), desde 12.',
  },
  {
    grupo: 'tours',
    portada: false,
    q: '¿Necesito experiencia para hacer rappel?',
    a: 'Las rutas verticales incluyen equipo homologado e instrucción previa sobre cómo usarlo, bajar y subir. Si es tu primera vez, dínoslo al reservar y te orientamos sobre qué ruta te conviene.',
  },
  {
    grupo: 'tours',
    portada: false,
    q: '¿Los guías están certificados?',
    a: 'Sí. Contamos con guías certificados bajo la NOM-09-TUR-2002 y con un guía acreditado bajo la NOM-08-TUR-2002.',
  },
  {
    grupo: 'reservas',
    portada: true,
    q: '¿Cómo reservo y cómo se paga?',
    a: 'Escríbenos por WhatsApp al 278 103 4902. La fecha se aparta con el 50 % por transferencia o depósito, otro 25 % se cubre 24 horas antes y el último 25 % al llegar, que puede ser en efectivo.',
  },
  {
    grupo: 'reservas',
    portada: true,
    q: '¿Qué pasa si cancelo o si llueve?',
    a: 'Si cancelas tú, el anticipo no se devuelve, pero puedes cambiar la fecha sin penalización avisando con 5 días y usarla en los siguientes 8 meses. La lluvia ligera no detiene la ruta. Si nosotros cancelamos por seguridad antes de salir, eliges entre reprogramar o el reembolso del 100 %.',
  },
  {
    grupo: 'hospedaje',
    portada: false,
    q: '¿Hay comida en la finca?',
    a: 'El restaurante abre por temporadas, sobre todo sábados y domingos. Además, una cocinera local prepara comida casera si la pides con anticipación. También puedes traer tus alimentos y usar la cocineta campestre y los asadores.',
  },
  {
    grupo: 'hospedaje',
    portada: false,
    q: '¿A qué hora es la entrada y la salida de las cabañas?',
    a: 'La entrada es desde las 2:00 p. m. y la salida a las 12:00 p. m. Después de entregar la cabaña puedes seguir en la alberca y el río sin costo.',
  },
  {
    grupo: 'hospedaje',
    portada: false,
    q: '¿Hay internet y señal de celular?',
    a: 'Hay Wi-Fi en la finca, pero no hay señal de celular. Descarga la ruta en tu mapa antes de salir de Zongolica.',
  },
  {
    grupo: 'reservas',
    portada: false,
    q: '¿Rentan la finca para eventos o campamentos?',
    a: 'Sí. Hay renta exclusiva para grupos y campamentos, cumpleaños, aniversarios y cenas románticas, con opción de alimentos. Se cotiza según la fecha y el número de personas.',
  },
];

/** Preguntas propias de cada tour, armadas con sus datos para que nunca se contradigan. */
export const faqTour = (t: Tour): Pregunta[] => {
  const conCuerda = t.actividades.some((a) => /rappel/i.test(a));
  return [
    {
      q: `¿Cuánto cuesta el tour ${t.nombre}?`,
      a:
        t.opciones.length > 1
          ? `Desde ${pesos(t.precio)} por persona. Opciones: ${t.opciones.map((o) => `${o.nombre}, ${pesos(o.precio)}`).join('; ')}. ${VIGENCIA_TOURS}, con un mínimo de ${MIN_PERSONAS} personas.`
          : `${pesos(t.precio)} por persona. ${VIGENCIA_TOURS}, con un mínimo de ${MIN_PERSONAS} personas.`,
    },
    {
      q: `¿Cuánto dura y a qué hora sale?`,
      a: `Dura ${t.duracion.replace(' h', ' horas')}: salida ${t.salida} del centro de Zongolica, regreso ${t.regreso} Los horarios son aproximados.`,
    },
    {
      q: `¿Desde qué edad se puede hacer?`,
      a: `Desde ${t.edadMin} años.${t.id === 'boqueron' ? ` ${t.nota}` : ''}`,
    },
    conCuerda
      ? {
          q: '¿Necesito experiencia en rappel?',
          a: 'El tour incluye equipo homologado e instrucción previa sobre cómo usarlo, bajar y subir. Si es tu primera vez, dínoslo al reservar y te orientamos sobre qué ruta te conviene.',
        }
      : {
          q: '¿Hay que usar cuerdas?',
          a: t.id === 'boqueron' ? 'No en el recorrido básico, que es de miradores y lancha. El rappel y el kayak son opcionales y se pagan aparte.' : 'No. Es una caminata con visita a la cascada y actividades acuáticas, sin rappel.',
        },
    {
      q: '¿Qué pasa si llueve?',
      a: 'La lluvia ligera no detiene la ruta. Antes de salir, los guías revisan el clima y el nivel de riesgo; si cancelamos por seguridad antes de salir, eliges entre reprogramar o el reembolso del 100 %.',
    },
  ];
};

export type Cabana = (typeof cabanas)[number];
export const porPersona = (c: { precio: number; personas: number }) => pesos(Math.ceil(c.precio / c.personas));

export const faqCabana = (c: Cabana): Pregunta[] => [
  {
    q: `¿Cuánto cuesta la cabaña ${c.nombre}?`,
    a: `${pesos(c.precio)} por noche. Es el precio de la cabaña completa, no por persona: con ${c.personas} personas sale en unos ${porPersona(c)} por cabeza.`,
  },
  {
    q: `¿Para cuántas personas es y qué camas tiene?`,
    a: `Es para ${c.personas} personas. ${c.texto}`,
  },
  {
    q: '¿Qué incluye la noche?',
    a: `${amenidades.cabana.join(', ')}. También el uso de la alberca, las pozas naturales del río, las hamacas, los asadores y las áreas de juego. ${c.extra}`,
  },
  {
    q: '¿Aceptan mascotas en la cabaña?',
    a: 'Sí, siempre que sea un animal doméstico y esté bajo tu cuidado y supervisión.',
  },
  {
    q: '¿Cómo la aparto?',
    a: 'Escríbenos por WhatsApp al 278 103 4902 con tu fecha. La cabaña se aparta con el 50 %, otro 25 % se cubre 24 horas antes y el último 25 % al llegar.',
  },
];
