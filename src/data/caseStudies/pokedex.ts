import type { CaseMediaItem, CaseStudyData } from '../../types/caseStudy'
import { byCategory, l } from './compact'

// Pokédex: aplicación web personal con React y TypeScript (D:\GitHub\pokedex, iniciada en marzo de 2023).
// Las imágenes son capturas reales de la aplicación (versión de diciembre de 2026), sin retoques.
// Sin botón de demo: el dominio que figura en el README ya no existe. Si se vuelve a publicar,
// alcanza con agregar `live` en portfolioData.ts.

const desktop = '1440 / 900'
const mobile = '390 / 844'

const media: CaseMediaItem[] = [
  ...byCategory('cover', [
    {
      id: 'listado',
      src: 'portada/listado',
      ratio: desktop,
      alt: l(
        'Pantalla principal de la Pokédex: buscador, botón de filtros y una grilla de tarjetas con el número, el sprite, los tipos y el total de cada Pokémon, de Bulbasaur a Caterpie',
        'Pokédex main screen: search field, filter button and a grid of cards with each Pokémon’s number, sprite, types and total, from Bulbasaur to Caterpie',
      ),
      title: l('Listado principal', 'Main list'),
    },
  ]),
  ...byCategory('frontend', [
    {
      id: 'filtros',
      src: 'funciones/filtros',
      ratio: desktop,
      alt: l(
        'Panel de filtros abierto sobre el listado, con los tipos Fuego y Dragón elegidos y el botón “Show 76 Pokémon”; detrás, las tarjetas ordenadas por total de estadísticas',
        'Filter panel open over the list, with the Fire and Dragon types selected and a “Show 76 Pokémon” button; behind it, cards sorted by total stats',
      ),
      title: l('Búsqueda y filtros', 'Search and filters'),
    },
    {
      id: 'ficha',
      src: 'funciones/ficha',
      ratio: desktop,
      alt: l(
        'Ficha de Charizard sobre fondo naranja: nombre en grande, tipos, descripción, altura y peso, barras de estadísticas y la ilustración a la derecha',
        'Charizard’s page on an orange background: large name, types, description, height and weight, stat bars and the illustration on the right',
      ),
      title: l('Ficha de Charizard', 'Charizard’s page'),
    },
    {
      id: 'mapa',
      src: 'funciones/mapa',
      ratio: desktop,
      alt: l(
        'Mapa de Kanto dibujado en pixel art, con marcadores por tipo de lugar y un panel lateral que muestra los Pokémon del Bosque Verde con sus niveles y métodos',
        'Pixel-art map of Kanto, with markers by kind of place and a side panel listing the Pokémon in Viridian Forest with their levels and methods',
      ),
      title: l('Mapa de regiones', 'Region map'),
    },
  ]),
  ...byCategory('ui-design', [
    {
      id: 'movil-listado',
      src: 'interfaz/movil-listado',
      ratio: mobile,
      alt: l('Listado en celular, con dos tarjetas por fila', 'List on a phone, with two cards per row'),
      title: l('Listado en celular', 'List on mobile'),
    },
    {
      id: 'movil-ficha',
      src: 'interfaz/movil-ficha',
      ratio: mobile,
      alt: l(
        'Ficha de Pikachu en celular, en amarillo, con la ilustración entre los datos y las pestañas, y la navegación fija abajo',
        'Pikachu’s page on a phone, in yellow, with the illustration between the facts and the tabs, and navigation fixed at the bottom',
      ),
      title: l('Ficha en celular', 'Pokémon page on mobile'),
    },
    {
      id: 'movil-filtros',
      src: 'interfaz/movil-filtros',
      ratio: mobile,
      alt: l(
        'Filtros en celular: un panel que sube desde abajo con los 18 tipos en dos columnas y Agua elegido',
        'Filters on a phone: a bottom sheet with the 18 types in two columns and Water selected',
      ),
      title: l('Filtros en celular', 'Filters on mobile'),
    },
    {
      id: 'debilidades',
      src: 'interfaz/debilidades',
      ratio: desktop,
      alt: l(
        'Ficha de Gengar en violeta, con la pestaña que agrupa debilidades, resistencias e inmunidades',
        'Gengar’s page in purple, with the tab that groups weaknesses, resistances and immunities',
      ),
      title: l('Debilidades y resistencias', 'Weaknesses and resistances'),
    },
    {
      id: 'evolucion',
      src: 'interfaz/evolucion',
      ratio: desktop,
      alt: l(
        'Ficha de Eevee en marrón, con sus siete evoluciones y la condición de cada una',
        'Eevee’s page in brown, with its seven evolutions and the condition for each one',
      ),
      title: l('Cadena evolutiva', 'Evolution chain'),
    },
  ]),
  ...byCategory('results', [
    {
      id: 'mochila',
      src: 'resultado/mochila',
      ratio: desktop,
      alt: l(
        'Sección de objetos: pestañas por bolsillo, grilla de Poké Balls y la ficha de la Ultra Ball al costado',
        'Items section: tabs by pocket, a grid of Poké Balls and the Ultra Ball details on the side',
      ),
      title: l('Mochila de objetos', 'Item bag'),
    },
  ]),
]

