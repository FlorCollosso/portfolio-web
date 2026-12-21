import type { CaseMediaItem, CaseStudyData } from '../../types/caseStudy'
import { byCategory, l } from './compact'

// Crafting: marca, posts de Instagram y empaque para un emprendimiento de objetos impresos en 3D
// (figuras, macetas, lámparas, llaveros). Material: "Logos", "Publi Terminada" y "Packaging".
// La tarjeta de agradecimiento ya estaba en el portfolio; no figura en la carpeta de origen.

const square = '1 / 1'

const feed = [
  { id: 'naranja-1', es: 'Soporte flexible para celular con forma de animales', en: 'flexible phone stand shaped like animals', serie: 'naranja' },
  { id: 'naranja-2', es: 'lapicero con forma de BMO dentro de una barra de búsqueda', en: 'BMO-shaped pen holder inside a search bar', serie: 'naranja' },
  { id: 'naranja-3', es: '“Tu cumple personalizado”: tres osos en una foto tipo polaroid', en: '“Tu cumple personalizado” (your custom birthday): three bears in a polaroid-style photo', serie: 'naranja' },
  { id: 'madera-1', es: 'maceta con forma de muñeco sentado, con suculentas, sobre madera', en: 'planter shaped like a sitting figure, with succulents, on wood', serie: 'madera' },
  { id: 'madera-2', es: 'lámpara con una foto grabada y el título “Un regalo original hecho con amor”', en: 'lamp with an engraved photo and the line “Un regalo original hecho con amor” (an original gift made with love)', serie: 'madera' },
  { id: 'madera-3', es: 'maceta con forma de muñeco recostado leyendo, sobre madera', en: 'planter shaped like a figure lying down reading, on wood', serie: 'madera' },
  { id: 'crema-1', es: '“Soporte joystick”: figura que sostiene un control', en: '“Soporte joystick”: a figure holding a game controller', serie: 'crema' },
  { id: 'crema-2', es: '“Maceta Groot”', en: '“Maceta Groot” (Groot planter)', serie: 'crema' },
  { id: 'crema-3', es: '“Figura decorativa”: un personaje rojo con el número 6', en: '“Figura decorativa”: a red character with the number 6', serie: 'crema' },
]

const series = { naranja: l('serie naranja', 'orange series'), madera: l('serie madera', 'wood series'), crema: l('serie crema', 'cream series') }

const media: CaseMediaItem[] = [
  ...byCategory('cover', [
    {
      id: 'caja',
      src: 'portada/caja',
      ratio: '3936 / 2624',
      alt: l('Caja de Crafting naranja con textura, el logo blanco sobre un círculo amarillo en la tapa', 'Textured orange Crafting box, with the white logo on a yellow circle on the lid'),
      title: l('Caja', 'Box'),
    },
  ]),
  ...byCategory('branding', [
    {
      id: 'logo',
      src: 'marca/logo',
      ratio: '6699 / 3604',
      alt: l('Logo de Crafting en negro: letras caligráficas con un trazo largo que subraya la palabra y termina en una plumilla', 'Crafting logo in black: calligraphic lettering with a long stroke underlining the word and ending in a pen nib'),
      title: l('Logo', 'Logo'),
    },
    {
      id: 'circulo',
      src: 'marca/logo-circulo',
      ratio: square,
      alt: l('Versión circular: el logo blanco sobre un semicírculo amarillo y un aro, en fondo negro', 'Round version: the white logo over a yellow half circle and a ring, on black'),
      title: l('Versión circular', 'Round version'),
    },
    {
      id: 'stickers',
      src: 'marca/stickers',
      ratio: '2509 / 3567',
      alt: l('Plancha de seis stickers con la versión circular del logo en negro y amarillo', 'Sheet of six stickers with the round logo in black and yellow'),
      title: l('Stickers', 'Stickers'),
    },
  ]),
  ...byCategory(
    'marketing',
    feed.map((p) => ({
      id: p.id,
      src: `redes/${p.id}`,
      ratio: square,
      alt: l(`Post de Instagram, ${series[p.serie as keyof typeof series].es}: ${p.es}`, `Instagram post, ${series[p.serie as keyof typeof series].en}: ${p.en}`),
      title: l(`Post · ${series[p.serie as keyof typeof series].es}`, `Post · ${series[p.serie as keyof typeof series].en}`),
    })),
  ),
  ...byCategory('marketing', [
    {
      id: 'press-start',
      src: 'redes/press-start',
      ratio: square,
      alt: l('Post “Press Start”: un busto de Deadpool sobre un fondo retro de sol y grilla neón', '“Press Start” post: a Deadpool bust over a retro neon sun-and-grid background'),
      title: l('Press Start', 'Press Start'),
    },
    {
      id: 'oreo',
      src: 'redes/oreo',
      ratio: square,
      alt: l('Post “Oreo pica pica”: un objeto impreso con forma de galletitas Oreo, con el título en letras de neón', '“Oreo pica pica” post: a printed object shaped like Oreo cookies, with the title in neon lettering'),
      title: l('Oreo', 'Oreo'),
    },
    {
      id: 'pokemon',
      src: 'redes/pokemon',
      ratio: square,
      alt: l('Post Pokémon: una figura de Bulbasaur con el logo de Pokémon y la pregunta “¡Preguntanos por tu pokémon favorito!”', 'Pokémon post: a Bulbasaur figure with the Pokémon logo and the line “¡Preguntanos por tu pokémon favorito!” (ask us about your favourite Pokémon)'),
      title: l('Pokémon', 'Pokémon'),
    },
    {
      id: 'hora-de-aventuras',
      src: 'redes/hora-de-aventuras',
      ratio: square,
      alt: l('Post Hora de Aventuras: figuras de Finn y Jake sobre una roca, con el logo de la serie y nubes', 'Adventure Time post: Finn and Jake figures on a rock, with the show’s logo and clouds'),
      title: l('Hora de Aventuras', 'Adventure Time'),
    },
  ]),
  ...byCategory('editorial', [
    {
      id: 'caja-plano',
      src: 'empaque/caja-plano',
      ratio: '4961 / 3508',
      alt: l('Arte de la tapa de la caja de 21,9 × 12,8 cm: textura naranja, el logo circular y los datos de contacto en el borde', 'Artwork for the 21.9 × 12.8 cm box lid: orange texture, the round logo and the contact details along the edge'),
      title: l('Caja · arte final', 'Box · final artwork'),
    },
    {
      id: 'tarjeta',
      src: 'empaque/tarjeta',
      ratio: '1280 / 960',
      alt: l('Tarjeta naranja con el logo de Crafting y su reverso con el mensaje “¡Muchas gracias!”', 'Orange card with the Crafting logo, and its back with the message “¡Muchas gracias!” (thank you very much)'),
      title: l('Tarjeta de agradecimiento', 'Thank-you card'),
    },
  ]),
]

