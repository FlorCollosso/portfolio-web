import type { CaseMediaCategory, CaseMediaItem, CaseStudyData } from '../../types/caseStudy'

// Caso editorial de la revista Los Andes: trabajo práctico de Diseñomática 4 (2024).
// Todo sale del material original: las 12 páginas exportadas en JPG y el paquete de InDesign (IDML).
// Las medidas de la retícula y los estilos tipográficos se leyeron del IDML; no hay valores estimados.

const l = (es: string, en: string) => ({ es, en })

const PAGE = '1748 / 2480'
const SPREAD = '3496 / 2480'

type Piece = Omit<CaseMediaItem, 'category' | 'order'>

const byCategory = (category: CaseMediaCategory, items: Piece[]): CaseMediaItem[] =>
  items.map((item, i) => ({ ...item, category, order: i + 1 }))

// Qué muestra cada página, para el texto alternativo
const pageContent: { es: string; en: string }[] = [
  {
    es: 'Tapa: el título Los Andes sobre Machu Picchu y un cóndor, con los titulares “Machu Picchu y el Valle Sagrado”, “Top 5 destinos” y “Biodiversidad única”',
    en: 'Cover: the Los Andes masthead over Machu Picchu and a condor, with the headlines “Machu Picchu y el Valle Sagrado”, “Top 5 destinos” and “Biodiversidad única”',
  },
  { es: 'Índice “Contenido” con las tres secciones, sobre una foto de la cordillera nevada', en: '“Contenido” contents page with the three sections, over a photo of snowy peaks' },
  { es: 'Apertura “Laguna de Quilotoa, el espejo de los Andes” con foto a sangre y texto en tres columnas', en: '“Laguna de Quilotoa, el espejo de los Andes” opener with a full-bleed photo and three-column text' },
  { es: 'Nota “Machu Picchu y el Valle Sagrado”: tres columnas, dos fotos y una cita destacada en un recuadro celeste', en: '“Machu Picchu y el Valle Sagrado” article: three columns, two photos and a pull quote in a light-blue box' },
  { es: 'Nota “Las montañas nevadas y glaciares en el sur” sobre fondo celeste, con foto del Aconcagua', en: '“Las montañas nevadas y glaciares en el sur” article on a blue background, with a photo of Aconcagua' },
  { es: 'Foto a página completa de un tejido andino, con el recuadro “Dato curioso”', en: 'Full-page photo of Andean weaving, with a “Dato curioso” box' },
  { es: 'Nota “Los Quechua y los Aimara, tradiciones andinas”, con el tejido que continúa desde la página anterior', en: '“Los Quechua y los Aimara, tradiciones andinas” article, with the weaving continuing from the previous page' },
  { es: 'Nota “Chan Chan, reino de barro y oro”, con foto de los relieves de barro y una figura recortada', en: '“Chan Chan, reino de barro y oro” article, with a photo of the mud reliefs and a cut-out figure' },
  { es: 'Nota “Parques naturales andinos, biodiversidad única”, con tres fotos de montañas y glaciares', en: '“Parques naturales andinos, biodiversidad única” article, with three photos of mountains and glaciers' },
  { es: 'Nota “Fauna de los Andes y actividades de observación”, con llamas, flamencos y texto en tres columnas', en: '“Fauna de los Andes y actividades de observación” article, with llamas, flamingos and three-column text' },
  { es: 'Lista numerada “Top 5 lugares más increíbles para la aventura andina”, con fotos de cada destino', en: 'Numbered list “Top 5 lugares más increíbles para la aventura andina”, with photos of each place' },
  { es: 'Contratapa: el Valle de la Luna en Bolivia, el anuncio de la próxima edición y los datos de contacto', en: 'Back cover: the Valle de la Luna in Bolivia, the next-issue teaser and contact details' },
]

