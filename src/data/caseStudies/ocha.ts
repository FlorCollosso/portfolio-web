import type { CaseMediaItem, CaseStudyData } from '../../types/caseStudy'
import { byCategory, l } from './compact'

// O'Cha, casa de té: piezas impresas para su inauguración (Práctica Profesionalizante 1).
// Material: "Diseños Finales" (frente y reverso de cada destino, invitación) y la carpeta "Mockups".

const FRONT = '2024 / 2934'
const BACK = '2362 / 3425'
const MOCKUP = '1920 / 1402'

const destinations = [
  { id: 'india', es: 'India', en: 'India', monument: l('el Taj Mahal', 'the Taj Mahal'), tea: l('té negro', 'black tea') },
  { id: 'japon', es: 'Japón', en: 'Japan', monument: l('un torii', 'a torii gate'), tea: l('té verde', 'green tea') },
  { id: 'london', es: 'Londres', en: 'London', monument: l('el Big Ben y la ciudad', 'Big Ben and the skyline'), tea: l('frutos rojos', 'red berries') },
]

const media: CaseMediaItem[] = [
  ...byCategory('cover', [
    {
      id: 'mockup',
      src: 'portada/mockup',
      ratio: MOCKUP,
      alt: l(
        'Mockup en un jardín: la invitación de O’Cha apoyada en una tetera blanca, junto a tazas y la tarjeta de India sobre un mantel',
        'Garden mockup: the O’Cha invitation leaning on a white teapot, next to cups and the India card on a tablecloth',
      ),
      title: l('Mockup', 'Mockup'),
    },
  ]),
  ...byCategory(
    'branding',
    destinations.flatMap((d) => [
      {
        id: `${d.id}-frente`,
        src: `disenos/${d.id}-frente`,
        ratio: FRONT,
        alt: l(
          `Frente de la tarjeta ${d.es}: el logo de O’Cha arriba y la silueta de ${d.monument.es} abajo, rellena con hojas de ${d.tea.es}`,
          `Front of the ${d.en} card: the O’Cha logo at the top and the silhouette of ${d.monument.en} at the bottom, filled with ${d.tea.en} leaves`,
        ),
        title: l(`${d.es} · frente`, `${d.en} · front`),
      },
      {
        id: `${d.id}-reverso`,
        src: `disenos/${d.id}-reverso`,
        ratio: BACK,
        alt: l(
          `Reverso de la tarjeta ${d.es}: la textura de ${d.tea.es} a sangre con el logo circular en la esquina inferior`,
          `Back of the ${d.en} card: a full-bleed ${d.tea.en} texture with the round logo in the bottom corner`,
        ),
        title: l(`${d.es} · reverso`, `${d.en} · back`),
      },
    ]),
  ),
  ...byCategory('editorial', [
    {
      id: 'invitacion',
      src: 'disenos/invitacion',
      ratio: '1500 / 2100',
      alt: l(
        'Invitación “Conoce el mundo con nuestros blends”: título en mayúsculas finas, una taza de té vista desde arriba y hojas sueltas en los bordes',
        'Invitation “Conoce el mundo con nuestros blends”: the title in thin capitals, a cup of tea seen from above and loose leaves along the edges',
      ),
      title: l('Invitación', 'Invitation'),
    },
  ]),
  ...byCategory('marketing', [
    {
      id: 'mockup-negro',
      src: 'mockups/te-negro',
      ratio: MOCKUP,
      alt: l('Las tres piezas de India sobre una mesa, con anís estrellado', 'The three India pieces on a table, with star anise'),
      title: l('Té negro', 'Black tea'),
    },
    {
      id: 'mockup-verde',
      src: 'mockups/te-verde',
      ratio: MOCKUP,
      alt: l('Las tres piezas de Japón entre hojas de té verde y una taza', 'The three Japan pieces among green tea leaves and a cup'),
      title: l('Té verde', 'Green tea'),
    },
    {
      id: 'mockup-frutos',
      src: 'mockups/te-frutos-rojos',
      ratio: MOCKUP,
      alt: l('Las tres piezas de Londres con frutos secos, rodajas de naranja y una taza de té', 'The three London pieces with dried fruit, orange slices and a cup of tea'),
      title: l('Frutos rojos', 'Red berries'),
    },
  ]),
]

