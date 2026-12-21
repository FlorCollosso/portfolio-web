import type { CaseMediaItem, CaseStudyData } from '../../types/caseStudy'
import { byCategory, l } from './compact'

// Magic Bloom: identidad visual para un estudio de diseño (proyecto final de curso, 2024; láminas actualizadas en 2025).
// Material: la presentación (moodboard, paleta, tipografías, imagotipo y versiones), la portada en capas
// (Ilustración.jpg + MB logo.png, del mismo tamaño), el afiche, el cuadro, el tríptico, la tarjeta y los mockups.
// La paleta sale de la última presentación (Presentacion.pdf).

const media: CaseMediaItem[] = [
  ...byCategory('cover', [
    {
      id: 'portada',
      src: 'portada/logo-ilustracion',
      ratio: '6133 / 3467',
      alt: l(
        'Logo de Magic Bloom en blanco sobre un paisaje nocturno violeta, con montañas y un campo de flores luminosas',
        'The Magic Bloom logo in white over a violet night landscape, with mountains and a field of glowing flowers',
      ),
      title: l('Portada', 'Cover'),
    },
  ]),
  ...byCategory('research', [
    {
      id: 'moodboard',
      src: 'concepto/moodboard',
      ratio: '2917 / 2083',
      alt: l(
        'Moodboard: texturas holográficas e iridiscentes, una ilustración de una chica entre flores, una luna entre nubes violetas y círculos en magenta y lima',
        'Moodboard: holographic, iridescent textures, an illustration of a girl among flowers, a moon among violet clouds and magenta and lime circles',
      ),
      title: l('Moodboard', 'Moodboard'),
    },
  ]),
  ...byCategory('branding', [
    {
      id: 'versiones',
      src: 'identidad/versiones',
      ratio: '2917 / 1728',
      alt: l(
        'Versiones del logo: primario en negativo sobre negro, isotipo blanco sobre magenta, primario en positivo y versión horizontal sobre azul noche',
        'Logo versions: primary in negative on black, white symbol on magenta, primary in positive and horizontal version on night blue',
      ),
      title: l('Versiones del imagotipo', 'Logo versions'),
    },
    {
      id: 'construccion',
      src: 'identidad/construccion',
      ratio: '2917 / 2083',
      alt: l('Imagotipo horizontal y apilado con sus márgenes de seguridad marcados en magenta', 'Horizontal and stacked logo with their clear-space margins marked in magenta'),
      title: l('Imagotipo', 'Logo'),
    },
    {
      id: 'tipografias',
      src: 'identidad/tipografias',
      ratio: '2917 / 2083',
      alt: l(
        'Lámina de tipografías: Lora Regular para el logo, Inter Light para el cuerpo e Inter Bold para subtítulos y títulos',
        'Type sheet: Lora Regular for the logo, Inter Light for body text and Inter Bold for subheadings and headings',
      ),
      title: l('Tipografías', 'Typefaces'),
    },
  ]),
  ...byCategory('editorial', [
    {
      id: 'afiche',
      src: 'piezas/afiche',
      ratio: '3508 / 4961',
      alt: l(
        'Afiche: el logo y la frase “Creemos que la magia existe” sobre fondo lima, con un remolino de franjas violetas, celestes y verdes',
        'Poster: the logo and the line “Creemos que la magia existe” (we believe magic exists) on lime, with a swirl of violet, cyan and green stripes',
      ),
      title: l('Afiche', 'Poster'),
    },
    {
      id: 'cuadro',
      src: 'piezas/cuadro',
      ratio: '5888 / 4693',
      alt: l('El logo en blanco sobre un degradé holográfico en rosa, violeta y celeste', 'The logo in white over a holographic gradient in pink, violet and cyan'),
      title: l('Degradé holográfico', 'Holographic gradient'),
    },
    {
      id: 'triptico-exterior',
      src: 'piezas/triptico-exterior',
      ratio: '3496 / 2475',
      alt: l(
        'Tríptico, cara exterior: tapa violeta con el logo, datos de contacto, fotos de una tote bag y un cartel, y la lista “Lo que hacemos es”',
        'Trifold, outside: violet cover with the logo, contact details, photos of a tote bag and a sign, and the list “Lo que hacemos es” (what we do)',
      ),
      title: l('Tríptico · exterior', 'Trifold · outside'),
    },
    {
      id: 'triptico-interior',
      src: 'piezas/triptico-interior',
      ratio: '3485 / 2461',
      alt: l(
        'Tríptico, cara interior: “Nuestro manifiesto”, un bloque magenta con “La magia está en todas partes” y “¿Quiénes somos?”',
        'Trifold, inside: “Nuestro manifiesto” (our manifesto), a magenta block reading “La magia está en todas partes” (magic is everywhere) and “¿Quiénes somos?” (who we are)',
      ),
      title: l('Tríptico · interior', 'Trifold · inside'),
    },
    {
      id: 'tarjeta-frente',
      src: 'piezas/tarjeta-frente',
      ratio: '1004 / 650',
      alt: l('Tarjeta negra con los datos del estudio y una forma lima en el borde', 'Black card with the studio’s details and a lime shape on the edge'),
      title: l('Tarjeta · frente', 'Card · front'),
    },
    {
      id: 'tarjeta-dorso',
      src: 'piezas/tarjeta-dorso',
      ratio: '1004 / 650',
      alt: l('Dorso de la tarjeta: el logo horizontal en blanco sobre violeta con una trama de estrellas', 'Back of the card: the horizontal logo in white on violet with a star pattern'),
      title: l('Tarjeta · dorso', 'Card · back'),
    },
  ]),
  ...byCategory('marketing', [
    {
      id: 'bolsa',
      src: 'mockups/bolsa',
      ratio: '3750 / 5000',
      alt: l('Bolsa de papel con un remolino en rosa y celeste y el logo abajo', 'Paper bag with a pink and cyan swirl and the logo at the bottom'),
      title: l('Bolsa', 'Bag'),
    },
    {
      id: 'papeleria',
      src: 'mockups/papeleria',
      ratio: '6500 / 5000',
      alt: l('Papelería sobre una mesa gris: hojas membretadas, tarjetas y una lapicera con el logo', 'Stationery on a grey table: letterheads, cards and a pen with the logo'),
      title: l('Papelería', 'Stationery'),
    },
    {
      id: 'cartel',
      src: 'mockups/cartel',
      ratio: '3000 / 2000',
      alt: l('Cartel negro colgado en una fachada, con el logo y “Estudio de diseño”', 'Black sign hanging on a façade, with the logo and “Estudio de diseño” (design studio)'),
      title: l('Cartel', 'Sign'),
    },
  ]),
]

