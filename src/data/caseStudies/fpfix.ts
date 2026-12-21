import type { CaseMediaItem, CaseStudyData } from '../../types/caseStudy'
import { byCategory, l } from './compact'

// FPfix: logotipo para un servicio técnico de celulares.
// Material: los bocetos en Illustrator (FPfix*.ai), el logo final (FPfix_Vector.ai), sus versiones
// con bajada en PNG, una tarjeta y la portada de Facebook. No hay pantallas ni prototipos: es un caso de identidad.

const sketches: { es: string; en: string }[] = [
  { es: 'un engranaje con el botón de encendido en el centro', en: 'a gear with a power button in the middle' },
  { es: 'las letras FP en azul, con un celular y un destornillador dentro de la F', en: 'the letters FP in blue, with a phone and a screwdriver inside the F' },
  { es: 'una F con pliegues en degradé rosa', en: 'an F with folds in a pink gradient' },
  { es: 'FP en negro y rosa con FIX debajo', en: 'FP in black and pink with FIX underneath' },
  { es: 'FP en negro y rosa junto a un celular con un escudo y una llave', en: 'FP in black and pink next to a phone with a shield and a wrench' },
  { es: 'un círculo en degradé violeta y celeste con una llave, y la palabra FpFix', en: 'a violet-to-cyan gradient circle with a wrench, and the word FpFix' },
]

const media: CaseMediaItem[] = [
  ...byCategory('cover', [
    {
      id: 'facebook',
      src: 'aplicaciones/portada-facebook',
      ratio: '5125 / 1950',
      alt: l(
        'Portada de Facebook de FPfix: “Todas las marcas de celulares”, servicio técnico, venta de celulares y accesorios, junto a un celular con la pantalla rota',
        'FPfix Facebook cover: “Todas las marcas de celulares” (all phone brands), repairs, phone and accessory sales, next to a phone with a cracked screen',
      ),
      title: l('Portada de Facebook', 'Facebook cover'),
    },
  ]),
  ...byCategory(
    'branding',
    sketches.map((s, i) => ({
      id: `boceto-${i + 1}`,
      src: `exploraciones/boceto-${i + 1}`,
      ratio: '1 / 1',
      alt: l(`Boceto ${i + 1}: ${s.es}`, `Sketch ${i + 1}: ${s.en}`),
      title: l(`Boceto ${i + 1}`, `Sketch ${i + 1}`),
    })),
  ),
  ...byCategory('branding', [
    {
      id: 'final',
      src: 'logo/final',
      ratio: '2400 / 2181',
      alt: l(
        'Logo final de FPfix sobre fondo oscuro: una F gris y una P en degradé violeta a celeste, un celular con una llave y la palabra FIX debajo',
        'Final FPfix logo on a dark background: a grey F and a violet-to-cyan gradient P, a phone holding a wrench and the word FIX below',
      ),
      title: l('Logo final', 'Final logo'),
    },
    {
      id: 'negativo',
      src: 'logo/bajada-negativo',
      ratio: '792 / 646',
      alt: l('Logo con la bajada “Servicio técnico”, versión para fondo oscuro', 'Logo with the “Servicio técnico” tagline, version for dark backgrounds'),
      title: l('Con bajada · fondo oscuro', 'With tagline · dark background'),
    },
    {
      id: 'positivo',
      src: 'logo/bajada-positivo',
      ratio: '792 / 646',
      alt: l('Logo con la bajada “Servicio técnico”, versión para fondo claro con la F en negro', 'Logo with the “Servicio técnico” tagline, version for light backgrounds with a black F'),
      title: l('Con bajada · fondo claro', 'With tagline · light background'),
    },
  ]),
  ...byCategory('marketing', [
    {
      id: 'tarjeta',
      src: 'aplicaciones/tarjeta',
      ratio: '1506 / 886',
      alt: l(
        'Tarjeta oscura con el logo de FPfix al centro y franjas celestes en diagonal en dos esquinas',
        'Dark card with the FPfix logo in the centre and diagonal light-blue stripes in two corners',
      ),
      title: l('Tarjeta', 'Business card'),
    },
  ]),
]