const media: CaseMediaItem[] = [
  ...byCategory('cover', [
    {
      id: 'cover',
      src: 'cover/revista',
      ratio: '2200 / 1512',
      alt: l(
        'La revista Los Andes: la tapa con Machu Picchu junto a una doble página abierta con la nota de Machu Picchu y la de las montañas nevadas',
        'Los Andes magazine: the Machu Picchu cover next to an open spread with the Machu Picchu and snowy mountains articles',
      ),
      title: l('Los Andes', 'Los Andes'),
    },
  ]),
  ...byCategory(
    'editorial',
    pageContent.map((content, i) => {
      const n = String(i + 1).padStart(2, '0')
      return {
        id: `p${n}`,
        src: `paginas/p${n}`,
        ratio: PAGE,
        alt: l(`Página ${i + 1}. ${content.es}`, `Page ${i + 1}. ${content.en}`),
        title: l(`Página ${i + 1}`, `Page ${i + 1}`),
      }
    }),
  ),
  ...byCategory('editorial', [
    {
      id: 'spread-04',
      src: 'dobles/doble-04-05',
      ratio: SPREAD,
      alt: l(`Doble página 4 y 5. ${pageContent[3].es}. ${pageContent[4].es}`, `Spread 4–5. ${pageContent[3].en}. ${pageContent[4].en}`),
      title: l('Doble página 4–5', 'Spread 4–5'),
    },
    {
      id: 'spread-06',
      src: 'dobles/doble-06-07',
      ratio: SPREAD,
      alt: l(
        'Doble página 6 y 7: la foto de un tejido andino ocupa toda la página izquierda y continúa en el borde de la derecha, donde empieza la nota sobre los Quechua y los Aimara',
        'Spread 6–7: a photo of Andean weaving fills the left page and carries over onto the edge of the right one, where the article on the Quechua and Aymara begins',
      ),
      title: l('Doble página 6–7', 'Spread 6–7'),
    },
    {
      id: 'spread-02',
      src: 'dobles/doble-02-03',
      ratio: SPREAD,
      alt: l(`Doble página 2 y 3. ${pageContent[1].es}. ${pageContent[2].es}`, `Spread 2–3. ${pageContent[1].en}. ${pageContent[2].en}`),
      title: l('Doble página 2–3', 'Spread 2–3'),
    },
    {
      id: 'spread-08',
      src: 'dobles/doble-08-09',
      ratio: SPREAD,
      alt: l(`Doble página 8 y 9. ${pageContent[7].es}. ${pageContent[8].es}`, `Spread 8–9. ${pageContent[7].en}. ${pageContent[8].en}`),
      title: l('Doble página 8–9', 'Spread 8–9'),
    },
    {
      id: 'spread-10',
      src: 'dobles/doble-10-11',
      ratio: SPREAD,
      alt: l(`Doble página 10 y 11. ${pageContent[9].es}. ${pageContent[10].es}`, `Spread 10–11. ${pageContent[9].en}. ${pageContent[10].en}`),
      title: l('Doble página 10–11', 'Spread 10–11'),
    },
    {
      id: 'toc',
      src: 'detalles/indice',
      ratio: '1315 / 1210',
      alt: l(
        'Detalle del índice: las tres secciones en celeste y en mayúsculas, cada nota con su número de página y los subtítulos en gris',
        'Contents detail: the three sections in blue capitals, each article with its page number and subheads in gray',
      ),
      title: l('Índice', 'Contents'),
    },
    {
      id: 'top5',
      src: 'detalles/top5',
      ratio: '1748 / 1240',
      alt: l(
        'Detalle de la página 11: la lista numerada del 01 al 05 con números blancos sobre cuadrados negros, junto al título “Top 5 lugares más increíbles para la aventura andina”',
        'Page 11 detail: the numbered list from 01 to 05 with white numbers on black squares, next to the headline “Top 5 lugares más increíbles para la aventura andina”',
      ),
      title: l('Top 5', 'Top 5'),
    },
  ]),
]