export const ochaCaseStudy: CaseStudyData = {
  projectId: 'ocha',
  theme: 'ocha',
  compact: true,
  basePath: '/images/projects/ocha',
  subtitle: l(
    'Tarjetas e invitación para la inauguración de una casa de té: tres destinos, cada uno con su blend.',
    'Cards and an invitation for the opening of a tea house: three destinations, each with its own blend.',
  ),
  disciplines: [l('Diseño gráfico', 'Graphic design'), l('Piezas impresas', 'Print'), l('Illustrator', 'Illustrator'), l('Photoshop', 'Photoshop')],
  role: l('Diseño gráfico', 'Graphic design'),
  type: l('Trabajo práctico · Práctica Profesionalizante 1', 'Class project · Professional Practice 1'),
  cover: 'mockup',
  media,
  sections: [
    {
      id: 'piezas',
      nav: l('Piezas', 'Pieces'),
      eyebrow: l('El diseño', 'The design'),
      titleA: l('Un destino,', 'One destination,'),
      titleB: l('un blend', 'one blend'),
      intro: l(
        'India con té negro, Japón con té verde y Londres con frutos rojos. Cada tarjeta tiene un frente con el monumento y un reverso con la textura del té.',
        'India with black tea, Japan with green tea and London with red berries. Each card has a front with the landmark and a back with the tea texture.',
      ),
      blocks: [
        {
          type: 'gallery',
          // Una columna por destino: el frente arriba y su reverso debajo
          items: [...destinations.map((d) => ({ id: `${d.id}-frente`, span: 'third' as const })), ...destinations.map((d) => ({ id: `${d.id}-reverso`, span: 'third' as const }))],
        },
        {
          type: 'spotlight',
          media: 'invitacion',
          reverse: true,
          // Pieza vertical: más chica y sin marco, para que se lea entera sin ocupar toda la pantalla
          bare: true,
          label: l('La invitación', 'The invitation'),
          title: l('Mucho blanco y una taza', 'Plenty of white and one cup'),
          text: l(
            'La pieza que acompaña a las tres tarjetas. El título va en mayúsculas finas y espaciadas, la taza queda en el centro y las hojas sueltas enmarcan la hoja sin tapar el texto.',
            'The piece that goes with the three cards. The title is set in thin, widely spaced capitals, the cup sits in the middle and loose leaves frame the page without covering the text.',
          ),
        },
      ],
    },
    {
      id: 'decisiones',
      nav: l('Decisiones', 'Decisions'),
      eyebrow: l('Decisiones de diseño', 'Design decisions'),
      titleA: l('Lo que cambia', 'What changes'),
      titleB: l('y lo que no', 'and what stays'),
      tone: 'wall',
      blocks: [
        {
          type: 'needs',
          items: [
            {
              title: l('La silueta es una ventana', 'The silhouette is a window'),
              text: l(
                'El monumento no se dibuja: se recorta y deja ver el té. Así cada tarjeta dice el destino y el blend en la misma forma.',
                'The landmark isn’t drawn: it’s cut out and shows the tea through it. Each card names the destination and the blend in a single shape.',
              ),
            },
            {
              title: l('El reverso es el producto', 'The back is the product'),
              text: l(
                'La textura cubre toda la pieza y el logo circular queda en una esquina. Las tres se distinguen por color sin cambiar la composición.',
                'The texture covers the whole piece and the round logo sits in a corner. The three tell themselves apart by colour without changing the layout.',
              ),
            },
            {
              title: l('Una grilla fija', 'A fixed grid'),
              text: l(
                'Logo arriba al centro, silueta apoyada en el borde inferior, mismo tamaño en las tres tarjetas. Lo único que varía es el té.',
                'Logo top centre, silhouette resting on the bottom edge, same size on all three cards. The only thing that varies is the tea.',
              ),
            },
          ],
        },
      ],
    },
    {
      id: 'aplicacion',
      nav: l('Aplicación', 'In use'),
      eyebrow: l('Resultado', 'Result'),
      titleA: l('Las tres piezas', 'The three pieces'),
      titleB: l('juntas', 'together'),
      intro: l(
        'Frente, invitación y reverso de cada destino, presentados con los ingredientes de su blend.',
        'Front, invitation and back for each destination, shown with the ingredients of its blend.',
      ),
      blocks: [
        {
          type: 'gallery',
          items: [
            { id: 'mockup-negro', span: 'third' },
            { id: 'mockup-verde', span: 'third', drop: true },
            { id: 'mockup-frutos', span: 'third' },
          ],
        },
      ],
    },
  ],
  closing: {
    titleA: l('O’Cha,', 'O’Cha,'),
    titleB: l('casa de té', 'tea house'),
    text: l('La presentación original muestra cada pieza por separado.', 'The original presentation shows each piece on its own.'),
  },
}