export const pokedexCaseStudy: CaseStudyData = {
  projectId: 'pokedex',
  theme: 'pokedex',
  compact: true,
  basePath: '/images/projects/pokedex',
  subtitle: l(
    'Una aplicación web para buscar Pokémon, comparar sus estadísticas y recorrer las regiones donde aparecen.',
    'A web app to search for Pokémon, compare their stats and explore the regions where they appear.',
  ),
  disciplines: [l('React', 'React'), l('TypeScript', 'TypeScript'), l('React Router', 'React Router'), l('CSS Modules', 'CSS Modules'), l('PokéAPI', 'PokéAPI')],
  role: l('Diseño de interfaz y desarrollo frontend', 'Interface design and frontend development'),
  type: l('Proyecto personal', 'Personal project'),
  cover: 'listado',
  media,
  sections: [
    {
      id: 'funcionalidades',
      nav: l('Funcionalidades', 'Features'),
      eyebrow: l('Funcionalidades', 'Features'),
      titleA: l('Explorar, buscar', 'Explore, search'),
      titleB: l('y descubrir', 'and discover'),
      blocks: [
        {
          type: 'spotlight',
          media: 'filtros',
          label: l('Buscar', 'Search'),
          title: l('De 649 a los que importan', 'From 649 to the ones that matter'),
          text: l(
            'Se busca por nombre o número, se combinan tipos y se ordena por número, nombre o total de estadísticas. El listado se actualiza mientras se eligen los filtros.',
            'Search by name or number, combine types and sort by number, name or total stats. The list updates while filters are being picked.',
          ),
        },
        {
          type: 'spotlight',
          media: 'ficha',
          reverse: true,
          label: l('Conocer', 'Get to know'),
          title: l('Una ficha con contexto', 'Stats with context'),
          text: l(
            'Cada barra marca el promedio de todos los Pokémon, para saber si un número es alto o bajo. Otras pestañas muestran habilidades, debilidades y evoluciones.',
            'Each bar marks the average of all Pokémon, so you can tell whether a number is high or low. Other tabs show abilities, weaknesses and evolutions.',
          ),
        },
        {
          type: 'spotlight',
          media: 'mapa',
          layout: 'wide',
          label: l('Recorrer', 'Explore'),
          title: l('Once regiones para explorar', 'Eleven regions to explore'),
          text: l(
            'El mapa se arrastra, se acerca y se filtra por tipo de lugar. Al elegir uno aparecen sus Pokémon, con niveles y métodos. Como PokéAPI no publica coordenadas, el terreno se genera por código: es un esquema, no la geografía oficial.',
            'The map can be dragged, zoomed and filtered by kind of place. Picking one shows its Pokémon, with levels and methods. PokéAPI doesn’t publish coordinates, so the terrain is generated in code: it’s a diagram, not the official geography.',
          ),
        },
      ],
    },
    {
      id: 'interfaz',
      nav: l('Interfaz', 'Interface'),
      eyebrow: l('Diseño de interfaz', 'Interface design'),
      titleA: l('El tipo', 'Each type'),
      titleB: l('define el color', 'sets the colour'),
      tone: 'wall',
      intro: l(
        'Fuego es naranja, fantasma es violeta. El color del tipo principal pasa de la tarjeta a toda la ficha, sobre una base fija de azul noche y rojo Pokéball.',
        'Fire is orange, ghost is purple. The main type’s colour carries over from the card to the whole page, on a constant base of midnight blue and Poké Ball red.',
      ),
      blocks: [
        {
          type: 'gallery',
          items: [
            { id: 'debilidades', span: 'half' },
            { id: 'evolucion', span: 'half' },
          ],
        },
        {
          type: 'phones',
          media: ['movil-listado', 'movil-ficha', 'movil-filtros'],
          label: l('Responsive', 'Responsive'),
          title: l('Pensada también para el pulgar', 'Made for thumbs too'),
          text: l(
            'En el celular, los filtros suben desde abajo y pasar de un Pokémon a otro queda siempre a mano, al pie de la pantalla.',
            'On a phone, filters slide up from the bottom, and moving between Pokémon is always within reach at the foot of the screen.',
          ),
        },
      ],
    },
    {
      id: 'desarrollo',
      nav: l('Desarrollo', 'Development'),
      eyebrow: l('Desarrollo frontend', 'Frontend development'),
      titleA: l('Muchos datos,', 'Lots of data,'),
      titleB: l('pocas esperas', 'little waiting'),
      intro: l(
        'PokéAPI aporta descripciones, evoluciones, objetos y encuentros. El listado inicial sale de un archivo público aparte, que trae todos los Pokémon en un solo pedido.',
        'PokéAPI provides descriptions, evolutions, items and encounters. The initial list comes from a separate public file that brings every Pokémon in a single request.',
      ),
      blocks: [
        {
          type: 'needs',
          items: [
            {
              title: l('No pedir dos veces', 'Never ask twice'),
              text: l(
                'Un hook propio guarda cada respuesta mientras la app está abierta. Volver al listado o a una ficha ya vista es inmediato.',
                'A custom hook keeps every response while the app is open. Going back to the list or to a page already seen is instant.',
              ),
            },
            {
              title: l('Filtros en la URL', 'Filters in the URL'),
              text: l(
                'La búsqueda, los tipos y el orden viven en la dirección: se conservan al recargar y se pueden compartir con un enlace.',
                'Search, types and sorting live in the address: they survive a reload and can be shared as a link.',
              ),
            },
            {
              title: l('Cargar por partes', 'Load in parts'),
              text: l(
                'El listado suma tarjetas a medida que se baja, y el código del mapa y de los objetos se descarga recién al entrar.',
                'The list adds cards as you scroll, and the code for the map and the items is only downloaded when you open them.',
              ),
            },
          ],
        },
      ],
    },
    {
      id: 'resultado',
      nav: l('Resultado', 'Result'),
      eyebrow: l('Resultado', 'Result'),
      titleA: l('Tres secciones,', 'Three sections,'),
      titleB: l('un mismo sistema', 'one system'),
      intro: l(
        'Pokémon, mapa y objetos comparten buscador, paneles, colores y estados de carga y error. La mochila reúne más de 2.200 objetos con la misma lógica que el listado.',
        'Pokémon, map and items share the same search field, panels, colours, and loading and error states. The bag holds more than 2,200 items and works just like the list.',
      ),
      blocks: [{ type: 'gallery', items: [{ id: 'mochila', span: 'full' }] }],
    },
  ],
  closing: {
    titleA: l('Ver cómo', 'See how'),
    titleB: l('está hecha', 'it’s built'),
    text: l(
      'Proyecto personal, sin relación oficial con Pokémon. Ilustraciones y sprites: PokéAPI y Pokémon Database.',
      'Personal project, not affiliated with Pokémon. Illustrations and sprites: PokéAPI and Pokémon Database.',
    ),
  },
}