export const craftingCaseStudy: CaseStudyData = {
  projectId: 'crafting',
  theme: 'crafting',
  compact: true,
  basePath: '/images/projects/crafting',
  subtitle: l(
    'Marca, posts de Instagram y empaque para un emprendimiento de objetos impresos en 3D: figuras, macetas, lámparas y llaveros.',
    'Brand, Instagram posts and packaging for a small business selling 3D-printed objects: figures, planters, lamps and keychains.',
  ),
  disciplines: [l('Logo', 'Logo'), l('Redes sociales', 'Social media'), l('Packaging', 'Packaging'), l('Illustrator', 'Illustrator'), l('Photoshop', 'Photoshop')],
  role: l('Diseño gráfico', 'Graphic design'),
  type: l('Marca, redes y empaque', 'Brand, social media and packaging'),
  cover: 'caja',
  media,
  sections: [
    {
      id: 'marca',
      nav: l('Marca', 'Brand'),
      eyebrow: l('Concepto', 'Concept'),
      titleA: l('Hecho a mano,', 'Handmade,'),
      titleB: l('escrito a mano', 'hand-lettered'),
      intro: l(
        'Crafting vende objetos impresos en 3D y terminados a mano. El logo lo dice con letras caligráficas y un trazo que subraya el nombre y termina en una plumilla.',
        'Crafting sells 3D-printed objects finished by hand. The logo says so with calligraphic lettering and a stroke that underlines the name and ends in a pen nib.',
      ),
      blocks: [
        {
          type: 'gallery',
          items: [
            { id: 'logo', span: 'wide' },
            { id: 'circulo', span: 'side' },
          ],
        },
      ],
    },
    {
      id: 'redes',
      nav: l('Redes', 'Social'),
      eyebrow: l('Diseños', 'Designs'),
      titleA: l('Tres series', 'Three series'),
      titleB: l('para el feed', 'for the feed'),
      intro: l(
        'Cada tanda de posts tiene su propio fondo y su tipografía, y se repite en tres publicaciones para que se lean juntas en la grilla de Instagram.',
        'Each batch of posts has its own background and type, repeated across three posts so they read as a set in the Instagram grid.',
      ),
      tone: 'wall',
      blocks: [
        { type: 'gallery', items: feed.map((p) => ({ id: p.id, span: 'third' as const })) },
        {
          type: 'needs',
          items: [
            {
              title: l('El producto, recortado', 'The product, cut out'),
              text: l(
                'Las fotos de producto se recortan y se apoyan sobre un fondo plano o una mesa de madera: el objeto es lo primero que se ve.',
                'Product photos are cut out and placed on a flat background or a wooden table, so the object is the first thing you see.',
              ),
            },
            {
              title: l('Un nombre arriba', 'A name on top'),
              text: l(
                'El título va centrado arriba en mayúsculas espaciadas o en una condensada grande, y dice qué es: soporte, maceta, figura.',
                'The title sits centred at the top in spaced capitals or a large condensed face, and says what it is: stand, planter, figure.',
              ),
            },
            {
              title: l('Posts temáticos', 'Themed posts'),
              text: l(
                'Para los productos de series y videojuegos, los posts sueltos cambian de estética y toman la del universo de cada personaje.',
                'For products tied to shows and games, one-off posts switch style and borrow the look of each character’s world.',
              ),
            },
          ],
        },
        { type: 'carousel', items: ['press-start', 'oreo', 'pokemon', 'hora-de-aventuras'] },
      ],
    },
    {
      id: 'empaque',
      nav: l('Empaque', 'Packaging'),
      eyebrow: l('Resultado', 'Result'),
      titleA: l('Naranja, amarillo', 'Orange, yellow'),
      titleB: l('y el logo al centro', 'and the logo at the centre'),
      intro: l(
        'La tarjeta de agradecimiento y la caja usan la versión circular del logo sobre una textura naranja; los stickers la llevan en negro y amarillo.',
        'The thank-you card and the box use the round logo on an orange texture; the stickers carry it in black and yellow.',
      ),
      blocks: [
        {
          type: 'gallery',
          items: [
            { id: 'tarjeta', span: 'full' },
            { id: 'caja-plano', span: 'wide' },
            { id: 'stickers', span: 'side', drop: true },
          ],
        },
      ],
    },
  ],
  closing: { titleA: l('Crafting', 'Crafting'), titleB: l('', ''), text: l('', '') },
}
