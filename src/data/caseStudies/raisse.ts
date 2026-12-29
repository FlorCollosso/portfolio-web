import type { CaseMediaItem, CaseStudyData } from '../../types/caseStudy'
import { byCategory, l } from './compact'

// RAISSË: trabajo práctico de Diseño Gráfico III (papel de seda y etiqueta para dos jabones).
// Los renders salen del visor 3D (public/3d/raisse.html, enlazado en links.model de portfolioData.ts);
// los bocetos, las etiquetas y los papeles, de la presentación. Sus mockups no se usan: tienen textos con errores.

const render = '1408 / 1496'
const sketch = '1.775 / 1'
const label = '2760 / 1040'
const square = '1 / 1'

const media: CaseMediaItem[] = [
  ...byCategory('cover', [
    {
      id: 'jabones',
      src: 'portada/jabones',
      ratio: '2 / 1',
      alt: l(
        'Render de los dos jabones RAISSË de frente: Lavanda, con una etiqueta en forma de flor, y Miel y Cera de Abejas, con una hexagonal',
        'Render of the two RAISSË soaps from the front: Lavanda (lavender), with a flower-shaped label, and Miel y Cera de Abejas (honey and beeswax), with a hexagonal one',
      ),
      title: l('Los dos jabones', 'The two soaps'),
    },
  ]),
  ...byCategory('ux-process', [
    {
      id: 'bocetos-1',
      src: 'proceso/bocetos-1',
      ratio: sketch,
      alt: l('Bocetos a lápiz de las dos etiquetas, una flor y un hexágono, con líneas onduladas en el borde y la faja', 'Pencil sketches of the two labels, a flower and a hexagon, with wavy lines on the border and the band'),
      title: l('Siluetas y faja', 'Shapes and band'),
    },
    {
      id: 'bocetos-2',
      src: 'proceso/bocetos-2',
      ratio: sketch,
      alt: l('Bocetos a lápiz de las mismas siluetas, con una línea curva que hace bucles y termina en un punto', 'Pencil sketches of the same shapes, with a curved line that loops and ends in a dot'),
      title: l('La línea del vuelo', 'The flight line'),
    },
  ]),
  ...byCategory('editorial', [
    {
      id: 'etiqueta-lavanda',
      src: 'etiquetas/lavanda',
      ratio: label,
      alt: l('Arte plano de la etiqueta de Lavanda: frente con forma de flor y faja violeta con ingredientes, advertencias y datos del fabricante', 'Flat artwork for the Lavanda label: flower-shaped front and purple band with ingredients, warnings and maker details'),
      title: l('Lavanda · arte plano', 'Lavanda · flat artwork'),
    },
    {
      id: 'etiqueta-miel',
      src: 'etiquetas/miel',
      ratio: label,
      alt: l('Arte plano de la etiqueta de Miel y Cera de Abejas: frente hexagonal y faja ámbar con la misma información', 'Flat artwork for the Miel y Cera de Abejas label: hexagonal front and amber band with the same information'),
      title: l('Miel y Cera de Abejas · arte plano', 'Miel y Cera de Abejas · flat artwork'),
    },
    {
      id: 'papel-lavanda',
      src: 'papel/lavanda',
      ratio: square,
      alt: l('Estampado del papel de seda de Lavanda: ramas y flores blancas sobre fondo lila', 'Tissue paper pattern for Lavanda: white stems and flowers on a lilac background'),
      title: l('Papel de Lavanda', 'Lavanda paper'),
    },
    {
      id: 'papel-miel',
      src: 'papel/miel',
      ratio: square,
      alt: l('Estampado del papel de seda de Miel y Cera de Abejas: hexágonos amarillos translúcidos sobre blanco', 'Tissue paper pattern for Miel y Cera de Abejas: translucent yellow hexagons on white'),
      title: l('Papel de Miel y Cera de Abejas', 'Miel y Cera de Abejas paper'),
    },
    {
      id: 'lavanda',
      src: 'envoltorio/lavanda',
      ratio: render,
      alt: l('Render del jabón de Lavanda envuelto en papel lila, con la faja violeta y la etiqueta en forma de flor', 'Render of the Lavanda soap wrapped in lilac paper, with the purple band and the flower-shaped label'),
      title: l('Lavanda', 'Lavanda'),
    },
    {
      id: 'miel',
      src: 'envoltorio/miel',
      ratio: render,
      alt: l('Render del jabón de Miel y Cera de Abejas, con la faja ámbar y la etiqueta hexagonal', 'Render of the Miel y Cera de Abejas soap, with the amber band and the hexagonal label'),
      title: l('Miel y Cera de Abejas', 'Miel y Cera de Abejas'),
    },
    {
      id: 'lavanda-dorso',
      src: 'envoltorio/lavanda-dorso',
      ratio: render,
      alt: l('Render del dorso del jabón de Lavanda, con los ingredientes y las advertencias en un recuadro claro', 'Render of the back of the Lavanda soap, with ingredients and warnings in a light box'),
      title: l('Dorso', 'Back'),
    },
    {
      id: 'miel-papel',
      src: 'envoltorio/miel-papel',
      ratio: render,
      alt: l('Render del jabón de Miel y Cera de Abejas solo con el papel de seda, sin la faja', 'Render of the Miel y Cera de Abejas soap in its tissue paper only, without the band'),
      title: l('Sin la faja', 'Without the band'),
    },
  ]),
]

