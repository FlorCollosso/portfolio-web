import type { CaseMediaItem, CaseStudyData } from '../../types/caseStudy'
import { byCategory, l } from './compact'

// Stand UNC: gráfica de entorno para un stand de la Facultad de Ciencias Químicas (UNC).
// Trabajo práctico de Diseño Gráfico II (Colegio Universitario IES, 2025). Es una propuesta: no se construyó.
// Las paredes salen de "Stand.ai", que tiene la frase corregida; los cubos y la indumentaria, de "Presentación SP3.pdf";
// la pared izquierda, de "finales.pdf"; el juego de los cubos, del informe "SP3.pdf"; las vistas del stand, de los renders de "Stand_FCQ_cuatro_vistas.png".

const media: CaseMediaItem[] = [
  ...byCategory('cover', [
    {
      id: 'frente',
      src: 'portada/render-frente',
      ratio: '1594 / 1150',
      alt: l(
        'Render del stand visto de frente: tres paredes gráficas en azul, la tabla periódica al fondo, las franjas de color de las carreras a la derecha y el isotipo de la Facultad de Ciencias Químicas sobre el friso',
        'Render of the stand seen from the front: three blue graphic walls, the periodic table at the back, the coloured degree strips on the right and the Faculty of Chemical Sciences symbol on the top band',
      ),
      title: l('Vista frontal', 'Front view'),
    },
  ]),
  ...byCategory('editorial', [
    {
      id: 'pared-central',
      src: 'grafica/pared-central',
      ratio: '2580 / 1410',
      alt: l(
        'Arte de la pared central: panel de Marie Curie, tabla periódica interactiva por colores, instrucciones, cartel de Información y la frase “Empieza con curiosidad, lo demás es química”',
        'Back wall artwork: Marie Curie panel, colour-coded interactive periodic table, instructions, an Information sign and the line “Empieza con curiosidad, lo demás es química” (it starts with curiosity, the rest is chemistry)',
      ),
      title: l('Pared central', 'Back wall'),
    },
    {
      id: 'pared-institucional',
      src: 'grafica/pared-institucional',
      ratio: '2580 / 1887',
      alt: l(
        'Arte de la pared izquierda, “Una mirada hacia adentro”: tres columnas de texto sobre la Facultad, sus carreras y sus egresados, y cuatro fotos circulares de estudiantes y visitantes con microscopios y material de laboratorio',
        'Left wall artwork, “Una mirada hacia adentro” (a look inside): three columns of text about the Faculty, its degrees and its graduates, and four round photos of students and visitors with microscopes and lab equipment',
      ),
      title: l('Pared institucional', 'Institutional wall'),
    },
    {
      id: 'pared-carreras',
      src: 'grafica/pared-carreras',
      ratio: '2580 / 1887',
      alt: l(
        'Arte de la pared derecha: panel de Mendeléyev y cuatro franjas verticales, Química en amarillo, Bioquímica en verde, Biotecnología en turquesa y Farmacia en azul',
        'Right wall artwork: Mendeleev panel and four vertical strips, Chemistry in yellow, Biochemistry in green, Biotechnology in turquoise and Pharmacy in blue',
      ),
      title: l('Pared de carreras', 'Degrees wall'),
    },
    {
      id: 'cubos',
      src: 'piezas/cubos',
      ratio: '4 / 3',
      alt: l(
        'Dos caras del prototipo del cubo del hidrógeno: el símbolo con el retrato de un científico, y los datos curiosos',
        'Two views of the hydrogen cube prototype: the symbol with a scientist’s portrait, and the fun facts',
      ),
      title: l('Prototipo del cubo', 'Cube prototype'),
    },
    {
      id: 'indumentaria',
      src: 'piezas/indumentaria',
      ratio: '4 / 3',
      alt: l(
        'Guardapolvo blanco con el logo de la Facultad en el bolsillo y remera turquesa con fórmulas químicas estampadas',
        'White lab coat with the Faculty logo on the pocket, and a teal T-shirt printed with chemical formulas',
      ),
      title: l('Indumentaria del equipo', 'Staff clothing'),
    },
    {
      id: 'izquierda',
      src: 'espacio/render-izquierda',
      ratio: '1594 / 1112',
      alt: l(
        'Render del stand visto desde la izquierda: las cuatro franjas de color de las carreras y el panel de Mendeléyev, con el friso y el isotipo adelante',
        'Render of the stand seen from the left: the four coloured degree strips and the Mendeleev panel, with the top band and the symbol in front',
      ),
      title: l('Perspectiva izquierda', 'Left perspective'),
    },
    {
      id: 'derecha',
      src: 'espacio/render-derecha',
      ratio: '1594 / 1112',
      alt: l(
        'Render del stand visto desde la derecha: la pared institucional, con textos y fotos circulares, y el panel de Marie Curie',
        'Render of the stand seen from the right: the institutional wall, with text and round photos, and the Marie Curie panel',
      ),
      title: l('Perspectiva derecha', 'Right perspective'),
    },
  ]),
]

