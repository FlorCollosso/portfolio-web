import type { CaseMediaCategory, CaseMediaItem, CaseStudyData } from '../../types/caseStudy'

// Caso de estudio de MR Obras: textos, orden e imágenes en un solo lugar.
// Cinco secciones: proyecto, identidad, UX/UI, comunicación y resultado.
// Para sumar una pieza: exportá el archivo a la carpeta indicada en `src` y completá sus textos.
// Las piezas sin archivo se ven como espacios punteados en desarrollo y no aparecen en producción.

const l = (es: string, en: string) => ({ es, en })

const DESKTOP = '16 / 10'
const MOBILE = '390 / 844'

type Piece = Omit<CaseMediaItem, 'category' | 'order'>

// El orden dentro de cada lista es el orden de visualización.
const byCategory = (category: CaseMediaCategory, items: Piece[]): CaseMediaItem[] =>
  items.map((item, i) => ({ ...item, category, order: i + 1 }))

const media: CaseMediaItem[] = [
  // Pendiente: una composición propia que junte marca y sitio. Mientras falte, se usa la portada del proyecto.
  ...byCategory('cover', [
    {
      id: 'cover',
      src: 'cover',
      ratio: '16 / 9',
      alt: l('Composición de la marca y el sitio de MR Obras', 'Composition of the MR Obras brand and website'),
      title: l('Portada del proyecto', 'Project cover'),
    },
  ]),

  ...byCategory('branding', [
    // Versión institucional, desde Logos/1x/Recurso 31.png
    {
      id: 'logo-main',
      src: 'branding/logo-con-bajada',
      ratio: '1368 / 752',
      alt: l(
        'Logo de MR Obras sobre fondo petróleo con cuadrícula: una casa en perspectiva hecha de barras verticales turquesa, el nombre en dos líneas y debajo la bajada “Construcciones en seco”',
        'MR Obras logo on a dark teal grid background: a house in perspective made of turquoise vertical bars, the name on two lines and the tagline “Construcciones en seco” (dry construction) below',
      ),
      title: l('Logo principal', 'Primary logo'),
    },
    {
      id: 'type-in-use',
      src: 'branding/tipografia-en-uso',
      ratio: '760 / 316',
      alt: l('Título “Steel Framing: construir mejor, en menos tiempo” en Montserrat negra, con la segunda parte en turquesa, y un párrafo en Montserrat regular', 'Headline “Steel Framing: construir mejor, en menos tiempo” in Montserrat Black, its second half in turquoise, above a paragraph in Montserrat Regular'),
      title: l('Montserrat en el sitio', 'Montserrat on the website'),
    },
    // Desde Logos/1x/Recurso 29.png
    {
      id: 'logo-variants',
      src: 'branding/logo-variantes',
      ratio: '1787 / 1003',
      alt: l(
        'Variantes del logo de MR Obras: arriba, la versión apilada sin bajada sobre blanco y el isotipo solo dentro de un círculo blanco sobre agua clara; abajo, la versión horizontal en una línea sobre azul noche',
        'MR Obras logo variations: on top, the stacked version without tagline on white and the standalone symbol inside a white circle on mist; below, the one-line horizontal version on night blue',
      ),
      title: l('Variantes del logo', 'Logo variations'),
      description: l('Apilada, isotipo solo y horizontal, para espacios donde la bajada no entra.', 'Stacked, standalone symbol and horizontal, for spaces where the tagline doesn’t fit.'),
    },
    // Desde Logos/1x/Recurso 33.png
    {
      id: 'applications',
      src: 'branding/aplicaciones',
      ratio: '1376 / 1004',
      alt: l(
        'Piezas de MR Obras: un folleto “Varios modelos de casas prefabricadas en seco”, un encabezado con el logo y los sistemas Steel framing, Drywall y Wood frame, una pieza “Tu vivienda soñada lista en 45 días” y un folleto doble con “Tu casa lista en menos tiempo” y “Ventajas del steel framing”',
        'MR Obras pieces: a flyer “Varios modelos de casas prefabricadas en seco”, a header with the logo and the Steel framing, Drywall and Wood frame systems, a “Tu vivienda soñada lista en 45 días” piece and a two-panel flyer with “Tu casa lista en menos tiempo” and “Ventajas del steel framing”',
      ),
      title: l('Aplicaciones de la marca', 'Brand applications'),
      description: l('Folletos, encabezado y piezas promocionales con la identidad aplicada.', 'Flyers, a header and promotional pieces with the identity applied.'),
    },
  ]),

  ...byCategory('ux-ui', [
    { id: 'home-desktop', src: 'ux-ui/home-desktop', ratio: DESKTOP, device: 'desktop', alt: l('Portada del sitio con el título “Especialistas en construcción en seco en Córdoba” y el botón Solicitar presupuesto', 'Website homepage with the headline “Specialists in dry construction in Córdoba” and a Request a quote button'), title: l('Portada en desktop', 'Homepage on desktop') },
    { id: 'home-mobile', src: 'ux-ui/home-mobile', ratio: MOBILE, device: 'mobile', alt: l('Portada del sitio en un celular', 'Website homepage on a phone'), title: l('Portada en mobile', 'Homepage on mobile') },
    {
      id: 'services-desktop',
      src: 'ux-ui/servicios-desktop',
      ratio: DESKTOP,
      device: 'desktop',
      alt: l('Sección de servicios con una tarjeta grande de casas llave en mano y dos tarjetas menores', 'Services section with a large turnkey homes card and two smaller cards'),
      title: l('Servicios', 'Services'),
      description: l('Casas llave en mano en la tarjeta grande; arquitectura y reformas, en formato menor.', 'Turnkey homes take the large card; architecture and renovations sit in smaller ones.'),
    },
    {
      id: 'works-desktop',
      src: 'results/proyectos-desktop',
      ratio: DESKTOP,
      device: 'desktop',
      alt: l('Sección de obras realizadas con cinco proyectos en una grilla asimétrica', 'Completed works section with five projects in an asymmetric grid'),
      title: l('Obras realizadas', 'Completed works'),
      description: l('Cinco obras en una grilla asimétrica; cada una abre su propia página.', 'Five builds in an asymmetric grid, each linking to its own page.'),
    },
    {
      id: 'models-desktop',
      src: 'ux-ui/tipologias-desktop',
      ratio: DESKTOP,
      device: 'desktop',
      alt: l(
        'Sección “Casas diseñadas para cada etapa de vida”: la ficha de la tipología A compacta, de 36 m², con su lista de características y los botones Consultar tipología y Tour 360°',
        'Section “Homes designed for every stage of life”: the card for model A, the 36 m² compact home, with its feature list and the Ask about this model and 360° tour buttons',
      ),
      title: l('Tipologías en desktop', 'Home models on desktop'),
    },
    {
      id: 'models-mobile',
      src: 'ux-ui/tipologias-mobile',
      ratio: MOBILE,
      device: 'mobile',
      alt: l('La sección de tipologías en un celular, con la ficha de 36 m² y la etiqueta “Entrada ideal”', 'The home models section on a phone, showing the 36 m² card and its “Ideal first home” label'),
      title: l('Tipologías en mobile', 'Home models on mobile'),
    },
    { id: 'contact-desktop', src: 'ux-ui/contacto-desktop', ratio: DESKTOP, device: 'desktop', alt: l('Formulario “Armá tu consulta guiada” con datos de contacto, tipo de obra y etapa del proyecto', 'Guided inquiry form with contact details, type of work and project stage'), title: l('Consulta guiada', 'Guided inquiry') },
    { id: 'contact-mobile', src: 'ux-ui/contacto-mobile', ratio: MOBILE, device: 'mobile', alt: l('Sección de contacto en un celular, con mapa y botón de WhatsApp', 'Contact section on a phone, with a map and WhatsApp button'), title: l('Contacto en mobile', 'Contact on mobile') },
  ]),

  ...byCategory('frontend', [
    { id: 'tour-desktop', src: 'frontend/tour-360-desktop', video: 'frontend/tour-360-demo.mp4', ratio: DESKTOP, device: 'desktop', alt: l('Tour 360° de la tipología de 36 m² abierto en el living, con controles y selector de ambientes', '360° tour of the 36 m² home model open in the living room, with controls and a room selector'), title: l('Tour 360° en desktop', '360° tour on desktop') },
    { id: 'tour-mobile', src: 'frontend/tour-360-mobile', ratio: MOBILE, device: 'mobile', alt: l('Tour 360° en un celular, con la indicación “Arrastrá para recorrer” y el selector de ambientes', '360° tour on a phone, with a “drag to explore” hint and the room selector'), title: l('Tour 360° en mobile', '360° tour on mobile') },
    {
      id: 'layers-desktop',
      src: 'frontend/steel-framing-desktop',
      ratio: DESKTOP,
      device: 'desktop',
      alt: l('Página del sistema constructivo: a la izquierda el título y los beneficios, a la derecha un muro en perspectiva con ocho capas numeradas y la tarjeta de la capa 3, aislación térmica y acústica', 'Building system page: headline and benefits on the left, and on the right a wall in perspective with eight numbered layers and the card for layer 3, thermal and acoustic insulation'),
      title: l('Capas de steel framing en desktop', 'Steel framing layers on desktop'),
    },
    {
      id: 'courses-desktop',
      src: 'frontend/cursos-desktop',
      ratio: DESKTOP,
      device: 'desktop',
      alt: l('Sección “También enseñamos construcción en seco”: una foto grande del curso en obra y, al lado, la propuesta y los contenidos en etiquetas', 'Section “We also teach dry construction”: a large photo of a hands-on class, next to the course description and its topics as tags'),
      title: l('Sección de cursos', 'Courses section'),
    },
  ]),

  // Piezas para Instagram, en el orden del carrusel
  ...byCategory('marketing', [
    {
      id: 'post-why-dry',
      src: 'marketing/carrusel-por-que-construccion-seco',
      ratio: '4 / 5',
      alt: l('Portada de carrusel “Por qué hacer tu casa con la construcción en seco”, sobre fondo azul con una foto de obra de steel framing recortada en círculo', 'Carousel cover “Why build your home with dry construction”, on a blue background with a circular-cropped photo of a steel framing site'),
      title: l('Carrusel informativo', 'Educational carousel'),
      description: l('La foto de obra recortada en círculo deja aire para el título.', 'The site photo, cropped in a circle, leaves room for the headline.'),
    },
    {
      id: 'post-hybrid',
      src: 'marketing/post-sistema-tradicional',
      ratio: '1601 / 2000',
      alt: l('Post “Sistema tradicional con soluciones en steel framing”: frente de una vivienda terminada y tres fotos del interior', 'Post “Traditional build with steel framing solutions”: the front of a finished home and three interior photos'),
      title: l('Obra terminada', 'Finished project'),
      description: l('Fachada arriba y tres interiores debajo, para mostrar la obra completa en una pieza.', 'Façade on top and three interiors below, showing the whole project in one piece.'),
    },
    {
      id: 'story-model-42',
      src: 'marketing/historia-modelo-42',
      ratio: '1125 / 2000',
      alt: l('Historia “Tu vivienda soñada lista en 45 días”: render del modelo de 42 m² con precio y termotanque solar destacados', 'Story “Your dream home ready in 45 days”: render of the 42 m² model with price and solar water heater highlighted'),
      title: l('Historia promocional', 'Promotional story'),
      description: l('Render a pantalla completa; el precio y el extra quedan en dos etiquetas abajo.', 'Full-screen render, with the price and the add-on in two labels at the bottom.'),
    },
    {
      id: 'post-trend',
      src: 'marketing/carrusel-tendencia-construccion-seco',
      ratio: '4 / 5',
      alt: l('Portada de carrusel “Crece la construcción en seco como alternativa frente al aumento en el sector”, con una estructura de techo de acero contra el cielo', 'Carousel cover about dry construction growing as an alternative to rising costs, with a steel roof frame against the sky'),
      title: l('Carrusel de actualidad', 'News carousel'),
      description: l('Título en mayúsculas y la estructura de acero como imagen protagonista.', 'An all-caps headline with the steel frame as the hero image.'),
    },
    {
      id: 'post-training',
      src: 'marketing/post-formacion-steel-framing',
      ratio: '4 / 5',
      alt: l('Post “Formación en steel framing” con una foto de un curso práctico y la etiqueta “Formación práctica en sistemas de construcción en seco”', 'Post “Steel framing training” with a photo of a hands-on class and the label “Hands-on training in dry construction systems”'),
      title: l('Difusión de cursos', 'Course promotion'),
      description: l('La foto real del curso manda; el texto va abajo, sobre un degradé turquesa.', 'The real class photo leads; the text sits below on a turquoise gradient.'),
    },
  ]),
]