export const fpfixCaseStudy: CaseStudyData = {
  projectId: 'fpfix',
  theme: 'fpfix',
  compact: true,
  basePath: '/images/projects/fpfix',
  subtitle: l(
    'Logotipo para un servicio técnico de celulares: de los primeros bocetos a la marca aplicada en redes y papelería.',
    'A logo for a phone repair service: from the first sketches to the mark on social media and stationery.',
  ),
  disciplines: [l('Logotipo', 'Logo design'), l('Identidad', 'Identity'), l('Illustrator', 'Illustrator')],
  role: l('Diseño de identidad', 'Identity design'),
  type: l('Logotipo y aplicaciones', 'Logo and applications'),
  cover: 'facebook',
  media,
  sections: [
    {
      id: 'bocetos',
      nav: l('Bocetos', 'Sketches'),
      eyebrow: l('Exploración', 'Exploration'),
      titleA: l('Antes del', 'Before the'),
      titleB: l('logo final', 'final logo'),
      intro: l(
        'Seis caminos en Illustrator: un ícono de encendido, monogramas FP con un celular, una F plegada y un círculo con una llave, en rosa y en azul.',
        'Six directions in Illustrator: a power icon, FP monograms with a phone, a folded F and a circle with a wrench, in pink and in blue.',
      ),
      blocks: [
        {
          type: 'gallery',
          items: sketches.map((_, i) => ({ id: `boceto-${i + 1}`, span: 'small' as const })),
        },
      ],
    },
    {
      id: 'logo',
      nav: l('Logo', 'Logo'),
      eyebrow: l('Decisiones de diseño', 'Design decisions'),
      titleA: l('Las iniciales', 'The initials'),
      titleB: l('cuentan el servicio', 'tell the service'),
      tone: 'wall',
      blocks: [
        {
          type: 'spotlight',
          media: 'final',
          label: l('Logo final', 'Final logo'),
          title: l('FP, un celular y una llave', 'FP, a phone and a wrench'),
          text: l(
            'El logo final junta piezas de los bocetos: la F y la P que comparten el trazo, FIX apoyado debajo, el celular con la herramienta y el degradé violeta y celeste del círculo. El celular ahora sale de la curva de la P.',
            'The final logo brings together pieces of the sketches: the F and P sharing a stroke, FIX resting underneath, the phone with the tool and the violet-and-cyan gradient of the circle. The phone now grows out of the curve of the P.',
          ),
        },
        {
          type: 'needs',
          items: [
            {
              title: l('Nombre y rubro en una forma', 'Name and trade in one shape'),
              text: l(
                'FP es el nombre; el celular con la llave dice qué se hace ahí. No hace falta leer la bajada para entenderlo.',
                'FP is the name; the phone with the wrench says what happens there. You don’t need the tagline to get it.',
              ),
            },
            {
              title: l('El color marca el ritmo', 'Colour sets the rhythm'),
              text: l(
                'La F queda neutra y el degradé aparece solo en la P y en la X de FIX, así la lectura salta de arriba a abajo.',
                'The F stays neutral and the gradient appears only on the P and the X in FIX, so the eye jumps from top to bottom.',
              ),
            },
            {
              title: l('Dos fondos', 'Two backgrounds'),
              text: l(
                'Una versión con la F gris para fondos oscuros y otra con la F negra para fondos claros, las dos con la bajada “Servicio técnico”.',
                'One version with a grey F for dark backgrounds and one with a black F for light ones, both with the “Servicio técnico” tagline.',
              ),
            },
          ],
        },
        {
          type: 'gallery',
          items: [
            { id: 'negativo', span: 'half' },
            { id: 'positivo', span: 'half' },
          ],
        },
      ],
    },
    {
      id: 'aplicaciones',
      nav: l('Aplicaciones', 'Applications'),
      eyebrow: l('Resultado', 'Result'),
      titleA: l('La marca', 'The brand'),
      titleB: l('aplicada', 'in use'),
      blocks: [
        {
          type: 'spotlight',
          media: 'tarjeta',
          label: l('Tarjeta', 'Business card'),
          title: l('La X se vuelve franja', 'The X becomes a stripe'),
          text: l(
            'Sobre el negro de la marca, el logo va al centro y las diagonales celestes de las esquinas repiten el corte de la X. La portada de Facebook, arriba, usa el mismo recurso.',
            'On the brand’s black, the logo sits in the centre and the light-blue diagonals in the corners echo the cut of the X. The Facebook cover, at the top, uses the same device.',
          ),
        },
      ],
    },
  ],
  closing: { titleA: l('FPfix', 'FPfix'), titleB: l('servicio técnico', 'phone repair'), text: l('', '') },
}
