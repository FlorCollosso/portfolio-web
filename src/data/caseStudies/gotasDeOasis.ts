import type { CaseMediaItem, CaseStudyData } from '../../types/caseStudy'
import { byCategory, l } from './compact'

// Gotas de Oasis: trabajo práctico de Diseño Gráfico III (caja, sobre y etiqueta para una línea de té).
// Los renders salen del visor 3D (public/3d/gotas-de-oasis.html, enlazado en links.model de portfolioData.ts);
// los planos y bocetos, de la presentación; las fotos muestran el prototipo impreso.

const box = '1337 / 1496'
const photo = '899 / 1199'
const sketch = '2017 / 1206'

const media: CaseMediaItem[] = [
  ...byCategory('cover', [
    {
      id: 'cajas',
      src: 'portada/cajas',
      ratio: '2560 / 1280',
      alt: l(
        'Render de las cuatro cajas de Gotas de Oasis en fila: Naranja de Invierno y Arándano Encantado, de 20 y de 50 saquitos',
        'Render of the four Gotas de Oasis boxes in a row: Naranja de Invierno (winter orange) and Arándano Encantado (enchanted blueberry), with 20 and 50 tea bags',
      ),
      title: l('Las cuatro cajas', 'The four boxes'),
    },
  ]),
  ...byCategory('ux-process', [
    {
      id: 'bocetos-1',
      src: 'proceso/bocetos-1',
      ratio: sketch,
      alt: l('Tres bocetos a lápiz del frente: botánico simple, arco central y composición asimétrica', 'Three pencil sketches of the front: simple botanical, central arch and asymmetric layout'),
      title: l('Alternativas 1 a 3', 'Options 1 to 3'),
    },
    {
      id: 'bocetos-2',
      src: 'proceso/bocetos-2',
      ratio: sketch,
      alt: l('Dos bocetos a lápiz del frente: uno con marco y arco, otro rodeado de hojas de naranjo', 'Two pencil sketches of the front: one with a frame and an arch, the other surrounded by orange leaves'),
      title: l('Alternativas 4 y 5', 'Options 4 and 5'),
    },
  ]),
  ...byCategory('editorial', [
    {
      id: 'naranja-20',
      src: 'envase/naranja-20',
      ratio: box,
      alt: l('Render de la caja de 20 saquitos de Naranja de Invierno, con el arco abierto y un sobre asomando', 'Render of the 20-bag Naranja de Invierno box, with the arch open and a sachet sticking out'),
      title: l('Naranja de Invierno · 20 saquitos', 'Naranja de Invierno · 20 tea bags'),
    },
    {
      id: 'arandano-20',
      src: 'envase/arandano-20',
      ratio: box,
      alt: l('Render de la caja de 20 saquitos de Arándano Encantado, con el arco abierto y un sobre asomando', 'Render of the 20-bag Arándano Encantado box, with the arch open and a sachet sticking out'),
      title: l('Arándano Encantado · 20 saquitos', 'Arándano Encantado · 20 tea bags'),
    },
    {
      id: 'arandano-50',
      src: 'envase/arandano-50',
      ratio: '1655 / 1232',
      alt: l('Render de la caja de 50 saquitos de Arándano Encantado apoyada con la tapa hacia arriba; el arco queda en un costado', 'Render of the 50-bag Arándano Encantado box lying with its lid facing up; the arch is on one side'),
      title: l('Arándano Encantado · 50 saquitos', 'Arándano Encantado · 50 tea bags'),
    },
    {
      id: 'naranja-50',
      src: 'envase/naranja-50',
      ratio: box,
      alt: l('Render de la caja de 50 saquitos de Naranja de Invierno parada, con el arco al frente', 'Render of the 50-bag Naranja de Invierno box standing up, with the arch at the front'),
      title: l('Naranja de Invierno · 50 saquitos', 'Naranja de Invierno · 50 tea bags'),
    },
    {
      id: 'plano',
      src: 'envase/plano-20',
      ratio: '2863 / 2009',
      alt: l('Parte del plano de la caja de 20 saquitos: el frente con el arco verde y el lateral con el texto de marca y la garantía', 'Part of the flat artwork for the 20-bag box: the front with the green arch, and the side with the brand text and guarantee'),
      title: l('Frente y lateral · arte plano', 'Front and side · flat artwork'),
    },
    {
      id: 'sobres-plano',
      src: 'piezas/sobres-plano',
      ratio: '3180 / 2361',
      alt: l('Arte plano de los sobres y las etiquetas colgantes, con acentos naranja y violeta según el sabor', 'Flat artwork for the sachets and tags, with orange and purple accents for each flavor'),
      title: l('Sobres y etiquetas · arte plano', 'Sachets and tags · flat artwork'),
    },
    {
      id: 'foto-caja',
      src: 'prototipo/caja',
      ratio: '645 / 860',
      alt: l('Foto del prototipo impreso y armado de la caja de 50 saquitos de Naranja de Invierno', 'Photo of the printed and assembled prototype of the 50-bag Naranja de Invierno box'),
      title: l('Caja', 'Box'),
    },
    {
      id: 'foto-sobres',
      src: 'prototipo/sobres',
      ratio: photo,
      alt: l('Foto de los dos sobres impresos sobre una mesa de madera', 'Photo of the two printed sachets on a wooden table'),
      title: l('Sobres', 'Sachets'),
    },
    {
      id: 'foto-etiquetas',
      src: 'prototipo/etiquetas',
      ratio: photo,
      alt: l('Foto de dos saquitos de té con sus etiquetas colgantes, una naranja y otra violeta', 'Photo of two tea bags with their hanging tags, one orange and one purple'),
      title: l('Etiquetas', 'Tags'),
    },
  ]),
]

