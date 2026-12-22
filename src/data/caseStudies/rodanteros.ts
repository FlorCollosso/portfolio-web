import type { CaseMediaCategory, CaseMediaItem, CaseStudyData } from '../../types/caseStudy'

// Caso de estudio de Rodanteros: proyecto final del curso de Diseño UX/UI de Coderhouse.
// Todo sale del material original (reporte UX de Behance y las tres preentregas): no hay datos agregados.
// Cinco secciones: proyecto, investigación, proceso UX, interfaz y resultado.
// El logo dice "Rodanterxs" (con x) y la app, "Rodanteros": se respetan las dos formas tal como están en el diseño.

const l = (es: string, en: string) => ({ es, en })

const SCREEN = '360 / 800'

type Piece = Omit<CaseMediaItem, 'category' | 'order'>

const byCategory = (category: CaseMediaCategory, items: Piece[]): CaseMediaItem[] =>
  items.map((item, i) => ({ ...item, category, order: i + 1 }))

const media: CaseMediaItem[] = [
  // La misma pieza que la portada de la tarjeta
  ...byCategory('cover', [
    {
      id: 'cover',
      src: 'cover/rodanterxs-16x11',
      ratio: '1924 / 1325',
      alt: l(
        'Portada de Rodanteros: el logo Rodanterxs y la bajada “Explora el mundo a tu manera” sobre una ruta entre bosques otoñales con una casa rodante, junto a un celular con el feed y el mapa de la app',
        'Rodanteros cover: the Rodanterxs logo and the tagline “Explora el mundo a tu manera” over a road through autumn woods with an RV, next to a phone showing the app’s feed and map',
      ),
      title: l('Portada del proyecto', 'Project cover'),
    },
  ]),

  // Recortes del reporte UX y de la primera preentrega
  ...byCategory('research', [
    {
      id: 'reviews-maps',
      src: 'research/resenas-google-maps',
      ratio: '1640 / 780',
      alt: l(
        'Análisis de Google Maps: descripción del servicio y tres reseñas reales de Google Play, dos positivas y una negativa',
        'Google Maps analysis: a description of the service and three real Google Play reviews, two positive and one negative',
      ),
      title: l('Reseñas de Google Maps', 'Google Maps reviews'),
      description: l('Útil para sumar paradas; subir una foto de un lugar nuevo es engorroso.', 'Handy for adding stops; posting a photo of a new place is a chore.'),
    },
    {
      id: 'reviews-lambus',
      src: 'research/resenas-lambus',
      ratio: '1650 / 786',
      alt: l(
        'Análisis de Lambus: descripción del servicio y tres reseñas reales de Google Play, dos positivas y una negativa',
        'Lambus analysis: a description of the service and three real Google Play reviews, two positive and one negative',
      ),
      title: l('Reseñas de Lambus', 'Lambus reviews'),
      description: l('Práctica para viajar en grupo; difícil de ordenar cronológicamente.', 'Practical for group trips; hard to sort chronologically.'),
    },
    {
      id: 'card-sorting',
      src: 'research/card-sorting',
      ratio: '1431 / 1198',
      alt: l(
        'Matriz de similitud del card sorting: porcentaje de veces que cada par de tarjetas se agrupó junto, con bloques fuertes para Mapa, Ruta y Paradas',
        'Card sorting similarity matrix: how often each pair of cards was grouped together, with strong clusters for Map, Route and Stops',
      ),
      title: l('Card sorting', 'Card sorting'),
    },
  ]),

  ...byCategory('ux-process', [
    {
      id: 'persona-graciela',
      src: 'ux-process/persona-graciela',
      ratio: '626 / 351',
      alt: l('Graciela, la user persona fotógrafa, con su cámara al atardecer', 'Graciela, the photographer user persona, holding her camera at sunset'),
      title: l('Graciela Gómez', 'Graciela Gómez'),
    },
    {
      id: 'persona-mateo',
      src: 'ux-process/persona-mateo',
      ratio: '1 / 1',
      alt: l('Mateo, el user persona programador, con anteojos y camisa', 'Mateo, the developer user persona, wearing glasses and a shirt'),
      title: l('Mateo Odetti', 'Mateo Odetti'),
    },
    {
      id: 'storyboard',
      src: 'ux-process/storyboard',
      ratio: '2619 / 1000',
      alt: l(
        'Storyboard ilustrado: una pareja decide viajar, descubre Rodanteros, planifica la ruta con paradas sugeridas, se conecta con otras familias viajeras y celebra que fue muy fácil',
        'Illustrated storyboard: a couple decides to travel, finds Rodanteros, plans the route with suggested stops, connects with other traveling families and celebrates how easy it was',
      ),
      title: l('Storyboard', 'Storyboard'),
      description: l('“¡Fue muy fácil! Ahora solo queda empacar.”', '“That was easy! Now we just need to pack.”'),
    },
    {
      id: 'tree-original',
      src: 'ux-process/arbol-de-informacion',
      ratio: '1530 / 460',
      alt: l(
        'Árbol de información original: Inicio se divide en Chat, Mapa, Usuario e Inicio, cada uno con sus pantallas',
        'Original information tree: Home branches into Chat, Map, User and Home, each with its screens',
      ),
      title: l('Árbol de información', 'Information tree'),
    },
    {
      id: 'flow-original',
      src: 'ux-process/userflow',
      ratio: '1402 / 3110',
      alt: l(
        'Diagrama de flujo original para comenzar un nuevo viaje, desde el inicio de sesión hasta el mapa, con decisiones y errores',
        'Original flowchart for starting a new trip, from sign-in to the map, with decisions and error paths',
      ),
      title: l('User flow: comenzar un nuevo viaje', 'User flow: starting a new trip'),
    },
    {
      id: 'register-sketch',
      src: 'ux-process/registro-boceto',
      ratio: '471 / 813',
      alt: l('Boceto a mano de la pantalla de registro: indicador de pasos, tres campos y un botón', 'Hand sketch of the sign-up screen: step indicator, three fields and a button'),
      title: l('Registro · a mano', 'Sign-up · sketch'),
    },
    {
      id: 'register-mid',
      src: 'ux-process/registro-media',
      ratio: SCREEN,
      device: 'mobile',
      alt: l('Wireframe de media fidelidad del registro en grises: “¡Bienvenido!”, correo, contraseña y términos', 'Grayscale mid-fidelity sign-up wireframe: “¡Bienvenido!”, email, password and terms'),
      title: l('Registro · media fidelidad', 'Sign-up · mid-fidelity'),
    },
    {
      id: 'register-high',
      src: 'ux-process/registro-alta',
      ratio: SCREEN,
      device: 'mobile',
      alt: l(
        'Registro en alta fidelidad sobre fondo oscuro: el correo validado y la contraseña con sus requisitos marcados en fucsia',
        'High-fidelity sign-up on a dark background: a validated email and the password with its requirements checked in fuchsia',
      ),
      title: l('Registro · alta fidelidad', 'Sign-up · high-fidelity'),
    },
    {
      id: 'map-sketch',
      src: 'ux-process/mapa-boceto',
      ratio: '458 / 715',
      alt: l('Boceto a mano del mapa: buscador arriba, una ruta, un pin y la navegación inferior con un botón central', 'Hand sketch of the map: search bar on top, a route, a pin and bottom navigation with a central button'),
      title: l('Mapa · a mano', 'Map · sketch'),
    },
    {
      id: 'map-mid',
      src: 'ux-process/mapa-media',
      ratio: SCREEN,
      device: 'mobile',
      alt: l('Wireframe de media fidelidad del mapa en grises, con buscador y navegación inferior', 'Grayscale mid-fidelity map wireframe with a search bar and bottom navigation'),
      title: l('Mapa · media fidelidad', 'Map · mid-fidelity'),
    },
    {
      id: 'map-high',
      src: 'ux-process/mapa-alta',
      ratio: SCREEN,
      device: 'mobile',
      alt: l('Mapa en alta fidelidad: un pin fucsia sobre Río Primero y una hoja inferior con la descripción del lugar y el botón “Agregar parada”', 'High-fidelity map: a fuchsia pin on Río Primero and a bottom sheet with the place description and an “Add stop” button'),
      title: l('Mapa · alta fidelidad', 'Map · high-fidelity'),
    },
  ]),

  ...byCategory('ui-design', [
    {
      id: 'mockup',
      src: 'ui-design/mockup',
      ratio: '3500 / 2500',
      alt: l('Tres celulares sobre fondo ciruela con pantallas de Rodanteros: el mapa con una ruta, el feed y el inicio de sesión', 'Three phones on a plum background showing Rodanteros screens: the map with a route, the feed and the sign-in'),
      title: l('Rodanteros en alta fidelidad', 'Rodanteros in high fidelity'),
    },
    {
      id: 'logo',
      src: 'ui-design/logo-app-icon',
      ratio: '1280 / 560',
      alt: l(
        'Logo Rodanterxs en blanco y fucsia: la “o” es un pin con montañas y un río, y una línea punteada la une con la “x”. Al lado, el app icon en versión oscura y clara',
        'Rodanterxs logo in white and fuchsia: the “o” is a pin with mountains and a river, and a dotted line links it to the “x”. Next to it, the app icon in dark and light versions',
      ),
      title: l('Imagotipo y app icon', 'Logo and app icon'),
    },
    {
      id: 'material',
      src: 'ui-design/material-inicio',
      ratio: '1320 / 860',
      alt: l(
        'Pantalla de inicio con anotaciones de Material Design: status bar, top app bar, card, FAB, bottom navigation y navigation bar, sobre una grilla de columnas',
        'Home screen annotated with Material Design parts: status bar, top app bar, card, FAB, bottom navigation and navigation bar, over a column grid',
      ),
      title: l('Patrones de Material Design', 'Material Design patterns'),
    },
    {
      id: 'ui-kit',
      src: 'ui-design/ui-kit',
      ratio: '1480 / 1540',
      alt: l(
        'UI kit: colores del tema claro, botones activo e inactivo, chips de filtro, inputs vacío, con error y correcto, cards de lugares y publicaciones, navegación inferior, pestañas, buscadores, diálogo de confirmación e íconos',
        'UI kit: light theme colors, active and inactive buttons, filter chips, empty, error and valid inputs, place and post cards, bottom navigation, tabs, search bars, a confirmation dialog and icons',
      ),
      title: l('UI kit', 'UI kit'),
      description: l('Botones, inputs con sus estados, cards, navegación e íconos.', 'Buttons, inputs and their states, cards, navigation and icons.'),
    },
    {
      id: 'screen-search',
      src: 'ui-design/pantalla-buscar',
      ratio: SCREEN,
      device: 'mobile',
      alt: l('Buscador “¿Qué estás buscando?” con filtros rápidos: Sugerencias cerca, Restaurantes y Museos', 'Search “¿Qué estás buscando?” with quick filters: Nearby suggestions, Restaurants and Museums'),
      title: l('Buscar', 'Search'),
    },
    {
      id: 'screen-place',
      src: 'ui-design/pantalla-destino',
      ratio: SCREEN,
      device: 'mobile',
      alt: l('Destino Río Primero en el mapa, con distancia, descripción, fotos y el botón “Agregar parada”', 'Río Primero destination on the map, with distance, description, photos and an “Add stop” button'),
      title: l('Destino', 'Destination'),
    },
    {
      id: 'screen-route',
      src: 'ui-design/pantalla-ruta',
      ratio: SCREEN,
      device: 'mobile',
      alt: l(
        'Pestaña Ruta: 1 h 30 min (140 km), “Ruta apta para vehículos grandes”, botones Iniciar viaje y Finalizar ruta, e indicaciones paso a paso',
        'Route tab: 1 h 30 min (140 km), “Route suitable for large vehicles”, Start trip and End route buttons, and turn-by-turn directions',
      ),
      title: l('Ruta', 'Route'),
    },
    {
      id: 'screen-confirm',
      src: 'ui-design/pantalla-confirmar',
      ratio: SCREEN,
      device: 'mobile',
      alt: l('Diálogo “¿Estás seguro? Si finalizas la ruta sin guardarla la perderás”, con Continuar y Cancelar', 'Dialog “Are you sure? If you end the route without saving it, you’ll lose it”, with Continue and Cancel'),
      title: l('Confirmación', 'Confirmation'),
    },
    {
      id: 'screen-login',
      src: 'ui-design/pantalla-login',
      ratio: SCREEN,
      device: 'mobile',
      alt: l('Inicio de sesión con el logo, “¡Que empiece la aventura!”, correo, contraseña y acceso con Facebook, Google y X', 'Sign-in with the logo, “¡Que empiece la aventura!”, email, password and Facebook, Google and X sign-in'),
      title: l('Iniciar sesión', 'Sign in'),
    },
    {
      id: 'screen-signup',
      src: 'ui-design/pantalla-registro',
      ratio: SCREEN,
      device: 'mobile',
      alt: l('Primer paso del registro: correo validado, contraseña con requisitos cumplidos y aceptación de términos', 'Sign-up step one: validated email, password with its requirements met and terms accepted'),
      title: l('Registro', 'Sign-up'),
    },
    {
      id: 'screen-email',
      src: 'ui-design/pantalla-correo',
      ratio: SCREEN,
      device: 'mobile',
      alt: l('Pantalla “Revisa tu correo” con una ilustración de un sobre y el botón “Abrir app de correo”', '“Check your email” screen with an envelope illustration and an “Open mail app” button'),
      title: l('Verificación', 'Verification'),
    },
    {
      id: 'home',
      src: 'ui-design/inicio-mockup',
      ratio: '1840 / 2133',
      alt: l(
        'Celular en perspectiva con el feed de inicio: una publicación con foto de montaña, likes y comentarios, y debajo una ruta compartida en el mapa',
        'Phone in perspective showing the home feed: a post with a mountain photo, likes and comments, and a route shared on the map below',
      ),
      title: l('Inicio: el feed de la comunidad', 'Home: the community feed'),
    },
  ]),

  // Img/Full/AdobeStock_671465125.png: la escena con la que cierra la presentación original
  ...byCategory('prototype', [
    {
      id: 'in-the-wild',
      src: 'prototype/app-en-ruta',
      ratio: '2 / 1',
      alt: l(
        'Una mano sostiene un celular con la pantalla de inicio de Rodanteros frente a un lago de montaña, con una casa rodante estacionada al fondo',
        'A hand holds a phone with the Rodanteros splash screen in front of a mountain lake, with an RV parked in the background',
      ),
      title: l('Rodanteros, en contexto', 'Rodanteros in context'),
    },
  ]),
]