export const standUncCaseStudy: CaseStudyData = {
  projectId: 'stand-unc',
  theme: 'unc',
  compact: true,
  basePath: '/images/projects/stand-unc',
  subtitle: l(
    'Propuesta académica de gráfica y señalética para un stand de la Facultad de Ciencias Químicas de la Universidad Nacional de Córdoba (UNC).',
    'Academic proposal for the graphics and signage of a stand for the Faculty of Chemical Sciences at Universidad Nacional de Córdoba (UNC).',
  ),
  disciplines: [l('Gráfica de entorno', 'Environmental graphics'), l('Señalética', 'Signage'), l('Render 3D', '3D render'), l('Illustrator', 'Illustrator')],
  role: l('Diseño gráfico y señalética', 'Graphic design and signage'),
  type: l('Trabajo académico · Propuesta', 'Academic project · Proposal'),
  cover: 'frente',
  media,
  sections: [
    {
      id: 'concepto',
      nav: l('Concepto', 'Concept'),
      eyebrow: l('Concepto', 'Concept'),
      titleA: l('Empieza', 'It starts'),
      titleB: l('con curiosidad', 'with curiosity'),
      intro: l(
        'La propuesta es para un stand de 4 × 3 m en la Muestra de Carreras de la UNC, donde la gente pasa rápido y muchas instituciones compiten por su atención. La frase “Empieza con curiosidad, lo demás es química” ordena todo: una tabla periódica para jugar al fondo y la información a los costados.',
        'The proposal is for a 4 × 3 m stand at the UNC degree fair, where people walk by quickly and many institutions compete for attention. The line “It starts with curiosity, the rest is chemistry” sets the order: a periodic table to play with at the back, and the information on the sides.',
      ),
      blocks: [{ type: 'gallery', items: [{ id: 'pared-central', span: 'full' }] }],
    },
    {
      id: 'diseno',
      nav: l('Diseño', 'Design'),
      eyebrow: l('Diseño y aplicación', 'Design and application'),
      titleA: l('Dos paredes', 'Two walls'),
      titleB: l('para informarse', 'to find out more'),
      tone: 'wall',
      blocks: [
        {
          type: 'spotlight',
          media: 'pared-institucional',
          label: l('Pared izquierda', 'Left wall'),
          title: l('Una mirada hacia adentro', 'A look inside'),
          text: l(
            'Presenta la Facultad en tres columnas: quiénes son, qué carreras ofrecen y dónde trabajan sus egresados. Las fotos circulares muestran a la gente y los laboratorios. Acá estaría la zona de informes, con una persona para responder consultas.',
            'It introduces the Faculty in three columns: who they are, which degrees they offer and where graduates work. The round photos show the people and the labs. The information desk would be here, with one person answering questions.',
          ),
        },
        {
          type: 'spotlight',
          media: 'pared-carreras',
          reverse: true,
          label: l('Pared derecha', 'Right wall'),
          title: l('Un color por carrera', 'One colour per degree'),
          text: l(
            'Cuatro franjas verticales separan Química, Bioquímica, Biotecnología y Farmacia. Los recuadros grises marcan el lugar de los folletos de cada una.',
            'Four vertical strips separate Chemistry, Biochemistry, Biotechnology and Pharmacy. The grey boxes mark where each degree’s leaflets go.',
          ),
        },
      ],
    },
    {
      id: 'juego',
      nav: l('El juego', 'The game'),
      eyebrow: l('Tabla periódica interactiva', 'Interactive periodic table'),
      titleA: l('Un juego', 'A game'),
      titleB: l('hecho de cubos', 'made of cubes'),
      intro: l(
        'En la pared del fondo, cada elemento sería un cubo de 10 cm con un color según el tipo de elemento. En sus caras lleva el nombre, el símbolo, el número y la masa atómica, datos curiosos y un científico relacionado.',
        'On the back wall, each element would be a 10 cm cube coloured by type of element. Its faces carry the name, symbol, atomic number and mass, fun facts and a related scientist.',
      ),
      blocks: [
        {
          type: 'needs',
          items: [
            {
              title: l('Adivinar', 'Guess'),
              text: l(
                'El visitante elige un cubo e intenta adivinar sus datos antes de darlo vuelta.',
                'Visitors pick a cube and try to guess its facts before turning it over.',
              ),
            },
            {
              title: l('Despegar y girar', 'Pull off and turn'),
              text: l(
                'Lo despega de la pared y lo gira para leer cada cara y ver cuánto sabía.',
                'They pull it off the wall and turn it to read each face and see how much they knew.',
              ),
            },
            {
              title: l('Responder y ganar', 'Answer and win'),
              text: l(
                'Sigue una ronda de preguntas rápidas sobre lo que leyó. El premio es un señalador o una tabla periódica.',
                'A round of quick questions follows, about what they read. The prize is a bookmark or a periodic table.',
              ),
            },
          ],
        },
        {
          type: 'gallery',
          items: [
            { id: 'cubos', span: 'half' },
            { id: 'indumentaria', span: 'half' },
          ],
        },
      ],
    },
    {
      id: 'resultado',
      nav: l('Resultado', 'Result'),
      eyebrow: l('Resultado', 'Result'),
      titleA: l('Las tres paredes,', 'Three walls,'),
      titleB: l('en el espacio', 'in space'),
      intro: l(
        'El azul institucional une las paredes y el friso, y el isotipo asoma por encima para verse de lejos. En el piso, un color marca la zona de cada pared.',
        'The institutional blue ties the walls and the top band together, and the symbol rises above it to be seen from afar. On the floor, a colour marks the area of each wall.',
      ),
      blocks: [
        {
          type: 'gallery',
          items: [
            { id: 'izquierda', span: 'half' },
            { id: 'derecha', span: 'half' },
          ],
        },
      ],
    },
  ],
  closing: { titleA: l('Stand UNC', 'Stand UNC'), titleB: l('', ''), text: l('', '') },
}