export const losAndesCaseStudy: CaseStudyData = {
  projectId: 'los-andes',
  theme: 'andes',
  basePath: '/images/projects/los-andes',
  subtitle: l(
    'Revista de turismo de doce páginas sobre destinos, culturas y biodiversidad de la cordillera, diseñada y diagramada en InDesign.',
    'A twelve-page travel magazine about the destinations, cultures and wildlife of the Andes, designed and laid out in InDesign.',
  ),
  disciplines: [l('Diseño editorial', 'Editorial design')],
  role: l('Diseño editorial y diagramación', 'Editorial design and layout'),
  type: l('Trabajo práctico', 'Coursework'),
  heroMeta: false,
  cover: 'cover',
  media,
  sections: [
    {
      id: 'revista',
      nav: l('Revista', 'Magazine'),
      eyebrow: l('La revista', 'The magazine'),
      titleA: l('Un recorrido', 'A journey'),
      titleB: l('por la cordillera', 'through the Andes'),
      intro: l(
        'Los Andes es una revista de turismo en formato A5: primera edición, octubre de 2024. En doce páginas recorre lagunas, ciudades incas, glaciares, pueblos y fauna de Ecuador, Perú, Bolivia, Chile y Argentina, ordenados en tres secciones.',
        'Los Andes is an A5 travel magazine: first issue, October 2024. In twelve pages it covers lakes, Inca cities, glaciers, peoples and wildlife across Ecuador, Peru, Bolivia, Chile and Argentina, organized into three sections.',
      ),
      tone: 'paper',
      blocks: [
        {
          type: 'facts',
          items: [
            { label: l('Año', 'Year'), value: l('2024', '2024') },
            { label: l('Tipo', 'Type'), value: l('Trabajo práctico de Diseñomática 4', 'Coursework for Diseñomática 4') },
            { label: l('Rol', 'Role'), value: l('Diseño editorial, portada y diagramación', 'Editorial design, cover and layout') },
            { label: l('Herramientas', 'Tools'), value: l('InDesign, Photoshop', 'InDesign, Photoshop') },
            { label: l('Formato', 'Format'), value: l('A5 · 12 páginas', 'A5 · 12 pages') },
          ],
        },
        {
          type: 'magazine',
          label: l('Hojeala', 'Flip through it'),
          title: l('La revista, página por página', 'The magazine, page by page'),
          text: l(
            'De la tapa a la contratapa, en el orden en que se lee. Tocá el borde de una página o usá las flechas para pasar; “Leer de cerca” abre las páginas a tamaño completo.',
            'From cover to back cover, in reading order. Tap the edge of a page or use the arrows to turn it; “Read up close” opens the pages at full size.',
          ),
          pages: ['p01', 'p02', 'p03', 'p04', 'p05', 'p06', 'p07', 'p08', 'p09', 'p10', 'p11', 'p12'],
        },
      ],
    },

    {
      id: 'reticula',
      nav: l('Retícula', 'Grid'),
      eyebrow: l('Estructura', 'Structure'),
      titleA: l('Tres columnas', 'Three columns'),
      titleB: l('y una línea base', 'and a baseline'),
      tone: 'wall',
      blocks: [
        {
          type: 'grid',
          media: 'spread-04',
          label: l('Retícula', 'Grid'),
          title: l('Todo apoyado en la misma estructura', 'Everything on the same structure'),
          text: l(
            'Las doce páginas comparten una retícula de tres columnas con márgenes iguales y una línea base de 12 puntos. Cada sección tiene su página maestra. Las fotos y los textos ocupan una, dos o tres columnas, y eso da variedad sin perder el orden.',
            'All twelve pages share a three-column grid with even margins and a 12-point baseline. Each section has its own master page. Photos and text span one, two or three columns, which adds variety without losing order.',
          ),
          page: { width: 420, height: 595, margin: 36, columns: [0, 108.28, 119.62, 227.91, 239.24, 347.53], baseline: 12, baselineStart: 36 },
          specs: [
            { label: l('Formato', 'Format'), value: l('A5 · 148 × 210 mm', 'A5 · 148 × 210 mm') },
            { label: l('Márgenes', 'Margins'), value: l('12,7 mm (36 pt)', '12.7 mm (36 pt)') },
            { label: l('Columnas', 'Columns'), value: l('3, medianil de 4 mm', '3, 4 mm gutter') },
            { label: l('Línea base', 'Baseline'), value: l('12 pt', '12 pt') },
            { label: l('Páginas maestras', 'Master pages'), value: l('3, una por sección', '3, one per section') },
          ],
        },
        {
          type: 'spotlight',
          media: 'spread-06',
          layout: 'wide',
          label: l('Doble página', 'Spread'),
          title: l('Una foto que cruza el lomo', 'A photo across the spine'),
          text: l(
            'La sección de culturas abre con un tejido andino a página completa que sigue en el borde de la página de enfrente. La imagen une las dos páginas y anticipa el tema de la nota.',
            'The culture section opens with Andean weaving on a full page that carries over onto the edge of the facing page. The image ties both pages together and sets up the article.',
          ),
        },
      ],
    },

    {
      id: 'tipografia',
      nav: l('Tipografía', 'Type'),
      eyebrow: l('Tipografía', 'Typography'),
      titleA: l('Títulos que pesan,', 'Heavy headlines,'),
      titleB: l('texto que se lee', 'readable text'),
      tone: 'paper',
      blocks: [
        {
          type: 'typeface',
          label: l('Jerarquía', 'Hierarchy'),
          title: l('Dos familias, estilos de párrafo', 'Two families, paragraph styles'),
          text: l(
            'Montserrat arma los niveles de título y Open Sans se ocupa de la lectura. Cada nivel es un estilo de párrafo de InDesign, así que se repite igual en todas las notas.',
            'Montserrat builds the headline levels and Open Sans handles reading. Each level is an InDesign paragraph style, so it repeats the same way in every article.',
          ),
          family: 'Montserrat',
          meta: l('Títulos y subtítulos · Open Sans para el texto', 'Headlines and subheads · Open Sans for body text'),
          weights: [
            { weight: 400, name: 'Regular' },
            { weight: 600, name: 'SemiBold' },
            { weight: 700, name: 'Bold' },
            { weight: 900, name: 'Black' },
          ],
          accentColor: { light: '#0277b3', dark: '#4fc0f2' },
          levels: [
            { level: l('Título', 'Headline'), spec: l('Montserrat Black 32/34', 'Montserrat Black 32/34'), sample: 'Laguna de Quilotoa', weight: 900, size: 'display', caps: true },
            { level: l('Subtítulo', 'Subhead'), spec: l('Montserrat Bold 8 · celeste', 'Montserrat Bold 8 · blue'), sample: 'La joya de los incas', accent: 'La joya de los incas', weight: 700, size: 'title', caps: true },
            {
              level: l('Texto', 'Body'),
              spec: l('Open Sans 8/9', 'Open Sans 8/9'),
              sample: 'Ubicada a más de 2,400 metros sobre el nivel del mar en el corazón de los Andes peruanos, es una de las maravillas del mundo moderno.',
              weight: 400,
              size: 'body',
              family: 'Open Sans',
            },
          ],
        },
        {
          type: 'story',
          media: 'toc',
          label: l('Índice', 'Contents'),
          title: l('Un índice con sus propios estilos', 'Contents with their own styles'),
          text: l(
            'El índice tiene tres estilos de párrafo: la sección en Montserrat Black celeste, cada nota en SemiBold con su número de página y los subtítulos en Regular gris. Además, cada página lleva su folio con el nombre de la sección.',
            'The contents page has three paragraph styles: the section in blue Montserrat Black, each article in SemiBold with its page number and the subheads in gray Regular. Each page also carries a folio with the section name.',
          ),
          compact: true,
        },
      ],
    },

    {
      id: 'ritmo',
      nav: l('Ritmo', 'Rhythm'),
      eyebrow: l('Ritmo visual', 'Visual rhythm'),
      titleA: l('Cambiar el paso', 'Changing pace'),
      titleB: l('sin perder el hilo', 'without losing the thread'),
      intro: l(
        'Las páginas alternan fotos a sangre, fondos celestes y páginas de texto en columnas. El celeste de la marca vuelve en títulos, recuadros y el índice, y une las tres secciones.',
        'Pages alternate full-bleed photos, blue backgrounds and text pages in columns. The magazine’s blue returns in headlines, boxes and the contents page, tying the three sections together.',
      ),
      tone: 'wall',
      blocks: [
        {
          type: 'carousel',
          items: ['spread-02', 'spread-08', 'spread-10'],
          label: l('Dobles páginas', 'Spreads'),
          title: l('Aperturas y notas', 'Openers and articles'),
          text: l(
            'Cada nota abre con un título grande sobre la foto o encima de las columnas, y la lista final cambia el formato: cinco destinos numerados con su imagen.',
            'Each article opens with a large headline over the photo or above the columns, and the closing list changes format: five numbered destinations, each with its image.',
          ),
        },
        {
          type: 'spotlight',
          media: 'top5',
          layout: 'wide',
          label: l('Lista numerada', 'Numbered list'),
          title: l('Top 5, de un vistazo', 'Top 5 at a glance'),
          text: l(
            'Los números en cuadrados negros ordenan la lectura entre las columnas de texto y las fotos de cada destino, del desierto de Atacama a Torres del Paine.',
            'Numbers in black squares guide the reader between the text columns and the photos of each place, from the Atacama desert to Torres del Paine.',
          ),
        },
      ],
    },
  ],
  closing: {
    titleA: l('Los Andes', 'Los Andes'),
    titleB: l('edición #01', 'issue #01'),
    text: l('Revista de turismo · Trabajo práctico de Diseñomática 4 · 2024', 'Travel magazine · Diseñomática 4 coursework · 2024'),
  },
}