export const rodanterosCaseStudy: CaseStudyData = {
  projectId: 'rodanteros',
  theme: 'rodanteros',
  basePath: '/images/projects/rodanteros',
  subtitle: l(
    'Una propuesta de aplicación móvil para viajeros en motorhomes, vans y campers, pensada para facilitar la planificación de rutas, descubrir lugares y conectar con otros viajeros.',
    'A mobile app concept for people traveling in motorhomes, vans and campers, designed to make route planning easier, help them discover places and connect them with other travelers.',
  ),
  disciplines: [l('Diseño UX/UI', 'UX/UI design')],
  role: l('Investigación, diseño UX/UI y prototipado', 'Research, UX/UI design and prototyping'),
  type: l('Proyecto final · Diseño UX/UI en Coderhouse', 'Final project · UX/UI Design at Coderhouse'),
  heroMeta: false,
  cover: 'cover',
  media,

  sections: [
    {
      id: 'proyecto',
      nav: l('Proyecto', 'Overview'),
      eyebrow: l('El proyecto', 'The project'),
      titleA: l('Diseñar para quienes llevan', 'Designing for people who'),
      titleB: l('su casa a todas partes', 'take their home everywhere'),
      intro: l(
        'La idea nació de un viaje en casa rodante: un lago escondido que conocí gracias a la recomendación de otro viajero. Rodanteros busca que esas recomendaciones no dependan de la suerte.',
        'The idea came from an RV trip: a hidden lake I found thanks to another traveler’s tip. Rodanteros aims to make those tips something you don’t have to stumble upon by luck.',
      ),
      tone: 'paper',
      blocks: [
        {
          type: 'facts',
          items: [
            { label: l('Año', 'Year'), value: l('2025', '2025') },
            { label: l('Disciplina', 'Discipline'), value: l('Diseño UX/UI', 'UX/UI design') },
            { label: l('Rol', 'Role'), value: l('Investigación, diseño UX/UI y prototipado', 'Research, UX/UI design and prototyping') },
            { label: l('Herramientas', 'Tools'), value: l('Figma, Illustrator, Photoshop', 'Figma, Illustrator, Photoshop') },
            { label: l('Tipo', 'Type'), value: l('Proyecto final del curso de Diseño UX/UI de Coderhouse', 'Final project for Coderhouse’s UX/UI Design course') },
          ],
          note: l('un prototipo, no una app publicada', 'a prototype, not a released app'),
        },
        {
          type: 'needs',
          items: [
            {
              title: l('El problema', 'The problem'),
              text: l(
                'Quienes viajan en casa rodante no tienen una plataforma que reúna información útil para su tipo de viaje. Las comunidades existen, pero están dispersas y desorganizadas.',
                'RV travelers have no single platform with the information their kind of trip needs. Communities exist, but they’re scattered and disorganized.',
              ),
            },
            {
              title: l('El objetivo', 'The goal'),
              text: l(
                'Facilitar la planificación del viaje, descubrir lugares únicos y conectar con otros viajeros o familias viajeras.',
                'Make trip planning easier, help people discover unique places and connect them with other travelers and traveling families.',
              ),
            },
            {
              title: l('La propuesta', 'The concept'),
              text: l(
                'Una app con mapa interactivo, planificación de rutas, una comunidad activa y recursos pensados para casas rodantes.',
                'An app with an interactive map, route planning, an active community and resources built for RVs.',
              ),
            },
          ],
        },
      ],
    },

    {
      id: 'investigacion',
      nav: l('Investigación', 'Research'),
      eyebrow: l('Investigación', 'Research'),
      titleA: l('Entender', 'Understanding'),
      titleB: l('al viajero', 'the traveler'),
      intro: l(
        'Trabajé con Design Thinking. Antes de dibujar una pantalla, busqué qué dicen los usuarios de apps parecidas, cómo se mueve la comunidad rodantera y qué espera quien viaja así.',
        'I followed Design Thinking. Before drawing a single screen, I looked at what users say about similar apps, how the RV community gets together and what people who travel this way expect.',
      ),
      tone: 'paper',
      blocks: [
        {
          type: 'methods',
          items: [
            {
              name: l('Reseñas de apps', 'App reviews'),
              text: l('Comentarios reales de Google Maps y Lambus en Google Play: qué valoran y qué les falta.', 'Real Google Play reviews of Google Maps and Lambus: what people value and what they miss.'),
            },
            {
              name: l('Notas periodísticas', 'News coverage'),
              text: l('Encuentros de rodanteros en Franck y Concordia, con más de 140 y 150 vehículos.', 'RV gatherings in Franck and Concordia, Argentina, with over 140 and 150 vehicles.'),
            },
            {
              name: l('Google Trends', 'Google Trends'),
              text: l('El interés por “Motorhome” se mantuvo estable en cinco años, con un ciclo estacional.', 'Interest in “Motorhome” held steady over five years, with a seasonal cycle.'),
            },
            {
              name: l('Entrevistas', 'Interviews'),
              text: l('Entrevistas cualitativas con 14 preguntas sobre cómo planifican, qué información buscan y cómo se conectan.', 'Qualitative interviews, 14 questions on how they plan, what information they look for and how they connect.'),
            },
          ],
        },
        {
          type: 'gallery',
          items: [
            { id: 'reviews-maps', span: 'half' },
            { id: 'reviews-lambus', span: 'half', drop: true },
          ],
        },
        {
          type: 'insights',
          label: l('Hallazgos', 'Findings'),
          title: l('Tres hallazgos que guiaron el diseño', 'Three findings that shaped the design'),
          text: l('Cada uno se tradujo en una decisión concreta del producto.', 'Each one turned into a concrete product decision.'),
          items: [
            {
              evidence: l('Reseñas · Google Maps y Lambus', 'Reviews · Google Maps & Lambus'),
              finding: l(
                'Armar rutas con varias paradas es lo más valorado, y también donde aparecen los límites: pocas paradas, poco orden cronológico y rutas que no consideran el tamaño del vehículo.',
                'Building routes with several stops is what people value most, and also where the limits show: too few stops, little chronological order and routes that ignore vehicle size.',
              ),
              decision: l(
                'La ruta se arma por paradas: desde cada destino se puede agregar una, y el viaje muestra tiempo, distancia y si es apto para vehículos grandes.',
                'Routes are built from stops: you can add one from any destination, and the trip shows time, distance and whether it suits large vehicles.',
              ),
            },
            {
              evidence: l('Definición del problema · Entrevistas', 'Problem framing · Interviews'),
              finding: l(
                'Las comunidades existen, pero están dispersas. Quienes viajan valoran la conexión con otros viajeros para recibir recomendaciones y compartir experiencias.',
                'Communities exist, but they’re scattered. Travelers value connecting with others to get recommendations and share experiences.',
              ),
              decision: l(
                'Comunidad y mapa conviven en la misma app: el inicio es un feed de viajeros y el mapa está a un toque en la navegación inferior.',
                'Community and map live in the same app: Home is a feed of fellow travelers, and the map is one tap away in the bottom navigation.',
              ),
            },
            {
              evidence: l('Notas · Google Trends · Entrevistas', 'News · Google Trends · Interviews'),
              finding: l(
                'Los encuentros de rodanteros reúnen a más de 140 casas rodantes y el interés se mantiene estable. Lo que se espera de una app ideal: rutas personalizadas, información de destinos y eventos.',
                'RV gatherings draw more than 140 vehicles and interest stays steady. What people expect from an ideal app: personalized routes, destination details and events.',
              ),
              decision: l(
                'Eventos, establecimientos y reseñas entraron como funciones imprescindibles del MVP, junto a la planificación de rutas.',
                'Events, places and reviews became must-have MVP features, alongside route planning.',
              ),
            },
          ],
        },
      ],
    },

    {
      id: 'proceso',
      nav: l('Proceso UX', 'UX Process'),
      eyebrow: l('Del problema a la solución', 'From problem to solution'),
      titleA: l('Ordenar antes', 'Organizing before'),
      titleB: l('de dibujar', 'drawing'),
      intro: l(
        'Con los hallazgos definí para quién diseñaba, qué tenía que existir primero y cómo se iba a encontrar cada cosa.',
        'With the findings in hand, I defined who I was designing for, what had to exist first and how people would find each thing.',
      ),
      tone: 'rose',
      blocks: [
        {
          type: 'personas',
          label: l('User personas', 'User personas'),
          title: l('Dos viajeros, dos formas de planificar', 'Two travelers, two ways of planning'),
          text: l('Basadas en la investigación, cada una con su punto de vista (POV).', 'Grounded in the research, each with their own point of view (POV).'),
          items: [
            {
              photo: 'persona-graciela',
              name: 'Graciela Gómez',
              profile: l('Fotógrafa nómada · 58 años · Buenos Aires', 'Nomadic photographer · 58 · Buenos Aires'),
              need: l(
                'Planificar rutas con paisajes para fotografiar, sumarse a eventos rodanteros y conectar con la comunidad de viajeros.',
                'Plan routes with scenery worth photographing, join RV events and connect with the traveler community.',
              ),
              pain: l(
                'Encontrar información detallada sobre rutas y eventos le lleva mucho tiempo, y no hay una sola fuente confiable.',
                'Finding detailed information on routes and events takes a long time, and there’s no single reliable source.',
              ),
            },
            {
              photo: 'persona-mateo',
              name: 'Mateo Odetti',
              profile: l('Programador, esposo y padre · 38 años', 'Developer, husband and father · 38'),
              need: l(
                'Organizar viajes en familia de forma rápida, con lugares seguros y actividades para sus hijos pequeños.',
                'Plan family trips quickly, with safe places and activities for his young kids.',
              ),
              pain: l(
                'Reunir esa información le lleva un tiempo que no tiene, y en su círculo no hay otras familias viajeras.',
                'Gathering that information takes time he doesn’t have, and there are no other traveling families in his circle.',
              ),
            },
          ],
        },
        { type: 'gallery', items: [{ id: 'storyboard', span: 'full' }] },
        {
          type: 'priorities',
          label: l('MVP', 'MVP'),
          title: l('Qué tenía que existir primero', 'What had to exist first'),
          text: l('Separé lo imprescindible de lo deseable para enfocar la primera versión.', 'I split must-haves from nice-to-haves to keep the first version focused.'),
          must: [
            l('Registro e inicio de sesión', 'Sign-up and sign-in'),
            l('Perfil de usuario', 'User profile'),
            l('Planificación de ruta', 'Route planning'),
            l('Establecimientos', 'Places'),
            l('Condiciones del tráfico en tiempo real', 'Real-time traffic conditions'),
            l('Crear y participar de eventos', 'Create and join events'),
            l('Reseñas', 'Reviews'),
            l('Red social', 'Social feed'),
            l('Chat', 'Chat'),
          ],
          nice: [
            l('Notificaciones personalizadas', 'Personalized notifications'),
            l('Lista de deseos', 'Wishlist'),
            l('Asistente de empaque', 'Packing assistant'),
            l('Suscripciones premium', 'Premium subscriptions'),
            l('Añadir lugares en el mapa', 'Add places to the map'),
            l('Fotos temporales', 'Temporary photos'),
            l('Insignias de nivel', 'Level badges'),
            l('Perfil para dueños de establecimientos', 'Profiles for place owners'),
          ],
        },
        {
          type: 'story',
          media: 'card-sorting',
          compact: true,
          label: l('Card sorting', 'Card sorting'),
          title: l('Agrupar como piensan los usuarios', 'Grouping the way users think'),
          text: l(
            'Un card sorting mostró qué funciones se perciben juntas. Las agrupaciones más claras:',
            'A card sort showed which features people see as belonging together. The clearest clusters:',
          ),
          points: [
            l('Mapa, Ruta, Nueva ruta, Alertas de tráfico y Destinos', 'Map, Route, New route, Traffic alerts and Destinations'),
            l('Paradas, Nueva parada, Parada prolongada y Tiempo de parada', 'Stops, New stop, Extended stop and Stop time'),
            l('Amigos, Seguidores, Seguidos, Perfil y Muro', 'Friends, Followers, Following, Profile and Wall'),
          ],
        },
        {
          type: 'tree',
          label: l('Arquitectura de información', 'Information architecture'),
          title: l('Cuatro puertas de entrada', 'Four ways in'),
          text: l(
            'Con los resultados armé el árbol de una versión de lanzamiento. Sus cuatro ramas se convirtieron en la navegación inferior: Inicio, Mapa, Inbox (el chat) y Perfil (el usuario).',
            'From the results I built the tree for a launch version. Its four branches became the bottom navigation: Home, Map, Inbox (chat) and Profile (user).',
          ),
          original: 'tree-original',
          branches: [
            {
              name: l('Inicio', 'Home'),
              items: [{ name: l('Posts', 'Posts') }, { name: l('Eventos', 'Events') }, { name: l('Búsqueda', 'Search') }],
            },
            {
              name: l('Mapa', 'Map'),
              items: [
                { name: l('Búsqueda', 'Search'), children: [l('Filtros', 'Filters'), l('Destinos', 'Destinations'), l('Según ubicación', 'By location')] },
                { name: l('Resultados', 'Results'), children: [l('Establecimientos', 'Places'), l('Eventos', 'Events'), l('Detalles → Nueva ruta', 'Details → New route')] },
                { name: l('Ruta en curso', 'Route in progress'), children: [l('Paradas', 'Stops'), l('Sugerencias', 'Suggestions'), l('Nueva parada', 'New stop'), l('Alertas', 'Alerts')] },
              ],
            },
            {
              name: l('Chat', 'Chat'),
              items: [{ name: l('Historial de mensajes', 'Message history') }, { name: l('Nuevo mensaje', 'New message') }],
            },
            {
              name: l('Usuario', 'User'),
              items: [
                { name: l('Datos del usuario', 'User details'), children: [l('Configuración', 'Settings')] },
                { name: l('Galería', 'Gallery'), children: [l('Nueva foto', 'New photo')] },
                { name: l('Seguidores', 'Followers') },
                { name: l('Seguidos', 'Following') },
              ],
            },
          ],
        },
        {
          type: 'userflow',
          label: l('User flow', 'User flow'),
          title: l('Comenzar un viaje nuevo', 'Starting a new trip'),
          text: l(
            'El recorrido central de la app, basado en la investigación, los POV, el MVP y la arquitectura.',
            'The app’s core journey, based on the research, the POVs, the MVP and the architecture.',
          ),
          original: 'flow-original',
          phases: [
            {
              title: l('Entrar', 'Get in'),
              steps: [
                { kind: 'screen', label: l('Inicio de sesión', 'Sign-in') },
                { kind: 'decision', label: l('¿Primera vez?', 'First time?') },
                { kind: 'action', label: l('Datos de registro o de login', 'Sign-up or sign-in details') },
                { kind: 'decision', label: l('¿Datos correctos?', 'Details correct?'), note: l('Si no, aparece un error y se corrigen', 'If not, an error shows and they’re corrected') },
                { kind: 'screen', label: l('Home / Inicio', 'Home') },
              ],
            },
            {
              title: l('Buscar', 'Search'),
              steps: [
                { kind: 'screen', label: l('Mapa', 'Map') },
                { kind: 'screen', label: l('Buscador', 'Search') },
                { kind: 'action', label: l('Busca el destino', 'Looks up the destination') },
                { kind: 'screen', label: l('Resultados de la búsqueda', 'Search results') },
                { kind: 'action', label: l('Selecciona el destino', 'Picks the destination') },
                { kind: 'screen', label: l('Información del destino', 'Destination details') },
              ],
            },
            {
              title: l('Planificar e iniciar', 'Plan and start'),
              steps: [
                { kind: 'action', label: l('Inicia nueva ruta o agrega parada', 'Starts a new route or adds a stop') },
                { kind: 'decision', label: l('¿Desea confirmar?', 'Confirm?') },
                { kind: 'screen', label: l('Detalles del viaje', 'Trip details') },
                { kind: 'decision', label: l('¿Desea añadir otra parada?', 'Add another stop?'), note: l('Si dice que sí, vuelve al buscador', 'If yes, back to search') },
                { kind: 'action', label: l('Da inicio al viaje', 'Starts the trip') },
                { kind: 'screen', label: l('Mapa', 'Map') },
              ],
            },
          ],
        },
        {
          type: 'evolution',
          label: l('Wireframes', 'Wireframes'),
          title: l('Del papel a Figma', 'From paper to Figma'),
          text: l(
            'Primero bocetos a mano, después media fidelidad en Figma y, al aplicar los patrones de diseño, alta fidelidad. Algunas pantallas cambiaron bastante en el camino.',
            'Hand sketches first, then mid-fidelity in Figma and, once the design patterns were applied, high fidelity. Some screens changed quite a bit along the way.',
          ),
          stages: [l('A mano', 'Sketch'), l('Media fidelidad', 'Mid-fidelity'), l('Alta fidelidad', 'High-fidelity')],
          rows: [
            { name: l('Registro', 'Sign-up'), media: ['register-sketch', 'register-mid', 'register-high'] },
            { name: l('Mapa', 'Map'), media: ['map-sketch', 'map-mid', 'map-high'] },
          ],
        },
      ],
    },

    {
      id: 'interfaz',
      nav: l('Interfaz', 'UI Design'),
      eyebrow: l('Diseño de interfaz', 'UI design'),
      titleA: l('Fucsia para', 'Fuchsia to'),
      titleB: l('marcar el camino', 'mark the way'),
      intro: l(
        'Tomé Material Design como marco y apps conocidas como referencia, como el mapa de Google Maps. El fucsia marca las acciones principales sobre superficies oscuras.',
        'I used Material Design as the framework and well-known apps as references, such as the Google Maps map. Fuchsia marks the main actions on dark surfaces.',
      ),
      tone: 'night',
      blocks: [
        { type: 'gallery', items: [{ id: 'mockup', span: 'full' }] },
        {
          type: 'spotlight',
          media: 'logo',
          label: l('Imagotipo y app icon', 'Logo and app icon'),
          title: l('Un pin con montañas y un río', 'A pin with mountains and a river'),
          text: l(
            'La “o” se convierte en un pin de ubicación con montañas y un río, y una línea punteada la une con la “x” para sugerir un recorrido. El app icon reutiliza ese pin.',
            'The “o” becomes a location pin with mountains and a river, and a dotted line joins it to the “x” to suggest a journey. The app icon reuses that pin.',
          ),
        },
        {
          type: 'palette',
          label: l('Paleta · tema oscuro', 'Palette · dark theme'),
          title: l('Un solo acento sobre la noche', 'One accent against the night'),
          text: l(
            'Dos temas, claro y oscuro, armados con los roles de color de Material Design. La app usa el oscuro, con el fucsia como único color fuerte.',
            'Two themes, light and dark, built on Material Design color roles. The app uses the dark one, with fuchsia as its only strong color.',
          ),
          note: l('el rosa, por la aventura', 'pink, for adventure'),
          colors: [
            { name: l('Primario', 'Primary'), hex: '#F70385', role: l('Token: Primary', 'Token: Primary') },
            { name: l('Secundario', 'Secondary'), hex: '#550A32', role: l('Token: Secondary', 'Token: Secondary') },
            { name: l('Superficie primaria', 'Primary surface'), hex: '#13000B', role: l('Token: Primary Surface', 'Token: Primary Surface') },
            { name: l('Superficie secundaria', 'Secondary surface'), hex: '#2C1320', role: l('Token: Secondary Surface', 'Token: Secondary Surface') },
            { name: l('Sobre superficie', 'On surface'), hex: '#FFEEF7', role: l('Token: On Primary Surface', 'Token: On Primary Surface') },
          ],
        },
        {
          type: 'story',
          media: 'material',
          label: l('Patrones de diseño', 'Design patterns'),
          title: l('Componentes que ya se conocen', 'Components people already know'),
          text: l(
            'Grilla con márgenes de 16 px, columnas de 20 px y calles de 8 px. Barra superior, cards, botón flotante y navegación inferior siguen Material Design, para que la app se entienda sin explicaciones.',
            'A grid with 16 px margins, 20 px columns and 8 px gutters. Top app bar, cards, floating action button and bottom navigation follow Material Design, so the app makes sense without explanations.',
          ),
          chips: [l('Top app bar', 'Top app bar'), l('Card', 'Card'), l('FAB', 'FAB'), l('Bottom navigation', 'Bottom navigation')],
        },
        { type: 'gallery', items: [{ id: 'ui-kit', span: 'full' }] },
        {
          type: 'flow',
          label: l('Planificar', 'Plan'),
          title: l('Del buscador al viaje', 'From search to trip'),
          text: l(
            'Buscar, ver el destino, sumarlo como parada y salir. La ruta muestra tiempo, distancia y si es apta para vehículos grandes.',
            'Search, check the destination, add it as a stop and go. The route shows time, distance and whether it suits large vehicles.',
          ),
          decision: l(
            'Prevención de errores: antes de finalizar una ruta sin guardar, un diálogo pide confirmación.',
            'Error prevention: before ending an unsaved route, a dialog asks for confirmation.',
          ),
          screens: [
            { id: 'screen-search', step: l('Buscar con filtros rápidos', 'Search with quick filters') },
            { id: 'screen-place', step: l('Ver el destino y agregar parada', 'View the destination and add a stop') },
            { id: 'screen-route', step: l('Revisar la ruta e iniciar el viaje', 'Review the route and start the trip') },
            { id: 'screen-confirm', step: l('Confirmar antes de perder cambios', 'Confirm before losing changes') },
          ],
        },
        {
          type: 'flow',
          label: l('Registro', 'Sign-up'),
          title: l('Entrar sin trabas', 'Getting in without friction'),
          text: l(
            'Inicio de sesión con correo o redes, y un registro en pasos con indicador de progreso.',
            'Sign-in with email or social accounts, and a step-by-step sign-up with a progress indicator.',
          ),
          decision: l(
            'Los requisitos de la contraseña aparecen mientras se escribe, y el correo se valida antes de continuar.',
            'Password requirements show up while typing, and the email is validated before moving on.',
          ),
          screens: [
            { id: 'screen-login', step: l('Iniciar sesión', 'Sign in') },
            { id: 'screen-signup', step: l('Crear la cuenta', 'Create the account') },
            { id: 'screen-email', step: l('Verificar el correo', 'Verify the email') },
          ],
        },
        {
          type: 'spotlight',
          media: 'home',
          reverse: true,
          bare: true,
          label: l('Comunidad', 'Community'),
          title: l('El inicio es la comunidad', 'Home is the community'),
          text: l(
            'El feed reúne lo que comparten otros viajeros: fotos de lugares y rutas trazadas en el mapa, con likes, comentarios y guardado.',
            'The feed gathers what other travelers share: photos of places and routes drawn on the map, with likes, comments and saves.',
          ),
        },
      ],
    },

    {
      id: 'resultado',
      nav: l('Resultado', 'Outcome'),
      eyebrow: l('Prototipo y aprendizajes', 'Prototype & takeaways'),
      titleA: l('Del mapa', 'From map'),
      titleB: l('a la experiencia', 'to experience'),
      intro: l(
        'El resultado es un prototipo navegable en Figma que puse a prueba con usuarios. Rodanteros es un proyecto conceptual: no fue desarrollado ni publicado.',
        'The outcome is a clickable Figma prototype that I tested with users. Rodanteros is a concept project: it wasn’t built or released.',
      ),
      tone: 'paper',
      blocks: [
        {
          type: 'testing',
          label: l('Pruebas de usabilidad', 'Usability testing'),
          title: l('Probado con tres personas', 'Tested with three people'),
          text: l(
            'Pruebas remotas por videollamada con el prototipo de Figma, a partir de un escenario: planificar un viaje corto a Córdoba con una parada en Río Primero.',
            'Remote sessions over video call using the Figma prototype, built around one scenario: planning a short trip to Córdoba with a stop in Río Primero.',
          ),
          aside: l(
            'La evaluación heurística también marcó pendientes: mostrar mejor el estado del sistema y sumar un historial de búsquedas.',
            'The heuristic evaluation flagged open items too: making system status more visible and adding a search history.',
          ),
          tasks: [
            { name: l('Registrarse', 'Sign up'), success: 3, total: 3 },
            { name: l('Explorar la búsqueda del mapa', 'Explore map search'), success: 3, total: 3 },
            { name: l('Buscar un destino e iniciar una ruta', 'Find a destination and start a route'), success: 3, total: 3 },
            { name: l('Agregar una parada e iniciar el viaje', 'Add a stop and start the trip'), success: 1, total: 3 },
          ],
          worked: l(
            'Todas las personas se registraron sin problemas y pudieron explorar la búsqueda de destinos.',
            'Everyone signed up without trouble and was able to explore destination search.',
          ),
          failed: l(
            'A dos de tres les costó encontrar el buscador del mapa y cómo agregar una parada. A todas les resultó confuso iniciar el viaje después de agregarla.',
            'Two of three struggled to find the map search and how to add a stop. All of them found starting the trip after adding one confusing.',
          ),
          next: l(
            'Dar más visibilidad al buscador del mapa, hacer más clara la opción de agregar parada y ordenar el paso para iniciar el viaje.',
            'Make map search more visible, make the add-a-stop option clearer and streamline the step to start the trip.',
          ),
        },
        {
          type: 'spotlight',
          media: 'in-the-wild',
          layout: 'wide',
          label: l('Prototipo', 'Prototype'),
          title: l('Un prototipo para recorrer', 'A prototype to explore'),
          text: l(
            'El prototipo en Figma permite recorrer el registro, la búsqueda en el mapa y la planificación de una ruta con paradas, las mismas tareas de las pruebas.',
            'The Figma prototype walks through sign-up, map search and planning a route with stops, the same tasks used in testing.',
          ),
        },
        {
          type: 'outcome',
          lead: l(
            'Rodanteros me enseñó a diseñar desde la evidencia: las decisiones principales responden a algo que encontré investigando.',
            'Rodanteros taught me to design from evidence: the main decisions answer something I found during research.',
          ),
          text: l(
            'El proyecto recorre investigación, arquitectura de información, flujos, wireframes, interfaz y pruebas. Las pruebas me mostraron que lo que parece claro en el diseño no siempre lo es al usarlo: agregar una parada, la tarea central, fue la que más costó.',
            'The project spans research, information architecture, flows, wireframes, UI and testing. Testing showed me that what looks clear in a design isn’t always clear in use: adding a stop, the core task, was the hardest one.',
          ),
          signoff: {
            note: l('y la ruta sigue…', 'and the road goes on…'),
            text: l('Las recomendaciones de las pruebas son el punto de partida de una próxima iteración.', 'The testing recommendations are the starting point for a next iteration.'),
          },
        },
      ],
    },
  ],

  closing: {
    titleA: l('Recorré el', 'Explore the'),
    titleB: l('prototipo', 'prototype'),
    text: l('Prototipo navegable en Figma. Proyecto conceptual, no publicado.', 'Clickable prototype in Figma. Concept project, not released.'),
  },
}