export const gotasDeOasisCaseStudy: CaseStudyData = {
  projectId: 'gotas-de-oasis',
  theme: 'oasis',
  compact: true,
  basePath: '/images/projects/gotas-de-oasis',
  subtitle: l(
    'Logotipo y packaging para una línea de té negro saborizado: cajas de 20 y 50 saquitos, sobres y etiquetas.',
    'Logo and packaging for a line of flavored black tea: boxes of 20 and 50 tea bags, sachets and tags.',
  ),
  disciplines: [l('Packaging', 'Packaging'), l('Logo', 'Logo'), l('Illustrator', 'Illustrator'), l('Modelos 3D', '3D models')],
  role: l('Diseño gráfico', 'Graphic design'),
  type: l('Trabajo práctico de Diseño Gráfico III', 'Coursework for Graphic Design III'),
  cover: 'cajas',
  media,
  sections: [
    {
      id: 'concepto',
      nav: l('Concepto', 'Concept'),
      eyebrow: l('Concepto y bocetos', 'Concept and sketches'),
      title: l('Jardines *secretos*', 'Secret *gardens*'),
      intro: l(
        'La consigna planteaba una línea nueva para Las Marías, con dos sabores: Naranja de Invierno y Arándano Encantado. Imaginé cada sabor como un jardín y usé un arco como puerta de entrada. De cinco bocetos elegí el arco centrado, porque también podía ser la abertura de la caja.',
        'The assignment called for a new Las Marías line in two flavors: Naranja de Invierno (winter orange) and Arándano Encantado (enchanted blueberry). I imagined each flavor as a garden, with an arch as the way in. Out of five sketches I chose the centered arch, because it could also be the opening of the box.',
      ),
      blocks: [
        {
          type: 'gallery',
          items: [
            { id: 'bocetos-1', span: 'half' },
            { id: 'bocetos-2', span: 'half' },
          ],
        },
      ],
    },
    {
      id: 'envase',
      nav: l('Envase', 'Box'),
      eyebrow: l('Las cajas', 'The boxes'),
      title: l('Un *arco* para sacar los saquitos', 'An *arch* to take out the tea bags'),
      intro: l(
        'El sobre es casi tan ancho como la caja, y un arco angosto lo podía trabar. Por eso extendí la abertura hasta los laterales. La imagen del sabor va arriba del arco, así sigue a la vista después de abrirla.',
        'The sachet is almost as wide as the box, so a narrow arch could make it jam. That’s why I extended the opening to the sides. The flavor image sits above the arch, so it stays visible once the box is open.',
      ),
      tone: 'wall',
      blocks: [
        {
          type: 'gallery',
          items: [
            { id: 'naranja-20', span: 'half' },
            { id: 'arandano-20', span: 'half' },
          ],
        },
        {
          type: 'spotlight',
          media: 'plano',
          label: l('Caja de 20 saquitos', 'Box of 20'),
          title: l('Frente y lateral', 'Front and side'),
          text: l(
            'El frente lleva la marca, el sabor y la imagen sobre un eje central. Los textos de marca, los datos técnicos y las indicaciones de uso se reparten en las otras caras.',
            'The front carries the brand, the flavor and the image along a central axis. Brand copy, technical data and directions are spread across the other faces.',
          ),
        },
        {
          type: 'gallery',
          items: [
            { id: 'arandano-50', span: 'wide' },
            { id: 'naranja-50', span: 'side' },
          ],
        },
      ],
    },
    {
      id: 'sistema',
      nav: l('Sistema', 'System'),
      eyebrow: l('Sistema gráfico', 'Graphic system'),
      title: l('Los colores de *cada sabor*', 'Colors for *each flavor*'),
      blocks: [
        {
          type: 'palette',
          label: l('Paleta', 'Palette'),
          title: l('Verde, marfil y dorado de base', 'Green, ivory and gold as a base'),
          text: l(
            'El logotipo, el fondo marfil, el marco dorado y la franja verde se repiten en toda la línea. Cambian el acento de color y la imagen, y con esas reglas se pueden sumar otros sabores.',
            'The logo, ivory background, gold frame and green band repeat across the line. The accent color and the image change, and the same rules allow for more flavors.',
          ),
          colors: [
            { name: l('Verde oasis', 'Oasis green'), hex: '#546145', role: l('Marca y franja', 'Brand and band') },
            { name: l('Marfil', 'Ivory'), hex: '#F3EEE1', role: l('Fondo', 'Background') },
            { name: l('Oro antiguo', 'Old gold'), hex: '#C5A46D', role: l('Marco', 'Frame') },
            { name: l('Ámbar', 'Amber'), hex: '#D98C42', role: l('Naranja de Invierno', 'Naranja de Invierno') },
            { name: l('Ciruela', 'Plum'), hex: '#764E72', role: l('Arándano Encantado', 'Arándano Encantado') },
          ],
        },
        { type: 'gallery', items: [{ id: 'sobres-plano', span: 'full' }] },
      ],
    },
    {
      id: 'prototipo',
      nav: l('Prototipo', 'Prototype'),
      eyebrow: l('Prototipo', 'Prototype'),
      title: l('Piezas *impresas* y armadas', '*Printed* and assembled'),
      intro: l(
        'La etiqueta repite el color del sabor para reconocerlo cuando el saquito ya está fuera del sobre.',
        'The tag repeats the flavor’s color, so you can still tell which one it is once the tea bag is out of its sachet.',
      ),
      tone: 'wall',
      blocks: [
        {
          type: 'gallery',
          items: [
            { id: 'foto-caja', span: 'third' },
            { id: 'foto-sobres', span: 'third' },
            { id: 'foto-etiquetas', span: 'third' },
          ],
        },
      ],
    },
  ],
  closing: {
    title: l('Las cajas en *3D*', 'The boxes in *3D*'),
    text: l('Se pueden girar, acercar y ver por cada cara.', 'Turn them, zoom in and look at every side. The viewer is in Spanish.'),
  },
}
