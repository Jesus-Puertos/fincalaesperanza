import { cabanas, camping, dia, pesos, rutas, tours } from './site';

// Contenido de la guía «Qué hacer en Zongolica». Los montos se calculan desde site.ts.
const tour = (id: string) => tours.find((t) => t.id === id)!;
const luna = cabanas[0];
const bosque = cabanas[1];

export const fuenteInegi = {
  nombre: 'INEGI, Compendio de información geográfica municipal 2010, Zongolica',
  url: 'https://www.inegi.org.mx/contenidos/app/mexicocifras/datos_geograficos/30/30201.pdf',
};

export const datosSierra = [
  { valor: '58.9 %', texto: 'del suelo del municipio es roca caliza, la piedra que el agua disuelve hasta formar cuevas y sótanos.' },
  { valor: '2,400 a 3,100 mm', texto: 'de lluvia al año alimentan ríos, pozas y cascadas.' },
  { valor: '100 a 2,000 m', texto: 'de altitud: del río cálido a la montaña con neblina en el mismo municipio.' },
];

export const planes = [
  {
    id: 'un-dia',
    titulo: 'Un día: la cascada',
    grupo: '3 personas',
    pasos: [
      ['9:00 a. m.', `Sales del centro de Zongolica al tour ${tour('atlahuitzia').nombre}, con guía y equipo acuático.`],
      ['2:00 p. m.', 'Regresas al centro de Zongolica con la tarde libre.'],
    ],
    costo: tour('atlahuitzia').precio,
    detalle: `${pesos(tour('atlahuitzia').precio)} por persona, con transporte desde el centro. ¿Sin tour? El acceso de día a la finca cuesta ${pesos(dia.adulto)} por adulto y ${pesos(dia.nino)} por niño.`,
  },
  {
    id: 'una-noche',
    titulo: 'Una noche: pareja o familia chica',
    grupo: '2 o 3 personas',
    pasos: [
      ['2:00 p. m.', `Entras a la cabaña ${luna.nombre} y estrenas la terraza con vista al río.`],
      ['Tarde', 'Alberca, pozas naturales y cena en los asadores.'],
      ['Durante tu estancia', 'Recorrido de 120 m por la Cueva de Chicomeatl, sin rappel, incluido con la cabaña.'],
      ['12:00 p. m.', 'Entregas la cabaña y sigues en el río sin costo.'],
    ],
    costo: Math.ceil(luna.precio / 2),
    detalle: `${pesos(luna.precio)} la cabaña completa. Entre dos sale en ${pesos(luna.precio / 2)} por persona; entre tres, en unos ${pesos(Math.ceil(luna.precio / 3))}.`,
  },
  {
    id: 'fin-de-semana',
    titulo: 'Dos noches: grupo de amigos',
    grupo: '10 personas',
    pasos: [
      ['Día 1', `Llegan con luz de día y se instalan en ${bosque.nombre}, con cuatro recámaras.`],
      ['Día 2', `Tour ${tour('boqueron').nombre}: dos miradores y 480 metros en lancha dentro de la cueva.`],
      ['Día 3', 'Mañana de alberca y río antes de regresar.'],
    ],
    costo: Math.ceil((bosque.precio * 2) / 10) + tour('boqueron').precio,
    detalle: `Dos noches de cabaña (${pesos(bosque.precio * 2)} entre diez) más el tour de ${pesos(tour('boqueron').precio)} por persona.`,
  },
];

export const cuandoIr = [
  'Zongolica es fresca y húmeda. El INEGI registra un rango de 14 a 26 °C y lluvias todo el año en buena parte del municipio, más fuertes en verano.',
  'La lluvia ligera no detiene los tours y el camino a la finca se puede manejar mojado, más despacio. Si el clima no es seguro, la salida se reprograma o se devuelve el dinero.',
  `Para pasar el día en la finca, ven de ${dia.horario}, cualquier día menos martes.`,
];

export const queLlevar = [
  ['Para el camino', 'La ruta descargada en el celular, porque no hay señal, y efectivo para pagos al llegar.'],
  ['Para el agua', 'Traje de baño, toalla y un cambio de ropa seca.'],
  ['Para cuevas y sótanos', 'Zapato cerrado con buena suela y ropa cómoda que se pueda ensuciar. El equipo de seguridad lo ponemos nosotros.'],
  ['Para la noche', 'Una chamarra ligera y algo para el asador.'],
];

export const faqGuia = [
  {
    q: '¿Qué se puede hacer en Zongolica, Veracruz?',
    a: `Visitar cascadas como la de Atlahuitzia, entrar en lancha a la cueva del Río Tonto en el Boquerón, bajar en rappel al Sótano del Popocatl y al de Gachupín, ver pinturas rupestres en la Cueva de Chicomeatl y descansar en cabañas junto al río en Puente Porras.`,
  },
  {
    q: '¿Cuántos días necesito para conocer Zongolica?',
    a: 'Con un día alcanza para una ruta. Con dos noches puedes hacer un tour de día completo y dejar otra jornada para el río y la alberca.',
  },
  {
    q: '¿Cuánto cuesta un viaje a Zongolica?',
    a: `Con nosotros, un tour va de ${pesos(Math.min(...tours.map((t) => t.precio)))} a ${pesos(Math.max(...tours.map((t) => t.precio)))} por persona. La cabaña para 3 cuesta ${pesos(luna.precio)} la noche, la de 12 cuesta ${pesos(bosque.precio)} y el camping ${pesos(camping)} por persona.`,
  },
  {
    q: '¿Qué hacer en Zongolica con niños?',
    a: 'El recorrido básico del Boquerón se puede hacer desde 3 años y la Cascada de Atlahuitzia desde 5. En la finca hay alberca, pozas, brincolín, columpios y campo de fútbol.',
  },
  {
    q: '¿Dónde hospedarse en Zongolica?',
    a: `Finca La Esperanza tiene dos cabañas junto al río en Puente Porras, a unos 12 km del centro: ${luna.nombre}, para ${luna.personas} personas, y ${bosque.nombre}, para ${bosque.personas}. También hay zona de camping.`,
  },
];

export const eleccion = [
  { si: 'Vas con niños pequeños', tour: 'boqueron', por: 'El recorrido básico es desde 3 años: miradores y lancha.' },
  { si: 'Solo tienes la mañana', tour: 'atlahuitzia', por: 'Es la más corta, de 9:00 a. m. a 2:00 p. m., y la de menor precio.' },
  { si: 'Quieres bajar y subir por cuerda', tour: 'popocatl', por: 'Rappel, cascada y ascenso vertical, con un alimento incluido.' },
  { si: 'Te llaman las cuevas', tour: 'chicomeatl', por: 'Unos 700 metros bajo tierra y pinturas rupestres.' },
  { si: 'Buscas la bajada más larga', tour: 'gachupin', por: 'Unos 90 metros de rappel, nuestra ruta de mayor altura.' },
].map((e) => ({ ...e, tour: tour(e.tour), href: rutas.tour(tour(e.tour).slug) }));
