import type { CaseMediaCategory, CaseMediaItem, CaseStudyData } from '../../types/caseStudy'

// Caso de estudio de Spark: proyecto final del curso de Prototipado de Coderhouse (comisión #75890, 2025).
// Todo sale del material original: la presentación de 27 láminas, los tableros de Final.ai, Logo.ai y los recursos sueltos.
// La presentación no documenta entrevistas ni encuestas: la investigación se apoya en la definición del problema, el POV y el storyboard.

const l = (es: string, en: string) => ({ es, en })

// Las capturas ya incluyen el marco del teléfono de la presentación original
const PHONE = '786 / 1422'

type Piece = Omit<CaseMediaItem, 'category' | 'order'>

const byCategory = (category: CaseMediaCategory, items: Piece[]): CaseMediaItem[] =>
  items.map((item, i) => ({ ...item, category, order: i + 1 }))

const media: CaseMediaItem[] = [
  // Final.ai, tablero 1
  ...byCategory('cover', [
    {
      id: 'cover',
      src: 'cover/portada',
      ratio: '3080 / 2376',
      alt: l(
        'Portada de Spark: tres celulares sobre un resplandor verde lima. El del centro muestra el logo Spark y el inicio de sesión “¡Bienvenidos Creativos!”; los de los costados, el detalle de un reto y la exploración de obras',
        'Spark cover: three phones over a lime glow. The center one shows the Spark logo and the “¡Bienvenidos Creativos!” sign-in; the side ones show a challenge detail and the artwork feed',
      ),
      title: l('Spark', 'Spark'),
    },
  ]),

  // Lámina 07 de la presentación
  ...byCategory('research', [
    {
      id: 'storyboard',
      src: 'research/storyboard',
      ratio: '3008 / 1888',
      alt: l(
        'Storyboard en cinco viñetas: Ana, diseñadora gráfica, no sabe qué diseñar; busca inspiración en internet y descubre Spark; recibe su primer desafío diario, “Diseña un cartel inspirado en una película de los 80”; se motiva y diseña; sube su diseño y recibe comentarios de otros usuarios',
        'Five-panel storyboard: Ana, a graphic designer, doesn’t know what to design; she looks for inspiration online and finds Spark; she gets her first daily challenge, “Design a poster inspired by an ’80s movie”; she gets motivated and designs; she uploads her work and gets comments from other users',
      ),
      title: l('Storyboard: el bloqueo de Ana', 'Storyboard: Ana’s block'),
    },
  ]),

  ...byCategory('ux-process', [
    {
      id: 'user-flow',
      src: 'ux-process/user-flow',
      ratio: '4241 / 894',
      alt: l(
        'User flow completo de Spark en FigJam: inicio, registro o login, selección de intereses, exploración, retos y finalización, con decisiones y caminos alternativos',
        'Spark’s full user flow in FigJam: start, sign-up or sign-in, interest selection, exploration, challenges and completion, with decisions and alternative paths',
      ),
      title: l('User flow completo', 'Full user flow'),
    },
    ...(['papel', 'baja', 'media', 'alta'] as const).flatMap((stage) => {
      const stageName = {
        papel: l('en papel', 'paper sketch'),
        baja: l('baja fidelidad', 'low fidelity'),
        media: l('media fidelidad', 'mid fidelity'),
        alta: l('alta fidelidad', 'high fidelity'),
      }[stage]
      const screens = [
        { key: 'login', es: 'Inicio de sesión', en: 'Sign-in' },
        { key: 'intereses', es: '¿Qué tipo de creativo eres?', en: 'What kind of creative are you?' },
        { key: 'retos', es: 'Lista de retos', en: 'Challenge list' },
      ]
      return screens.map((s) => ({
        id: `${s.key}-${stage}`,
        src: `ux-process/${s.key}-${stage}`,
        ratio: stage === 'papel' ? '816 / 1551' : stage === 'baja' ? '795 / 1372' : PHONE,
        alt: l(`Pantalla “${s.es}” en ${stageName.es}`, `“${s.en}” screen, ${stageName.en}`),
        title: l(`${s.es} · ${stageName.es}`, `${s.en} · ${stageName.en}`),
      }))
    }),
    {
      id: 'wireflow',
      src: 'ux-process/wireflow-reto',
      ratio: '4117 / 1639',
      alt: l(
        'Wireflow en media fidelidad: desde el ícono Retos de la barra inferior se abre la lista de retos diarios, luego “Más información” con el botón “Comenzar reto” y, al final, la pantalla “¡Comenzaste un Reto!” con el botón “Seguir explorando”',
        'Mid-fidelity wireflow: the Challenges icon in the bottom bar opens the daily challenge list, then “More information” with a “Start challenge” button and, finally, the “You started a challenge!” screen with a “Keep exploring” button',
      ),
      title: l('Wireflow: comenzar un reto', 'Wireflow: starting a challenge'),
    },
    {
      id: 'ab-test',
      src: 'ux-process/prueba-ab',
      ratio: '1842 / 1581',
      alt: l(
        'Pantallas A y B de la prueba A/B: en la A, el ícono de Retos se destaca como un botón circular verde en la barra inferior; en la B, es igual al resto y lleva texto',
        'Screens A and B from the A/B test: in A, the Challenges icon stands out as a round green button in the bottom bar; in B, it matches the others and has a label',
      ),
      title: l('Prueba A/B del acceso a Retos', 'A/B test of the Challenges entry point'),
    },
  ]),

  ...byCategory('ui-design', [
    ...[
      { id: 'challenty', ratio: '1509 / 288', es: 'Logotipo Challenty en verde lima', en: 'Challenty wordmark in lime green' },
      { id: 'sparklab-1', ratio: '1672 / 366', es: 'Logotipo SparkLab en violeta', en: 'SparkLab wordmark in purple' },
      { id: 'sparklab-2', ratio: '1743 / 371', es: 'Logotipo SparkLab en violeta, con “Lab” calado en un bloque', en: 'SparkLab wordmark in purple, with “Lab” reversed out of a block' },
      { id: 'matraz', ratio: '552 / 638', es: 'Isotipo de SparkLab: un matraz violeta con destellos verde lima', en: 'SparkLab symbol: a purple flask with lime-green sparkles' },
      { id: 'spark-1', ratio: '891 / 238', es: 'Logotipo Spark en verde lima, versión sin cortes', en: 'Spark wordmark in lime green, uncut version' },
      { id: 'spark-2', ratio: '891 / 237', es: 'Logotipo Spark con un corte y un destello violeta en la S', en: 'Spark wordmark with one cut and a purple sparkle in the S' },
      { id: 'spark-3', ratio: '891 / 238', es: 'Logotipo final de Spark en verde lima, con cortes y destellos violetas en la S y la a', en: 'Final Spark wordmark in lime green, with cuts and purple sparkles in the S and the a' },
      { id: 'diana', ratio: '1 / 1', es: 'Isotipo de Spark: una diana verde lima con un destello en el centro', en: 'Spark symbol: a lime-green target with a sparkle in the center' },
    ].map((logo) => ({
      id: logo.id,
      src: `ui-design/logo/${logo.id}`,
      ratio: logo.ratio,
      alt: l(logo.es, logo.en),
      title: l(logo.es, logo.en),
    })),
    {
      id: 'type-icon',
      src: 'ui-design/tipografia-icono',
      ratio: '2904 / 1122',
      alt: l(
        'A la izquierda, un iPhone con el ícono de Spark, una diana verde, entre otras apps. A la derecha, la tipografía Roboto con el abecedario y los números en verde lima',
        'Left, an iPhone showing the Spark icon, a green target, among other apps. Right, the Roboto typeface with the alphabet and numbers in lime green',
      ),
      title: l('App icon y tipografía', 'App icon and typeface'),
    },
    {
      id: 'design-system',
      src: 'ui-design/sistema-de-diseno',
      ratio: '2519 / 1369',
      alt: l(
        'Sistema de diseño: tres gradientes, la paleta de colores, botones de acceso con Google, Facebook y Behance en sus estados, botones Comenzar y Finalizar reto, tarjetas de retos y de obras, etiquetas de categoría, inputs, íconos de navegación y pestañas',
        'Design system: three gradients, the color palette, Google, Facebook and Behance sign-in buttons with their states, Start and Finish challenge buttons, challenge and artwork cards, category tags, inputs, navigation icons and tabs',
      ),
      title: l('Sistema de diseño', 'Design system'),
    },
    {
      id: 'anatomy',
      src: 'ui-design/anatomia-reto',
      ratio: '1257 / 682',
      alt: l(
        'Pantalla de detalle del reto “Pieza en 3 colores” con tres anotaciones: el panel del reto diario, la sección con las creaciones de otros usuarios y el menú de cinco apartados',
        'Detail screen of the “Pieza en 3 colores” challenge with three callouts: the daily challenge panel, the section with other users’ work and the five-tab menu',
      ),
      title: l('Anatomía de un reto', 'Anatomy of a challenge'),
    },
    {
      id: 'screen-login',
      src: 'ui-design/pantalla-login',
      ratio: PHONE,
      alt: l('Inicio de sesión: logo Spark, “¡Bienvenidos Creativos!”, e-mail, contraseña y acceso con Google, Behance o Facebook', 'Sign-in: Spark logo, “¡Bienvenidos Creativos!”, email, password and sign-in with Google, Behance or Facebook'),
      title: l('Inicio de sesión', 'Sign-in'),
    },
    {
      id: 'screen-interests',
      src: 'ui-design/pantalla-intereses',
      ratio: PHONE,
      alt: l('“¿Qué tipo de creativo eres?”: cuatro tarjetas con foto, Ilustrador y Diseñador seleccionadas, Fotógrafo y Escritor sin seleccionar', '“What kind of creative are you?”: four photo cards, Illustrator and Designer selected, Photographer and Writer unselected'),
      title: l('Intereses', 'Interests'),
    },
    {
      id: 'screen-explore',
      src: 'ui-design/pantalla-explorar',
      ratio: PHONE,
      alt: l('Exploración: buscador, pestañas Ilustración, Diseño, Fotografía y Escritura, y obras de otros usuarios con su autor y un corazón', 'Explore: search bar, Illustration, Design, Photography and Writing tabs, and other users’ artwork with their author and a heart'),
      title: l('Explorar', 'Explore'),
    },
    {
      id: 'screen-challenges',
      src: 'ui-design/pantalla-retos',
      ratio: '786 / 1424',
      alt: l('Lista de retos: Pieza en 3 colores, Ilustra un refrán y Rediseña una app, cada uno con imagen, categoría, duración en días y consigna', 'Challenge list: Pieza en 3 colores, Ilustra un refrán and Rediseña una app, each with an image, category, length in days and brief'),
      title: l('Retos', 'Challenges'),
    },
    {
      id: 'screen-detail',
      src: 'ui-design/pantalla-detalle',
      ratio: '786 / 1424',
      alt: l('Detalle del reto “Pieza en 3 colores”: imagen de referencia, categoría Diseño, 3 días, consigna, botón “Comenzar reto” y pestañas Finalizados y Similares', 'Detail of the “Pieza en 3 colores” challenge: reference image, Design category, 3 days, brief, “Start challenge” button and Completed and Similar tabs'),
      title: l('Detalle del reto', 'Challenge detail'),
    },
    {
      id: 'onboarding-1',
      src: 'ui-design/onboarding-1',
      ratio: '1 / 1',
      alt: l('Ilustración del onboarding: una chica con anteojos sostiene dos estrellas verdes, con una lamparita sobre la cabeza', 'Onboarding illustration: a girl with glasses holds two green stars, with a light bulb above her head'),
      title: l('Onboarding · 1', 'Onboarding · 1'),
    },
    {
      id: 'onboarding-2',
      src: 'ui-design/onboarding-2',
      ratio: '1 / 1',
      alt: l('Ilustración del onboarding: la misma chica dibuja en una tableta y levanta la mano, con una lamparita encendida', 'Onboarding illustration: the same girl draws on a tablet and raises her hand, with a lit light bulb'),
      title: l('Onboarding · 2', 'Onboarding · 2'),
    },
    {
      id: 'onboarding-3',
      src: 'ui-design/onboarding-3',
      ratio: '1 / 1',
      alt: l('Ilustración del onboarding: la chica saluda frente a su laptop, con un globo de diálogo y una tilde', 'Onboarding illustration: the girl waves in front of her laptop, with a speech bubble and a check mark'),
      title: l('Onboarding · 3', 'Onboarding · 3'),
    },
  ]),

  ...byCategory('prototype', [
    {
      id: 'prototype-screens',
      src: 'prototype/pantallas-prototipo',
      ratio: '5000 / 3333',
      alt: l(
        'Mockup con varias pantallas del prototipo: exploración, detalle de un reto, perfil de Lauti Olivera con seguidores, puntos y seguidos, “Finalizar Reto” y el registro',
        'Mockup with several prototype screens: explore, a challenge detail, Lauti Olivera’s profile with followers, points and following, “Finalizar Reto” and sign-up',
      ),
      title: l('Pantallas del prototipo', 'Prototype screens'),
    },
  ]),
]