export const raisseCaseStudy: CaseStudyData = {
  projectId: 'raisse',
  theme: 'raisse',
  compact: true,
  basePath: '/images/projects/raisse',
  subtitle: l(
    'Etiquetas troqueladas y papel de seda para dos jabones naturales: Lavanda, y Miel y Cera de Abejas.',
    'Die-cut labels and tissue paper for two natural soaps: Lavanda (lavender), and Miel y Cera de Abejas (honey and beeswax).',
  ),
  disciplines: [l('Packaging', 'Packaging'), l('Etiquetas', 'Labels'), l('Estampado', 'Pattern design'), l('Modelos 3D', '3D models')],
  role: l('Diseño gráfico', 'Graphic design'),
  type: l('Trabajo práctico de Diseño Gráfico III', 'Coursework for Graphic Design III'),
  cover: 'jabones',
  media,
  sections: [
    {
      id: 'concepto',
      nav: l('Concepto', 'Concept'),
      eyebrow: l('Concepto y bocetos', 'Concept and sketches'),
      title: l('Una *abeja* que poliniza una flor', 'A *bee* pollinating a flower'),
      intro: l(
        'La consigna pedía dos jabones en serie, para regalar como muestra en el lanzamiento de la línea. Los uní con esa escena: la flor es la etiqueta de Lavanda, el hexágono del panal es la de Miel, y una línea curva sigue el vuelo entre las dos.',
        'The assignment asked for two soaps in a series, to give away as samples at the line’s launch. That scene connects them: the flower is the Lavanda label, the honeycomb hexagon is the honey one, and a curved line follows the flight between the two.',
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
      id: 'etiquetas',
      nav: l('Etiquetas', 'Labels'),
      eyebrow: l('Etiquetas', 'Labels'),
      title: l('El frente y la *faja* en una sola pieza', 'Front and *band* in a single piece'),
      intro: l(
        'La etiqueta rodea el jabón y cierra el papel. El frente lleva la marca, la variedad y el tipo de piel. Los ingredientes y las advertencias van en el dorso, y los datos del fabricante, en los costados.',
        'The label wraps around the soap and closes the paper. The front carries the brand, the variety and the skin type. Ingredients and warnings go on the back, and the maker’s details on the sides.',
      ),
      tone: 'wall',
      blocks: [
        {
          type: 'gallery',
          items: [
            { id: 'etiqueta-lavanda', span: 'full' },
            { id: 'etiqueta-miel', span: 'full' },
          ],
        },
      ],
    },
    {
      id: 'papel',
      nav: l('Papel', 'Paper'),
      eyebrow: l('Papel de seda', 'Tissue paper'),
      title: l('*Ramas* y panales', '*Stems* and honeycombs'),
      intro: l(
        'Cada papel repite el motivo de su variedad en tonos claros, para que la etiqueta resalte encima.',
        'Each paper repeats its variety’s motif in light tones, so the label stands out on top.',
      ),
      blocks: [
        {
          type: 'gallery',
          items: [
            { id: 'papel-lavanda', span: 'half' },
            { id: 'papel-miel', span: 'half' },
          ],
        },
      ],
    },
    {
      id: 'envoltorio',
      nav: l('Envoltorio', 'Wrapping'),
      eyebrow: l('Resultado', 'Result'),
      title: l('Los jabones *envueltos*', 'The *wrapped* soaps'),
      tone: 'wall',
      blocks: [
        {
          type: 'gallery',
          items: [
            { id: 'lavanda', span: 'half' },
            { id: 'miel', span: 'half' },
            { id: 'lavanda-dorso', span: 'half' },
            { id: 'miel-papel', span: 'half' },
          ],
        },
      ],
    },
  ],
  closing: {
    title: l('Verlos de *cerca*', 'A *closer* look'),
    text: l('En el visor se pueden girar y ver con o sin la etiqueta.', 'In the viewer you can turn them and see them with or without the label. It’s in Spanish.'),
  },
}