export const mrObrasCaseStudy: CaseStudyData = {
  projectId: 'mr-obras',
  basePath: '/images/projects/mr-obras',
  subtitle: l('Marca y sitio web para una constructora de Córdoba especializada en steel framing.', 'Brand and website for a steel framing builder in Córdoba, Argentina.'),
  disciplines: [l('Identidad visual', 'Visual identity'), l('Diseño UX/UI', 'UX/UI design'), l('Desarrollo frontend', 'Frontend development'), l('Comunicación digital', 'Digital communication')],
  role: l('Identidad visual, Diseño UX/UI, Desarrollo frontend, Comunicación digital', 'Visual identity, UX/UI design, Frontend development, Digital communication'),
  type: l('Branding y sitio web corporativo', 'Branding and corporate website'),
  heroMeta: false,
  cover: 'cover',
  media,

  sections: [
    {
      id: 'proyecto',
      nav: l('Proyecto', 'Project'),
      eyebrow: l('El proyecto', 'The project'),
      titleA: l('Construir también', 'Building is also'),
      titleB: l('es comunicar', 'communicating'),
      intro: l(
        'MR Obras necesitaba mostrar sus sistemas constructivos, sus obras y sus servicios de forma clara y visual. Desarrollé su identidad gráfica y la llevé a un sitio pensado para explorar, entender y consultar.',
        'MR Obras needed a clear, visual way to present its building systems, past projects and services. I designed its visual identity and carried it into a website built for exploring, understanding and getting in touch.',
      ),
      tone: 'paper',
      blocks: [
        {
          type: 'facts',
          items: [
            { label: l('Cliente', 'Client'), value: l('MR Obras', 'MR Obras') },
            { label: l('Período', 'Timeline'), value: l('2024 – actualidad', '2024 – present') },
            { label: l('Rol', 'Role'), value: l('Identidad visual, Diseño UX/UI, Desarrollo frontend, Comunicación digital', 'Visual identity, UX/UI design, Frontend development, Digital communication') },
            { label: l('Tipo', 'Type'), value: l('Branding y sitio web corporativo', 'Branding and corporate website') },
          ],
          note: l('del logo al código', 'from logo to code'),
        },
      ],
    },

    {
      id: 'identidad',
      nav: l('Identidad', 'Identity'),
      eyebrow: l('Identidad visual', 'Visual identity'),
      titleA: l('Una marca con', 'A brand with'),
      titleB: l('la estructura a la vista', 'its frame on show'),
      intro: l(
        'Técnica pero cercana: formas firmes, un turquesa que se reconoce de lejos y una sola familia tipográfica que funciona igual en la web y en redes.',
        'Technical but approachable: solid shapes, a turquoise you can spot from a distance and a single typeface that works the same on the website and on social.',
      ),
      tone: 'rose',
      blocks: [
        {
          type: 'spotlight',
          media: 'logo-main',
          label: l('Logo', 'Logo'),
          title: l('Una casa hecha de perfiles', 'A house built from profiles'),
          text: l(
            'El isotipo dibuja una vivienda en perspectiva con barras verticales, como el esqueleto de un muro de steel framing antes de cerrarlo. El nombre va en dos líneas cortas y pesadas, y la bajada “Construcciones en seco”, espaciada y en mayúsculas, dice en una línea qué hace la empresa.',
            'The symbol draws a house in perspective out of vertical bars, like a steel-framed wall before it gets closed up. The name sits on two short, heavy lines, and the tagline “Construcciones en seco” (dry construction), in spaced capitals, says in one line what the company does.',
          ),
          note: l('el sistema constructivo, hecho logo', 'the building system, turned into a logo'),
        },
        { type: 'gallery', items: [{ id: 'logo-variants', span: 'full' }] },
        {
          type: 'palette',
          label: l('Paleta cromática', 'Color palette'),
          title: l('El turquesa marca lo importante', 'Turquoise marks what matters'),
          text: l(
            'Los fondos azul noche y petróleo dan la base técnica. El turquesa se reserva para botones, palabras clave de los títulos y lo que está activo en cada interacción; el agua clara abre las secciones de lectura.',
            'Night blue and petrol backgrounds set a technical base. Turquoise is kept for buttons, key words in headlines and whatever is active in an interaction; mist opens up the reading sections.',
          ),
          colors: [
            { name: l('Azul noche', 'Night blue'), hex: '#0a2538', role: l('Fondos principales', 'Main backgrounds') },
            { name: l('Petróleo', 'Petrol'), hex: '#0d333c', role: l('Superficies y tarjetas', 'Surfaces and cards') },
            { name: l('Turquesa', 'Turquoise'), hex: '#00c4be', role: l('Acento y estados activos', 'Accent and active states') },
            { name: l('Verde agua', 'Teal'), hex: '#019692', role: l('Botones sobre fondo claro', 'Buttons on light backgrounds') },
            { name: l('Agua clara', 'Mist'), hex: '#e6f9f7', role: l('Secciones claras', 'Light sections') },
          ],
        },
        {
          type: 'typeface',
          label: l('Tipografía', 'Typography'),
          title: l('Una familia, todos los niveles', 'One family, every level'),
          text: l(
            'Una sola familia cubre toda la marca, del título de sección a la etiqueta de un botón. La jerarquía sale del peso y el tamaño: Black para títulos, SemiBold y Bold para subtítulos y tarjetas, Regular para leer.',
            'A single family covers the whole brand, from section headlines to button labels. Hierarchy comes from weight and size: Black for headlines, SemiBold and Bold for subheads and cards, Regular for reading.',
          ),
          note: l('una familia, muchos pesos', 'one family, many weights'),
          family: 'Montserrat',
          meta: l('Sans serif geométrica · Google Fonts · 400–900', 'Geometric sans serif · Google Fonts · 400–900'),
          weights: [
            { weight: 400, name: 'Regular' },
            { weight: 600, name: 'SemiBold' },
            { weight: 700, name: 'Bold' },
            { weight: 900, name: 'Black' },
          ],
          accentColor: { light: '#019692', dark: '#00c4be' },
          // Tres niveles, con textos y estilos tomados del sitio publicado
          levels: [
            { level: l('Título', 'Display'), spec: l('Black 900', 'Black 900'), sample: 'Casas diseñadas para cada etapa de vida', accent: 'cada etapa de vida', weight: 900, size: 'display' },
            { level: l('Subtítulo', 'Subheading'), spec: l('SemiBold 600', 'SemiBold 600'), sample: 'Construcción eficiente y moderna', weight: 600, size: 'subhead' },
            { level: l('Texto', 'Body'), spec: l('Regular 400', 'Regular 400'), sample: 'Dos tipologías pensadas para optimizar cada metro cuadrado.', weight: 400, size: 'body' },
          ],
        },
        {
          type: 'spotlight',
          media: 'applications',
          layout: 'wide',
          label: l('Aplicaciones', 'Applications'),
          title: l('La marca fuera de la pantalla', 'The brand off screen'),
          text: l(
            'El mismo sistema sale de la pantalla: los folletos y las piezas promocionales repiten el azul noche, el turquesa en las palabras clave, las fotos recortadas en curva y el código QR que lleva al sitio.',
            'The same system leaves the screen: the flyers and promotional pieces repeat the night blue, turquoise on key words, photos cropped in curves and a QR code that leads to the website.',
          ),
        },
      ],
    },

    {
      id: 'ux-ui',
      nav: l('UX/UI', 'UX/UI'),
      eyebrow: l('Diseño UX/UI', 'UX/UI design'),
      titleA: l('Hacer comprensible', 'Making construction'),
      titleB: l('la construcción', 'easy to grasp'),
      intro: l(
        'Quien entra al sitio casi siempre está evaluando si construir y con qué sistema. La estructura responde en orden: qué hace MR Obras, qué construyó, qué opciones hay y cómo consultar.',
        'Most visitors are still deciding whether to build, and how. The site answers in that order: what MR Obras does, what it has built, which options exist and how to get in touch.',
      ),
      tone: 'paper',
      blocks: [
        {
          type: 'story',
          media: 'home-desktop',
          companion: 'home-mobile',
          label: l('A · Arquitectura y navegación', 'A · Structure & navigation'),
          title: l('Seis secciones, un recorrido', 'Six sections, one path'),
          text: l(
            'La home recorre servicios, obras, tipologías y contacto, en ese orden. Las obras y el sistema constructivo tienen páginas propias, y el pedido de presupuesto y WhatsApp quedan siempre a un toque.',
            'The homepage moves through services, projects, home models and contact, in that order. Projects and the building system get their own pages, and both the quote request and WhatsApp are always one tap away.',
          ),
          chips: [l('Inicio', 'Home'), l('Nosotros', 'About'), l('Proyectos', 'Projects'), l('Servicios', 'Services'), l('Tipologías', 'Home models'), l('Contacto', 'Contact'), l('Sistema constructivo', 'Building system')],
        },
        {
          type: 'gallery',
          items: [
            { id: 'services-desktop', span: 'half' },
            { id: 'works-desktop', span: 'half', drop: true },
          ],
        },
        {
          type: 'story',
          media: 'models-desktop',
          companion: 'models-mobile',
          flip: true,
          label: l('B · Tipologías', 'B · Home models'),
          title: l('Tipologías a la vista', 'The models on display'),
          text: l(
            'Las dos tipologías se comparan con la misma ficha: foto, metros cuadrados, lo que incluye y dos acciones claras, consultar o recorrerla en 360°. En el celular la ficha conserva el orden y los metros quedan sobre la foto.',
            'Both home models share the same card, so they are easy to compare: photo, square meters, what is included and two clear actions, ask about it or explore it in 360°. On phones the card keeps the same order, with the square meters on the photo.',
          ),
        },
        {
          type: 'story',
          media: 'tour-desktop',
          companion: 'tour-mobile',
          dark: true,
          label: l('C · Recorridos 360°', 'C · 360° tours'),
          title: l('Entrar a la casa antes de construirla', 'Step inside before it’s built'),
          text: l(
            'Cada tipología se puede recorrer por dentro: living, dos habitaciones y baño. Mover la vista y pasar de un ambiente a otro da una idea de escala y distribución que un plano no transmite a quien no sabe leerlo.',
            'Every home model can be explored from the inside: living room, two bedrooms and bathroom. Looking around and moving between rooms gives a sense of scale and layout that a floor plan can’t give someone who doesn’t read plans.',
          ),
          points: [
            l('El tour se abre dentro de la ficha, sin salir de la página', 'The tour opens inside the model card, without leaving the page'),
            l('Selector de ambientes debajo del visor', 'Room selector right below the viewer'),
            l('Arrastre, zoom y pantalla completa, también en el celular', 'Drag, zoom and full screen, on phones too'),
          ],
          note: l('un plano que se puede caminar', 'a floor plan you can walk through'),
        },
        {
          type: 'sequence',
          media: 'layers-desktop',
          label: l('D · Capas de steel framing', 'D · Steel framing layers'),
          title: l('Las ocho capas de un muro de steel framing', 'Eight layers of a steel framing wall'),
          text: l(
            'Para explicar cómo se construye un muro de steel framing, diseñé una visualización interactiva de sus ocho capas.',
            'To explain how a steel framing wall is built, I designed an interactive view of its eight layers. Each one can be explored on its own to learn its name and purpose, turning technical information into something more visual and easier to understand.',
          ),
          decisions: [
            {
              title: l('Visualización por capas', 'Layered view'),
              text: l('Permite comprender los componentes del muro y su disposición.', 'Shows what the wall is made of and how the parts are arranged.'),
            },
            {
              title: l('Interacción contextual', 'Contextual interaction'),
              text: l('Al seleccionar una capa, se destaca y aparece su explicación.', 'Selecting a layer highlights it and brings up its explanation.'),
            },
            {
              title: l('Diseño responsive', 'Responsive design'),
              text: l('La experiencia se adapta a distintos dispositivos.', 'The experience adapts to different devices.'),
            },
          ],
          links: [
            { url: 'https://mrobras.com.ar/sistema-constructivo', label: l('Explorar el muro interactivo', 'Explore the interactive wall') },
            { url: 'https://mrobras.com.ar/', label: l('Visitar sitio web', 'Visit website') },
          ],
        },
        {
          type: 'story',
          media: 'contact-desktop',
          companion: 'contact-mobile',
          flip: true,
          label: l('E · Consulta guiada y responsive', 'E · Guided inquiry & responsive'),
          title: l('Consultas que llegan ordenadas', 'Inquiries that arrive sorted'),
          text: l(
            'En lugar de un mensaje en blanco, el formulario pide el tipo de obra y la etapa del proyecto con botones de un toque. Al enviarlo arma un mensaje de WhatsApp con todos los datos, así la primera respuesta ya puede ser concreta. En el celular todo se apila en una columna, con botones cómodos para el pulgar.',
            'Instead of a blank message box, the form asks for the type of work and the project stage with one-tap buttons. On submit it builds a WhatsApp message with every detail, so the first reply can already be specific. On phones everything stacks into one column, with thumb-friendly buttons.',
          ),
          points: [
            l('Tipo de obra: vivienda, ampliación, reforma o consulta general', 'Type of work: new home, extension, renovation or general question'),
            l('Etapa: evaluando, con terreno, con planos o buscando asesoramiento', 'Stage: exploring, has land, has plans or looking for advice'),
          ],
        },
      ],
    },

    {
      id: 'comunicacion',
      nav: l('Comunicación', 'Communication'),
      eyebrow: l('Experiencias digitales y comunicación', 'Digital & communication'),
      titleA: l('Cursos, redes', 'Courses, social'),
      titleB: l('y campañas', 'and campaigns'),
      intro: l(
        'Dos frentes más chicos que completan el trabajo: la sección de capacitaciones del sitio y las piezas para redes.',
        'Two smaller fronts that round out the work: the training section of the website and the social media pieces.',
      ),
      tone: 'wall',
      blocks: [
        {
          type: 'story',
          media: 'courses-desktop',
          compact: true,
          label: l('A · Sección de cursos', 'A · Courses section'),
          title: l('Que las fotos cuenten el curso', 'Let the photos tell it'),
          text: l(
            'MR Obras dicta cursos de construcción en seco para municipios e instituciones de Córdoba. La sección es simple a propósito: una foto grande del curso en obra, una galería que se amplía y los contenidos como etiquetas cortas.',
            'MR Obras runs dry construction courses for municipalities and institutions across Córdoba. The section is deliberately simple: one large photo of a hands-on class, a gallery that opens full size and the course topics as short tags.',
          ),
        },
        {
          type: 'carousel',
          label: l('B · Diseño gráfico y marketing', 'B · Graphic design & marketing'),
          title: l('Posts, carruseles e historias', 'Posts, carousels and stories'),
          text: l(
            'Cambian la foto y el formato, pero se repite el sistema: Montserrat con mucho peso, la palabra clave en turquesa y etiquetas blancas redondeadas para los datos.',
            'The photo and format change, but the system holds: heavy Montserrat, the key word in turquoise and rounded white labels for the details.',
          ),
          items: ['post-why-dry', 'post-hybrid', 'story-model-42', 'post-trend', 'post-training'],
        },
      ],
    },

    {
      id: 'resultado',
      nav: l('Resultado', 'Outcome'),
      eyebrow: l('Resultado y aprendizajes', 'Outcome & takeaways'),
      titleA: l('Del logo', 'From logo'),
      titleB: l('al código', 'to code'),
      tone: 'paper',
      compact: true,
      blocks: [
        {
          type: 'outcome',
          lead: l(
            'Un proyecto que me permitió trabajar el diseño como un sistema completo: desde la identidad visual hasta las experiencias interactivas del sitio.',
            'A project that let me approach design as one complete system, from the visual identity to the interactive experiences on the website.',
          ),
          text: l(
            'El mayor aprendizaje fue entender cómo cada decisión gráfica puede trasladarse a una interfaz funcional. Diseñar y desarrollar me permitió conectar ambas disciplinas, resolver desafíos técnicos y mantener una identidad consistente en cada punto de contacto.',
            'My biggest takeaway was seeing how each graphic decision can carry over into a working interface. Designing and building it myself let me connect both disciplines, work through technical challenges and keep the identity consistent at every touchpoint.',
          ),
          signoff: {
            note: l('Y sigue en obra…', 'Still a work in progress…'),
            text: l(
              'MR Obras es un proyecto en evolución, que sigo acompañando desde el diseño y el desarrollo.',
              'MR Obras keeps evolving, and I’m still on board for both design and development.',
            ),
          },
        },
      ],
    },
  ],

  closing: {
    titleA: l('Miralo', 'See it'),
    titleB: l('funcionando', 'live'),
    text: l('El sitio está publicado y el código se puede revisar.', 'The website is live and the code is open to review.'),
  },
}