export const sparkCaseStudy: CaseStudyData = {
  projectId: 'spark',
  theme: 'spark',
  basePath: '/images/projects/spark',
  subtitle: l(
    'Una propuesta de aplicación móvil para ayudar a personas creativas a superar bloqueos mediante desafíos breves, inspiración y práctica cotidiana.',
    'A mobile app concept that helps creative people get past creative blocks through short challenges, inspiration and everyday practice.',
  ),
  disciplines: [l('Diseño UX/UI', 'UX/UI design')],
  role: l('Diseño UX/UI y prototipado', 'UX/UI design and prototyping'),
  type: l('Proyecto final · Prototipado en Coderhouse', 'Final project · Prototyping at Coderhouse'),
  heroMeta: false,
  cover: 'cover',
  media,

  sections: [
    {
      id: 'proyecto',
      nav: l('Proyecto', 'Overview'),
      eyebrow: l('El proyecto', 'The project'),
      titleA: l('Encender la creatividad,', 'Sparking creativity,'),
      titleB: l('un reto a la vez', 'one challenge at a time'),
      intro: l(
        'A todas las personas creativas les pasa: llega el momento de crear y no aparece nada. Spark propone salir de ese bloqueo con desafíos breves según lo que cada persona hace (ilustración, diseño, fotografía o escritura) y una comunidad que está en la misma.',
        'Every creative knows the feeling: it’s time to make something and nothing comes. Spark offers a way out of that block with short challenges matched to what each person does (illustration, design, photography or writing) and a community going through the same thing.',
      ),
      tone: 'paper',
      blocks: [
        {
          type: 'facts',
          items: [
            { label: l('Año', 'Year'), value: l('2025', '2025') },
            { label: l('Disciplina', 'Discipline'), value: l('Diseño UX/UI', 'UX/UI design') },
            { label: l('Rol', 'Role'), value: l('Diseño UX/UI y prototipado', 'UX/UI design and prototyping') },
            { label: l('Herramientas', 'Tools'), value: l('Figma, FigJam, Marvel, Maze, Illustrator', 'Figma, FigJam, Marvel, Maze, Illustrator') },
            { label: l('Tipo', 'Type'), value: l('Proyecto final del curso de Prototipado de Coderhouse', 'Final project for Coderhouse’s Prototyping course') },
          ],
          note: l('la creatividad también se entrena', 'creativity can be trained too'),
        },
        {
          type: 'needs',
          items: [
            {
              title: l('El problema', 'The problem'),
              text: l(
                'Muchas personas creativas se paralizan por la falta de un punto de partida claro. La inspiración es intermitente y, sin un estímulo externo ni pares que entiendan sus desafíos, el proceso se vuelve solitario y difícil de sostener.',
                'Many creatives freeze for lack of a clear starting point. Inspiration comes and goes and, without an outside prompt or peers who get their struggles, the process turns lonely and hard to keep up.',
              ),
            },
            {
              title: l('El objetivo', 'The goal'),
              text: l('Convertir la creatividad en un hábito diario, sencillo y compartido.', 'Turn creativity into a simple, shared daily habit.'),
            },
            {
              title: l('La propuesta', 'The concept'),
              text: l(
                'Una app móvil con retos creativos para salir del bloqueo, donde cada persona puede compartir sus resultados con otras que pasan por lo mismo.',
                'A mobile app with creative challenges to break the block, where people can share their results with others going through the same thing.',
              ),
            },
          ],
        },
      ],
    },

    {
      id: 'investigacion',
      nav: l('Investigación', 'Research'),
      eyebrow: l('Empatizar y definir', 'Empathize and define'),
      titleA: l('Comprender', 'Understanding'),
      titleB: l('el bloqueo creativo', 'the creative block'),
      intro: l(
        'Trabajé con Design Thinking. La etapa de empatía se sintetizó en una definición del problema, un punto de vista (POV) y un storyboard: qué le pasa a quien se bloquea, qué necesita y en qué momento aparece la app.',
        'I worked with Design Thinking. The empathy stage was distilled into a problem statement, a point of view (POV) and a storyboard: what happens to someone who gets blocked, what they need and where the app comes in.',
      ),
      tone: 'wall',
      blocks: [
        {
          type: 'principle',
          label: l('Punto de vista (POV)', 'Point of view (POV)'),
          text: l(
            'María, ilustradora freelance de 28 años, necesita desafíos breves y específicos que le marquen un punto de partida, recordatorios para crear el hábito y un espacio donde compartir su progreso.',
            'María, a 28-year-old freelance illustrator, needs short, specific challenges that give her a starting point, reminders to build the habit and a place to share her progress.',
          ),
          note: l('sin estructura, los bocetos quedan a medio hacer', 'without structure, sketches stay half-done'),
        },
        { type: 'gallery', items: [{ id: 'storyboard', span: 'full' }] },
        {
          type: 'insights',
          label: l('Hallazgos', 'Findings'),
          title: l('Qué frena la práctica creativa', 'What holds creative practice back'),
          text: l(
            'Tres ideas de la definición del problema y del POV que se convirtieron en decisiones de producto.',
            'Three ideas from the problem statement and the POV that became product decisions.',
          ),
          items: [
            {
              evidence: l('Definición del problema', 'Problem statement'),
              finding: l(
                'El bloqueo empieza antes de crear: sin un punto de partida claro, los días productivos se vuelven semanas de página en blanco.',
                'The block starts before making anything: without a clear starting point, productive days turn into weeks of blank pages.',
              ),
              decision: l(
                'Retos concretos y cortos: cada uno tiene nombre, categoría, duración en días, una consigna y una imagen de referencia, como “Pieza en 3 colores”.',
                'Short, concrete challenges: each one has a name, a category, a length in days, a brief and a reference image, like “Pieza en 3 colores”.',
              ),
            },
            {
              evidence: l('POV · María', 'POV · María'),
              finding: l(
                'Sin estructura ni retroalimentación constante se pierde la disciplina y la motivación, y los bocetos quedan a medio hacer.',
                'Without structure or regular feedback, discipline and motivation fade, and sketches are left half-done.',
              ),
              decision: l(
                'Retos diarios con plazo y un cierre explícito: al comenzar, la app recuerda terminarlo a tiempo, y el MVP incluye un sistema de recompensas básico.',
                'Daily challenges with a deadline and a clear finish: on starting one, the app reminds you to finish on time, and the MVP includes a basic reward system.',
              ),
            },
            {
              evidence: l('Definición del problema · Storyboard', 'Problem statement · Storyboard'),
              finding: l(
                'Sin una red de pares, crear se vuelve solitario. En el storyboard, los comentarios de otros usuarios sobre su diseño motivan a Ana aún más.',
                'Without a peer network, creating gets lonely. In the storyboard, other users’ comments on her design motivate Ana even more.',
              ),
              decision: l(
                'Cada reto tiene una sección con lo que hicieron otros usuarios en ese mismo reto, y participar en la comunidad es parte del MVP.',
                'Every challenge has a section showing what other users made for it, and community participation is part of the MVP.',
              ),
            },
          ],
        },
      ],
    },

    {
      id: 'proceso',
      nav: l('Proceso UX', 'UX Process'),
      eyebrow: l('Idear y prototipar', 'Ideate and prototype'),
      titleA: l('De la investigación', 'From research'),
      titleB: l('a la experiencia', 'to experience'),
      intro: l(
        'Con el problema definido, recorté el alcance, ordené la tarea principal en un flujo y la llevé del papel a la alta fidelidad, probándola con usuarios en el camino.',
        'With the problem defined, I narrowed the scope, mapped the main task as a flow and took it from paper to high fidelity, testing with users along the way.',
      ),
      tone: 'paper',
      blocks: [
        {
          type: 'priorities',
          label: l('MVP', 'MVP'),
          title: l('Qué entra y qué espera', 'What’s in and what waits'),
          text: l(
            'La primera versión se enfoca en el recorrido esencial. Lo que no entra queda anotado para más adelante.',
            'The first version focuses on the core journey. What’s left out is noted for later.',
          ),
          mustLabel: l('En el MVP', 'In the MVP'),
          niceLabel: l('Fuera del MVP', 'Out of the MVP'),
          must: [
            l('Onboarding y registro', 'Onboarding and sign-up'),
            l('Exploración y selección de desafíos', 'Exploring and choosing challenges'),
            l('Participación en la comunidad', 'Community participation'),
            l('Sistema de recompensas básico', 'Basic reward system'),
          ],
          nice: [
            l('Creación de desafíos personalizados', 'Custom challenge creation'),
            l('Integración con IA para sugerencias personalizadas', 'AI integration for personalized suggestions'),
            l('Gamificación avanzada (ranking, misiones)', 'Advanced gamification (rankings, missions)'),
            l('Retos colaborativos', 'Collaborative challenges'),
          ],
        },
        {
          type: 'taskflow',
          label: l('Task flow', 'Task flow'),
          title: l('Una tarea en el centro', 'One task at the center'),
          text: l(
            'En la ideación usé brainstorming y user flows. El task flow aísla la tarea principal; el user flow completo, armado en FigJam, reúne todos los caminos posibles dentro de la app.',
            'For ideation I used brainstorming and user flows. The task flow isolates the main task; the full user flow, built in FigJam, maps every possible path through the app.',
          ),
          task: l('Tarea principal: comenzar un desafío diario', 'Main task: start a daily challenge'),
          steps: [
            l('Inicio', 'Start'),
            l('Entrar a la sección de retos', 'Go to the challenges section'),
            l('Elegir un reto y abrirlo', 'Pick a challenge and open it'),
            l('Comenzar el reto', 'Start the challenge'),
            l('Fin', 'End'),
          ],
          original: 'user-flow',
          originalLabel: l('Ver user flow completo', 'View full user flow'),
        },
        {
          type: 'evolution',
          label: l('Wireframes', 'Wireframes'),
          title: l('Del papel a la alta fidelidad', 'From paper to high fidelity'),
          text: l(
            'Las mismas pantallas en cuatro etapas: bocetos en papel, baja y media fidelidad en Figma y la versión final, ya con imágenes y la identidad aplicada.',
            'The same screens across four stages: paper sketches, low and mid fidelity in Figma and the final version, with real images and the visual identity applied.',
          ),
          stages: [l('Papel', 'Paper'), l('Baja fidelidad', 'Low fidelity'), l('Media fidelidad', 'Mid fidelity'), l('Alta fidelidad', 'High fidelity')],
          rows: [
            { name: l('Inicio de sesión', 'Sign-in'), media: ['login-papel', 'login-baja', 'login-media', 'login-alta'] },
            { name: l('Intereses', 'Interests'), media: ['intereses-papel', 'intereses-baja', 'intereses-media', 'intereses-alta'] },
            { name: l('Retos', 'Challenges'), media: ['retos-papel', 'retos-baja', 'retos-media', 'retos-alta'] },
          ],
        },
        {
          type: 'spotlight',
          media: 'wireflow',
          layout: 'wide',
          bare: true,
          label: l('Funcionalidad central', 'Core feature'),
          title: l('Del menú al primer reto', 'From the menu to the first challenge'),
          text: l(
            'Desde la barra inferior, Retos abre la lista de desafíos, ordenada en Diarios, Todos y Completos. Cada tarjeta adelanta categoría y duración; “Más información” muestra la consigna completa y el botón “Comenzar reto”. Al empezar, la app confirma y recuerda el plazo: “Comenzaste un reto, asegurate de terminarlo a tiempo. ¡Manos a la obra!”.',
            'From the bottom bar, Challenges opens the challenge list, sorted into Daily, All and Completed. Each card previews the category and length; “More information” shows the full brief and the “Start challenge” button. Once started, the app confirms and reminds you of the deadline: “You started a challenge, make sure you finish it on time. Let’s get to it!”.',
          ),
        },
        {
          type: 'testing',
          label: l('Primeras pruebas', 'First tests'),
          title: l('Probar el papel con cinco personas', 'Testing paper with five people'),
          text: l(
            'Con el prototipo en papel montado en Marvel, se pidió a cinco personas de entre 23 y 45 años que iniciaran sesión, eligieran un reto diario y lo comenzaran.',
            'With the paper prototype set up in Marvel, five people aged 23 to 45 were asked to sign in, pick a daily challenge and start it.',
          ),
          tasks: [
            { name: l('Iniciar sesión', 'Sign in'), success: 5, total: 5 },
            { name: l('Abrir la lista de retos diarios', 'Open the daily challenge list'), success: 2, total: 5 },
            { name: l('Abrir un reto', 'Open a challenge'), success: 5, total: 5 },
            { name: l('Iniciar el reto', 'Start the challenge'), success: 5, total: 5 },
          ],
          worked: l(
            'Todas las personas iniciaron sesión, abrieron un reto y lo comenzaron.',
            'Everyone signed in, opened a challenge and started it.',
          ),
          failed: l(
            'Tres de cinco no reconocieron el ícono de la sección Retos Diarios, la sección clave de la app.',
            'Three out of five didn’t recognize the icon for Daily Challenges, the app’s key section.',
          ),
          next: l(
            'Rediseñar ese botón: ajustar el ícono, sumar una etiqueta de texto o cambiar su jerarquía en el menú, con Material Design como referencia.',
            'Redesign that button: adjust the icon, add a text label or change its place in the menu hierarchy, using Material Design as a reference.',
          ),
        },
        {
          type: 'story',
          media: 'ab-test',
          bare: true,
          label: l('Prueba A/B', 'A/B test'),
          title: l('Visibilidad o fluidez', 'Visibility or flow'),
          text: l(
            'Para corregir el acceso a Retos, probé dos versiones de la barra inferior en Maze. La hipótesis: diferenciar el botón ayudaría a encontrarlo.',
            'To fix the Challenges entry point, I tested two versions of the bottom bar in Maze. The hypothesis: making the button stand out would help people find it.',
          ),
          points: [
            l('Pantalla A, destacada y sin texto: mayor porcentaje de éxito.', 'Screen A, highlighted with no label: higher success rate.'),
            l('Pantalla B, igual al resto y con texto: menos éxito, pero tiempos de navegación mucho más bajos.', 'Screen B, matching the rest with a label: lower success, but much shorter navigation times.'),
            l('El prototipo final tomó la barra de la pantalla B para priorizar la eficiencia.', 'The final prototype used screen B’s bar to prioritize efficiency.'),
          ],
          note: l('un trade-off, no un ganador', 'a trade-off, not a winner'),
        },
      ],
    },

    {
      id: 'interfaz',
      nav: l('Interfaz', 'UI Design'),
      eyebrow: l('Diseño de interfaz', 'UI design'),
      titleA: l('Verde lima', 'Lime green'),
      titleB: l('sobre fondo oscuro', 'on a dark canvas'),
      intro: l(
        'Pantallas oscuras y un único verde para las acciones. El sistema de diseño reúne colores, tipografía, botones, tarjetas, íconos y formularios reutilizables.',
        'Dark screens and a single green for actions. The design system brings together reusable colors, type, buttons, cards, icons and forms.',
      ),
      tone: 'night',
      blocks: [
        {
          type: 'naming',
          label: l('Nombre y logo', 'Name and logo'),
          title: l('Antes de Spark', 'Before Spark'),
          text: l(
            'Antes de llegar a Spark exploré otros nombres, como Challenty y SparkLab, y varias versiones del logotipo. La diana aparece desde el principio y termina siendo el ícono de la app y de la sección Retos.',
            'Before landing on Spark I explored other names, like Challenty and SparkLab, and several versions of the wordmark. The target is there from the start and ends up as the app icon and the Challenges tab.',
          ),
          explorationsLabel: l('Exploraciones', 'Explorations'),
          explorations: [
            { name: l('Challenty', 'Challenty'), note: l('Nombre descartado', 'Discarded name'), logos: ['challenty'] },
            { name: l('SparkLab', 'SparkLab'), note: l('Dos variantes y un matraz', 'Two variants and a flask'), logos: ['sparklab-1', 'sparklab-2'], icon: 'matraz' },
            { name: l('Spark', 'Spark'), note: l('Versiones previas del logotipo', 'Earlier wordmark versions'), logos: ['spark-1', 'spark-2'] },
          ],
          final: {
            label: l('Versión elegida', 'Chosen version'),
            logo: 'spark-3',
            icon: 'diana',
            iconNote: l('La diana: ícono de la app y de la sección Retos.', 'The target: app icon and Challenges tab.'),
          },
        },
        {
          type: 'spotlight',
          media: 'type-icon',
          layout: 'wide',
          label: l('App icon y tipografía', 'App icon and typeface'),
          title: l('Una diana y una familia', 'One target, one typeface'),
          text: l(
            'El ícono de la app es la diana verde de la sección Retos. Toda la interfaz usa Roboto, la tipografía de Material Design.',
            'The app icon is the green target from the Challenges tab. The whole interface uses Roboto, Material Design’s typeface.',
          ),
        },
        {
          type: 'palette',
          label: l('Paleta', 'Palette'),
          title: l('Un acento, mucha noche', 'One accent, lots of night'),
          text: l(
            'El verde Primario marca las acciones principales sobre negros y grises oscuros. La paleta suma cinco colores de apoyo (naranja, púrpura, verde, azul y rojo) que en las pantallas aparecen en las etiquetas de categoría.',
            'Primary green marks the main actions over blacks and dark grays. The palette adds five supporting colors (orange, purple, green, blue and red) that show up as category tags on screen.',
          ),
          note: l('el verde es la chispa', 'green is the spark'),
          colors: [
            { name: l('Primario', 'Primary'), hex: '#8EF519', role: l('Token: Primario', 'Token: Primario') },
            { name: l('Primario oscuro', 'Dark primary'), hex: '#287852', role: l('Token: Primario-c', 'Token: Primario-c') },
            { name: l('Gris profundo', 'Deep gray'), hex: '#211F24', role: l('Token: Gris-p', 'Token: Gris-p') },
            { name: l('Negro', 'Black'), hex: '#1A1A1A', role: l('Token: Negro', 'Token: Negro') },
            { name: l('Gris claro', 'Light gray'), hex: '#DADADA', role: l('Token: Gris-c', 'Token: Gris-c') },
          ],
        },
        { type: 'gallery', items: [{ id: 'design-system', span: 'full' }] },
        {
          type: 'spotlight',
          media: 'anatomy',
          layout: 'wide',
          bare: true,
          label: l('Anatomía de un reto', 'Anatomy of a challenge'),
          title: l('Todo lo necesario para empezar', 'Everything you need to begin'),
          text: l(
            'Cada panel de reto diario tiene una categoría, una descripción e imágenes de referencia. Debajo, una sección muestra las creaciones de otros usuarios y retos de la misma categoría: cada persona puede subir su resultado y contar su experiencia o lo que aprendió.',
            'Each daily challenge panel has a category, a description and reference images. Below it, a section shows other users’ work and challenges from the same category: everyone can upload their result and share their experience or what they learned.',
          ),
        },
        {
          type: 'flow',
          label: l('Entrar', 'Get in'),
          title: l('Empezar por los intereses', 'Starting with interests'),
          text: l(
            'Después del inicio de sesión, la app pregunta “¿Qué tipo de creativo eres?” para recomendar retos alineados con los intereses de cada persona.',
            'After signing in, the app asks “What kind of creative are you?” to recommend challenges that match each person’s interests.',
          ),
          decision: l(
            'Además del e-mail, se puede entrar con una cuenta de Google, Behance o Facebook.',
            'Besides email, people can sign in with a Google, Behance or Facebook account.',
          ),
          screens: [
            { id: 'screen-login', step: l('Iniciar sesión', 'Sign in') },
            { id: 'screen-interests', step: l('Elegir intereses', 'Pick interests') },
          ],
        },
        {
          type: 'flow',
          label: l('Descubrir y participar', 'Discover and take part'),
          title: l('Ver, elegir, comenzar', 'Browse, choose, start'),
          text: l(
            'Explorar muestra lo que crea la comunidad por disciplina; Retos ordena los desafíos y el detalle lleva a la acción principal.',
            'Explore shows what the community makes, by discipline; Challenges organizes the challenges and the detail screen leads to the main action.',
          ),
          decision: l(
            'Barra de navegación inferior con cinco secciones (Inicio, Buscar, Retos, Inbox y Perfil): un patrón conocido que mantiene todo visible y reduce la carga cognitiva.',
            'A bottom navigation bar with five sections (Home, Search, Challenges, Inbox and Profile): a familiar pattern that keeps everything visible and reduces cognitive load.',
          ),
          screens: [
            { id: 'screen-explore', step: l('Explorar obras', 'Browse work') },
            { id: 'screen-challenges', step: l('Elegir un reto', 'Choose a challenge') },
            { id: 'screen-detail', step: l('Leer la consigna y comenzar', 'Read the brief and start') },
          ],
        },
        {
          type: 'carousel',
          items: ['onboarding-1', 'onboarding-2', 'onboarding-3'],
          bare: true,
          label: l('Ilustraciones', 'Illustrations'),
          title: l('Un personaje para el onboarding', 'A character for onboarding'),
          text: l(
            'Tres ilustraciones en verde lima acompañan el onboarding con la misma protagonista: ideas que aparecen, manos a la obra y el resultado compartido.',
            'Three lime-green illustrations accompany onboarding with the same character: ideas showing up, getting to work and sharing the result.',
          ),
        },
      ],
    },

    {
      id: 'resultado',
      nav: l('Resultado', 'Outcome'),
      eyebrow: l('Prototipo y aprendizajes', 'Prototype & takeaways'),
      titleA: l('Diseñar para', 'Designing for'),
      titleB: l('volver a crear', 'getting back to creating'),
      intro: l(
        'El resultado es un prototipo navegable en Figma. Spark es un proyecto conceptual, el trabajo final del curso de Prototipado de Coderhouse: no fue desarrollado ni publicado.',
        'The outcome is a clickable Figma prototype. Spark is a concept project, the final assignment for Coderhouse’s Prototyping course: it wasn’t built or released.',
      ),
      tone: 'wall',
      blocks: [
        {
          type: 'spotlight',
          media: 'prototype-screens',
          layout: 'wide',
          label: l('Prototipo', 'Prototype'),
          title: l('Lo que se puede recorrer', 'What you can walk through'),
          text: l(
            'El prototipo final reúne la función principal, comenzar un reto nuevo desde la lista de retos diarios, junto con el onboarding, el inicio de sesión y el registro, el perfil y la función de finalizar un reto.',
            'The final prototype covers the core feature, starting a new challenge from the daily list, along with onboarding, sign-in and sign-up, the profile and finishing a challenge.',
          ),
        },
        {
          type: 'outcome',
          lead: l(
            'Spark fue un ejercicio de diseñar para el paso más difícil: pasar de las ganas de crear a empezar.',
            'Spark was an exercise in designing for the hardest step: going from wanting to create to actually starting.',
          ),
          text: l(
            'El proceso recorrió el problema, el alcance, los flujos, los wireframes y la interfaz, con dos rondas de pruebas en el medio. La más reveladora fue la del acceso a Retos: la sección clave de la app era la que más costaba encontrar, y la prueba A/B mostró que hacerlo visible y hacerlo eficiente no siempre van juntos.',
            'The process went through the problem, the scope, the flows, the wireframes and the UI, with two rounds of testing along the way. The most revealing was the Challenges entry point: the app’s key section was the hardest to find, and the A/B test showed that making it visible and making it efficient don’t always go together.',
          ),
          signoff: {
            note: l('un reto a la vez', 'one challenge at a time'),
            text: l('Proyecto conceptual: un prototipo para probar la idea, no una app publicada.', 'Concept project: a prototype to test the idea, not a released app.'),
          },
        },
      ],
    },
  ],

  closing: {
    titleA: l('Recorré el', 'Explore the'),
    titleB: l('prototipo', 'prototype'),
    text: l('Prototipo navegable en Figma. Proyecto conceptual, no publicado.', 'Clickable prototype in Figma. Concept project, not released.'),
  },
}