export const magicBloomCaseStudy: CaseStudyData = {
  projectId: 'magic-bloom',
  theme: 'bloom',
  compact: true,
  basePath: '/images/projects/magic-bloom',
  subtitle: l(
    'Identidad visual para un estudio de diseño multidisciplinario: logo, paleta, tipografías y piezas impresas con brillo holográfico.',
    'Visual identity for a multidisciplinary design studio: logo, palette, typefaces and printed pieces with a holographic shine.',
  ),
  disciplines: [l('Identidad visual', 'Visual identity'), l('Piezas impresas', 'Print'), l('Illustrator', 'Illustrator'), l('Photoshop', 'Photoshop')],
  role: l('Diseño de identidad', 'Identity design'),
  type: l('Proyecto final de curso', 'Final course project'),
  cover: 'portada',
  media,
  sections: [
    {
      id: 'concepto',
      nav: l('Concepto', 'Concept'),
      eyebrow: l('Concepto', 'Concept'),
      titleA: l('La magia está', 'Magic is'),
      titleB: l('en todas partes', 'everywhere'),
      tone: 'night',
      blocks: [
        {
          type: 'story',
          media: 'moodboard',
          label: l('Moodboard', 'Moodboard'),
          title: l('Brillo, flores y noche', 'Shine, flowers and night'),
          text: l(
            'El estudio se presenta como un lugar donde las ideas florecen. El moodboard junta texturas holográficas, ilustración nocturna y flores: de ahí salen los degradés iridiscentes y el contraste entre violetas profundos y acentos magenta y lima.',
            'The studio presents itself as a place where ideas bloom. The moodboard brings together holographic textures, night-time illustration and flowers: that’s where the iridescent gradients come from, along with the contrast between deep violets and magenta and lime accents.',
          ),
        },
      ],
    },
    {
      id: 'identidad',
      nav: l('Identidad', 'Identity'),
      eyebrow: l('Identidad', 'Identity'),
      titleA: l('Una flor', 'A flower'),
      titleB: l('entre dos o', 'between two o’s'),
      blocks: [
        {
          type: 'spotlight',
          layout: 'wide',
          media: 'versiones',
          label: l('Imagotipo', 'Logo'),
          title: l('Lora y una estrella de cuatro puntas', 'Lora and a four-pointed star'),
          text: l(
            'El nombre va en Lora Regular, una serif con trazos curvos. En Bloom, las dos o se abren hacia afuera y dejan lugar a una estrella-flor; esa pieza sola funciona como isotipo. Hay versión primaria en negativo y en positivo, horizontal e isotipo.',
            'The name is set in Lora Regular, a serif with curved strokes. In Bloom, the two o’s open outwards to make room for a star-flower; that piece alone works as the symbol. There are primary versions in negative and positive, a horizontal version and the symbol.',
          ),
        },
        {
          type: 'palette',
          columns: 6,
          label: l('Paleta', 'Palette'),
          title: l('Saturados sobre noche', 'Saturated on night'),
          text: l(
            'Seis colores: dos acentos intensos, un fondo casi negro y tres tonos que acompañan.',
            'Six colours: two intense accents, an almost-black background and three supporting tones.',
          ),
          colors: [
            { name: l('Magenta', 'Magenta'), hex: '#E52CA7', role: l('Titulares y acentos', 'Headlines and accents') },
            { name: l('Violeta', 'Violet'), hex: '#5C3AE7', role: l('Fondos de marca', 'Brand backgrounds') },
            { name: l('Azul noche', 'Night blue'), hex: '#000033', role: l('Fondo de la versión horizontal', 'Background of the horizontal logo') },
            { name: l('Celeste', 'Light blue'), hex: '#90CEDE', role: l('Degradés', 'Gradients') },
            { name: l('Marfil', 'Ivory'), hex: '#E9E4E3', role: l('Fondos claros', 'Light backgrounds') },
            { name: l('Lima', 'Lime'), hex: '#C5FA8C', role: l('La estrella del isotipo y detalles', 'The symbol’s star and details') },
          ],
        },
        {
          type: 'gallery',
          items: [
            { id: 'construccion', span: 'half' },
            { id: 'tipografias', span: 'half', drop: true },
          ],
        },
      ],
    },
    {
      id: 'piezas',
      nav: l('Piezas', 'Pieces'),
      eyebrow: l('Aplicaciones', 'Applications'),
      titleA: l('Del afiche', 'From the poster'),
      titleB: l('al cartel', 'to the sign'),
      intro: l(
        'Cada pieza usa una sola idea fuerte: un remolino, un degradé o un bloque de color, y el logo en blanco o en negro encima.',
        'Each piece uses one strong idea, a swirl, a gradient or a block of colour, with the logo in white or black on top.',
      ),
      tone: 'wall',
      blocks: [
        {
          type: 'gallery',
          items: [
            { id: 'afiche', span: 'side' },
            { id: 'cuadro', span: 'wide' },
            { id: 'triptico-interior', span: 'half' },
            { id: 'triptico-exterior', span: 'half', drop: true },
            { id: 'tarjeta-frente', span: 'third' },
            { id: 'tarjeta-dorso', span: 'third' },
            { id: 'bolsa', span: 'third' },
            { id: 'papeleria', span: 'wide' },
            { id: 'cartel', span: 'side', drop: true },
          ],
        },
      ],
    },
  ],
  closing: {
    titleA: l('Magic Bloom,', 'Magic Bloom,'),
    titleB: l('completo', 'in full'),
    text: l('La presentación original reúne todas las láminas de la identidad.', 'The original presentation brings together every sheet of the identity.'),
  },
}
