import type { CaseMediaItem, CaseStudyData } from '../../types/caseStudy'
import { byCategory, l } from './compact'

// Sistema de Tickets: experiencia laboral de 2023 en el Ministerio de Desarrollo Social, retomada en 2026.
// Las dos etapas se rotulan siempre: "2023" es el diseño original y "2026", la continuación propia.
// Tablero de Mesa, Crear Ticket e Inicio del Responsable (2023) son las pantallas originales, sin retoques.
// Las demás de 2023 son reconstrucciones con datos ficticios.

const SCREEN = '16 / 9'
const MOBILE = '390 / 844'

const rebuilt = l('Diseño de 2023, reconstruido con datos ficticios.', '2023 design, rebuilt with fictional data.')
const original = l('Pantalla original de 2023.', 'Original 2023 screen.')
const later = l('Versión de 2026, con datos ficticios.', '2026 version, with fictional data.')

const media: CaseMediaItem[] = [
  ...byCategory('cover', [
    {
      id: 'portada',
      src: 'portada/portada',
      ratio: SCREEN,
      pan: true,
      alt: l(
        'Tablero del Sistema de Tickets, con contadores de color y tablas, y por delante los paneles de Asignación e Historial de un ticket',
        'Ticket system dashboard, with colored counters and tables, and in front of it the Assignment and History panels of a ticket',
      ),
      title: l('Tablero y gestión de un ticket', 'Dashboard and ticket handling'),
      description: later,
    },
  ]),
  ...byCategory('ux-ui', [
    {
      id: 'tablero-mesa',
      src: 'diseno-2023/tablero-mesa',
      ratio: SCREEN,
      pan: true,
      alt: l(
        'Tablero de Mesa de Entrada: menú lateral oscuro, encabezado celeste, cuatro contadores (15 nuevos, 11 asignados, 6 en curso y 32 totales) y dos tablas con los últimos tickets rechazados y agregados',
        'Front desk dashboard: dark side menu, sky-blue header, four counters (15 new, 11 assigned, 6 in progress and 32 total) and two tables with the latest rejected and added tickets',
      ),
      title: l('Tablero de Mesa de Entrada', 'Front desk dashboard'),
      description: original,
    },
    {
      id: 'tablero-responsable',
      src: 'diseno-2023/tablero-responsable',
      ratio: SCREEN,
      pan: true,
      alt: l(
        'Tablero del Responsable de Área: contadores, una tabla con la carga de cada técnico y otra con los tickets nuevos, cada uno con su selector para asignar',
        'Area manager dashboard: counters, a table with each technician’s workload and another with new tickets, each with a selector to assign it',
      ),
      title: l('Tablero del Responsable de Área', 'Area manager dashboard'),
      description: rebuilt,
    },
    {
      id: 'tablero-tecnico',
      src: 'diseno-2023/tablero-tecnico',
      ratio: SCREEN,
      pan: true,
      alt: l(
        'Tablero del Técnico: los mismos contadores y dos tablas, Mis Tickets Asignados y Mis Tickets En Curso',
        'Technician dashboard: the same counters and two tables, My Assigned Tickets and My Tickets In Progress',
      ),
      title: l('Tablero del Técnico', 'Technician dashboard'),
      description: rebuilt,
    },
    {
      id: 'crear-ticket',
      src: 'diseno-2023/crear-ticket',
      ratio: SCREEN,
      pan: true,
      alt: l(
        'Formulario Crear Nuevo Ticket en dos bloques: arriba, ubicación y datos del solicitante; abajo, pre tarea, archivos, motivo y área asignada en celeste',
        'Create New Ticket form in two blocks: location and requester details on top; pre-task, files, reason and assigned area, in light blue, below',
      ),
      title: l('Crear un ticket', 'Creating a ticket'),
      description: original,
    },
  ]),
  ...byCategory('ui-design', [
    {
      id: 'gestion-2023',
      src: 'evolucion/gestion-2023',
      ratio: '6 / 5',
      alt: l(
        'Panel celeste con el técnico y el área asignada, el botón Derivar y el botón Finalizar en la otra punta; debajo, el historial como una lista de tres renglones',
        'Light-blue panel with the assigned technician and area, a Forward button and a Finish button in the opposite corner; below it, the history as a three-line list',
      ),
      title: l('Asignación e historial, 2023', 'Assignment and history, 2023'),
      description: rebuilt,
    },
    {
      id: 'gestion-2026',
      src: 'evolucion/gestion-2026',
      ratio: '6 / 5',
      alt: l(
        'Asignación con técnico, área y estado en tres columnas, y las acciones Derivar y Finalizar en una franja blanca; debajo, el historial como línea de tiempo con autor, fecha y mensaje',
        'Assignment with technician, area and status in three columns, and the Forward and Finish actions on a white strip; below it, the history as a timeline with author, date and message',
      ),
      title: l('Asignación e historial, 2026', 'Assignment and history, 2026'),
      description: later,
    },
    {
      id: 'responsable-2023',
      src: 'evolucion/responsable-2023',
      ratio: SCREEN,
      pan: true,
      alt: l(
        'Inicio del Responsable: el texto Bienvenidos a CAI, los botones Tickets y Trámites y un recuadro vacío con la palabra Estadísticas',
        'Area manager home: the text Bienvenidos a CAI (Welcome to CAI), the Tickets and Trámites buttons and an empty box labeled Estadísticas (Statistics)',
      ),
      title: l('Inicio del Responsable, 2023', 'Area manager home, 2023'),
      description: original,
    },
    {
      id: 'responsable-2026',
      src: 'evolucion/responsable-2026',
      ratio: SCREEN,
      pan: true,
      alt: l(
        'Inicio del Responsable con contadores, la carga de cada técnico y los tickets nuevos con un selector para asignarlos; el de prioridad alta aparece primero',
        'Area manager home with counters, each technician’s workload and the new tickets with a selector to assign them; the high-priority one comes first',
      ),
      title: l('Inicio del Responsable, 2026', 'Area manager home, 2026'),
      description: later,
    },
    {
      id: 'listado-2023',
      src: 'evolucion/listado-2023',
      ratio: '1245 / 751',
      alt: l(
        'Parte del listado: filtros con Asignado, En Curso y Anulado marcados, y una fila coral que indica prioridad alta sin decirlo',
        'Part of the list: filters with Assigned, In Progress and Canceled checked, and a coral row that marks high priority without saying so',
      ),
      title: l('Listado de tickets, 2023', 'Ticket list, 2023'),
      description: rebuilt,
    },
    {
      id: 'listado-2026',
      src: 'evolucion/listado-2026',
      ratio: '1280 / 773',
      alt: l(
        'Parte del listado: filtros con Nuevo, Asignado y En Curso marcados, y una columna Prioridad donde se lee Alta o Baja',
        'Part of the list: filters with New, Assigned and In Progress checked, and a Priority column that reads High or Low',
      ),
      title: l('Listado de tickets, 2026', 'Ticket list, 2026'),
      description: later,
    },
    {
      id: 'movil-inicio',
      src: 'movil/inicio',
      ratio: MOBILE,
      alt: l('Tablero del Responsable en un celular, con los contadores de a dos', 'Area manager dashboard on a phone, with counters two by two'),
      title: l('Tablero en celular', 'Dashboard on mobile'),
      description: later,
    },
    {
      id: 'movil-lista',
      src: 'movil/lista',
      ratio: MOBILE,
      alt: l('Listado en un celular: cada ticket es una ficha con número, estado, tarea, fecha y prioridad', 'List on a phone: each ticket is a card with number, status, task, date and priority'),
      title: l('Listado en celular', 'List on mobile'),
      description: later,
    },
    {
      id: 'movil-detalle',
      src: 'movil/detalle',
      ratio: MOBILE,
      alt: l('Detalle de un ticket en un celular, con la solicitud primero y luego los datos de la persona', 'Ticket detail on a phone, with the request first and the requester’s details after it'),
      title: l('Detalle en celular', 'Ticket detail on mobile'),
      description: later,
    },
  ]),
]

export const sistemaTicketsCaseStudy: CaseStudyData = {
  projectId: 'sistema-tickets',
  theme: 'tickets',
  basePath: '/images/projects/sistema-tickets',
  subtitle: l(
    'Interfaz para registrar, asignar y seguir pedidos de soporte informático. Ministerio de Desarrollo Social, Argentina.',
    'An interface for logging, assigning and tracking IT support requests. Ministerio de Desarrollo Social, Argentina.',
  ),
  disciplines: [
    l('Diseño UX/UI', 'UX/UI design'),
    l('Arquitectura de información', 'Information architecture'),
    l('Interfaces por rol', 'Role-based interfaces'),
    l('Iteración de diseño', 'Design iteration'),
  ],
  role: l('Diseño UX/UI dentro de un equipo de desarrollo', 'UX/UI design within a development team'),
  type: l('Sistema de gestión de tickets', 'Ticket management system'),
  heroMeta: false,
  cover: 'portada',
  media,
  sections: [
    {
      id: 'contexto',
      nav: l('Contexto', 'Context'),
      eyebrow: l('Contexto y rol', 'Context and role'),
      title: l('El sistema de *tickets*', 'The *ticket* system'),
      intro: l(
        'En 2023 trabajé como diseñadora UX/UI en un equipo de desarrollo del Ministerio. Diseñé las pantallas de un sistema interno para gestionar pedidos de soporte informático.',
        'In 2023 I worked as a UX/UI designer on a development team at the Ministry. I designed the screens of an internal system for managing IT support requests.',
      ),
      blocks: [
        {
          type: 'facts',
          items: [
            { label: l('Período', 'Period'), value: l('Abril a septiembre de 2023', 'April to September 2023') },
            { label: l('Mi rol', 'My role'), value: l('Diseño UX/UI', 'UX/UI design') },
            { label: l('Contexto', 'Context'), value: l('Contrato temporal, dentro de un equipo de desarrollo', 'Temporary contract, within a development team') },
            { label: l('Producto', 'Product'), value: l('Sistema administrativo de gestión de tickets', 'Internal ticket management system') },
            { label: l('Herramientas', 'Tools'), value: l('Adobe XD e Illustrator', 'Adobe XD and Illustrator') },
          ],
        },
        {
          type: 'spotlight',
          layout: 'wide',
          media: 'tablero-mesa',
          label: l('Pantalla original de 2023', 'Original 2023 screen'),
          title: l('Tablero de Mesa de Entrada', 'Front desk dashboard'),
          text: l(
            'Es lo primero que ve quien recibe los pedidos: cuántos hay en cada estado y cuáles son los últimos. Cuando terminó mi contrato, el diseño quedó inconcluso: faltaban, entre otras cosas, las estadísticas, la edición y los mensajes de error.',
            'This is the first thing people taking requests see: how many there are in each status, and which came in last. When my contract ended the design was unfinished. Statistics, editing and error messages were among the missing parts.',
          ),
        },
      ],
    },
    {
      id: 'diseno',
      nav: l('Diseño', 'Design'),
      eyebrow: l('Diseño del sistema, 2023', 'System design, 2023'),
      title: l('Diseño para *distintos roles*', 'Designing for *different roles*'),
      tone: 'wall',
      intro: l(
        'Un mismo ticket pasa por tres perfiles. Cada uno entra a buscar algo distinto, así que el menú y el tablero cambian según quién usa el sistema.',
        'The same ticket goes through three kinds of users. Each one is looking for something different, so the menu and the dashboard change depending on who is using the system.',
      ),
      blocks: [
        {
          type: 'tree',
          label: l('Arquitectura de información', 'Information architecture'),
          title: l('Secciones por perfil', 'Sections by role'),
          text: l(
            'Los tres perfiles comparten la estructura de las pantallas. Cambian las secciones del menú, las columnas de las tablas y las acciones disponibles.',
            'All three roles share the same screen structure. What changes is the menu, the table columns and the available actions.',
          ),
          branches: [
            {
              name: l('Mesa de Entrada', 'Front desk'),
              items: [
                { name: l('Inicio', 'Home'), children: [l('Últimos tickets', 'Latest tickets')] },
                { name: l('Tickets', 'Tickets'), children: [l('Buscar y filtrar', 'Search and filter')] },
                { name: l('Crear Ticket', 'Create ticket'), children: [l('Registrar el pedido', 'Log the request')] },
              ],
            },
            {
              name: l('Responsable de Área', 'Area manager'),
              items: [
                { name: l('Inicio', 'Home') },
                { name: l('Tickets', 'Tickets'), children: [l('Asignar a un técnico', 'Assign to a technician')] },
                { name: l('Estadísticas', 'Statistics'), children: [l('Carga de cada técnico', 'Each technician’s workload')] },
                { name: l('Usuarios', 'Users') },
              ],
            },
            {
              name: l('Técnico', 'Technician'),
              items: [
                { name: l('Inicio', 'Home'), children: [l('Mis tickets asignados', 'My assigned tickets'), l('Mis tickets en curso', 'My tickets in progress')] },
                { name: l('Tickets', 'Tickets') },
              ],
            },
            {
              name: l('En común', 'Shared'),
              items: [
                { name: l('Detalle del ticket', 'Ticket detail'), children: [l('Solicitud y archivos', 'Request and files'), l('Asignación', 'Assignment'), l('Historial', 'History')] },
                { name: l('Estados y prioridad', 'Status and priority') },
              ],
            },
          ],
        },
        {
          type: 'gallery',
          items: [
            { id: 'tablero-responsable', span: 'half' },
            { id: 'tablero-tecnico', span: 'half' },
          ],
        },
        {
          type: 'taskflow',
          label: l('Flujo de usuario', 'User flow'),
          title: l('Recorrido de un ticket', 'The path of a ticket'),
          text: l(
            'Cada estado tiene un color fijo, que se repite en los contadores, las etiquetas y los títulos de las tablas. Si el pedido corresponde a otra área, se deriva desde el detalle.',
            'Each status has its own color, repeated in the counters, labels and table titles. If a request belongs to another area, it’s forwarded from the detail screen.',
          ),
          task: l('Resolver un pedido de soporte', 'Resolving a support request'),
          steps: [
            l('Mesa de Entrada registra el pedido', 'The front desk logs the request'),
            l('El ticket llega como Nuevo al área', 'The ticket reaches the area as New'),
            l('El Responsable asigna un técnico', 'The area manager assigns a technician'),
            l('El Técnico trabaja y deja comentarios', 'The technician works on it and leaves comments'),
            l('El ticket se finaliza', 'The ticket is closed'),
          ],
        },
        {
          type: 'story',
          media: 'crear-ticket',
          label: l('Formulario', 'Form'),
          title: l('Datos agrupados por tema', 'Fields grouped by topic'),
          text: l(
            'Crear un ticket pide más de diez datos. Los separé en dos bloques: arriba, dónde y quién; abajo, qué necesita y qué área lo recibe.',
            'Creating a ticket takes more than ten fields. I split them into two blocks: where and who at the top; what they need and which area gets it below.',
          ),
          points: [
            l('El ancho de cada campo acompaña al dato', 'Each field is as wide as its data needs'),
            l('El área asignada se distingue en celeste', 'The assigned area stands out in light blue'),
            l('El límite de archivos se avisa junto al campo', 'The file limit is shown next to the field'),
          ],
        },
      ],
    },
    {
      id: 'evolucion',
      nav: l('Evolución', 'Evolution'),
      eyebrow: l('Decisiones UX/UI, 2026', 'UX/UI decisions, 2026'),
      title: l('Evolución del *prototipo*', 'How the *prototype* evolved'),
      intro: l(
        'En 2026 retomé el proyecto por mi cuenta. Revisé las pantallas con criterios de usabilidad, completé lo que faltaba y armé un prototipo navegable, con asistencia de IA y datos ficticios.',
        'In 2026 I returned to the project on my own. I reviewed the screens against usability criteria, completed what was missing and put together a clickable prototype, with AI assistance and fictional data.',
      ),
      blocks: [
        {
          type: 'comparison',
          before: 'gestion-2023',
          after: 'gestion-2026',
          beforeLabel: l('Diseño original', 'Original design'),
          afterLabel: l('Continuación', 'Continuation'),
          label: l('Detalle del ticket', 'Ticket detail'),
          title: l('Asignación e historial', 'Assignment and history'),
          problem: l(
            'Datos y acciones compartían un mismo fondo celeste, y para cambiar el estado había que ir a otra pantalla. El historial era una lista de renglones iguales.',
            'Information and actions shared the same light-blue background, and changing the status meant going to another screen. The history was a list of identical lines.',
          ),
          decision: l(
            'Reuní técnico, área y estado en la parte celeste y dejé Derivar y Finalizar abajo, sobre blanco. El historial pasó a ser una línea de tiempo.',
            'I brought technician, area and status together in the blue part and placed Forward and Finish below, on white. The history became a timeline.',
          ),
          rationale: l(
            'Son cosas que se deciden juntas. Separar lo que informa de lo que acciona muestra dónde hacer clic.',
            'These are decided together. Separating information from actions shows where to click.',
          ),
          benefit: l('Gestionar un ticket sin cambiar de pantalla y entender qué pasó antes de intervenir.', 'Handling a ticket without switching screens, and understanding what happened before stepping in.'),
        },
        {
          type: 'comparison',
          before: 'responsable-2023',
          after: 'responsable-2026',
          beforeLabel: l('Diseño original', 'Original design'),
          afterLabel: l('Continuación', 'Continuation'),
          label: l('Inicio del Responsable', 'Area manager home'),
          title: l('Asignar tickets desde el inicio', 'Assigning tickets from the home screen'),
          problem: l(
            'La última versión de 2023 abría con una bienvenida y un espacio de estadísticas sin resolver. No mostraba los tickets sin asignar.',
            'The last 2023 version opened with a welcome message and an unresolved statistics area. It didn’t show unassigned tickets.',
          ),
          decision: l(
            'Recuperé como inicio el tablero de asignación que ya había diseñado en 2023, con los tickets de prioridad alta primero.',
            'I brought back the assignment dashboard I had already designed in 2023 as the home screen, with high-priority tickets first.',
          ),
          rationale: l(
            'Asignar es la tarea principal de este perfil, y la carga de cada técnico ayuda a decidir a quién.',
            'Assigning is this role’s main task, and seeing each technician’s workload helps decide who gets the ticket.',
          ),
          benefit: l('Ver lo pendiente al entrar y asignarlo en dos acciones; antes eran tres.', 'Seeing pending work on arrival and assigning it in two actions; it used to take three.'),
        },
        {
          type: 'comparison',
          before: 'listado-2023',
          after: 'listado-2026',
          beforeLabel: l('Diseño original', 'Original design'),
          afterLabel: l('Continuación', 'Continuation'),
          label: l('Listado', 'List'),
          title: l('Prioridad y tickets nuevos', 'Priority and new tickets'),
          problem: l(
            'Los filtros iniciales dejaban afuera los tickets nuevos. La prioridad alta se marcaba solo con el color de la fila.',
            'The default filters left out new tickets. High priority was shown only by the color of the row.',
          ),
          decision: l(
            'La lista abre con los tickets nuevos, asignados y en curso. Sumé una columna de prioridad con texto y una línea roja al costado de la fila.',
            'The list opens with new, assigned and in-progress tickets. I added a priority column with text and a red line at the edge of the row.',
          ),
          rationale: l(
            'Lo que falta atender tiene que verse sin tocar filtros, y un dato importante no puede depender solo del color.',
            'Work that still needs attention has to be visible without touching filters, and important information can’t rely on color alone.',
          ),
          benefit: l('Encontrar los tickets urgentes y los recién llegados, también para quien no distingue bien los colores.', 'Finding urgent and recent tickets, including for people who have trouble telling colors apart.'),
        },
        {
          type: 'phones',
          media: ['movil-lista', 'movil-inicio', 'movil-detalle'],
          label: l('Responsive, 2026', 'Responsive, 2026'),
          title: l('El sistema en el celular', 'The system on a phone'),
          text: l(
            'El diseño de 2023 era solo para escritorio. En pantallas chicas, cada fila de la tabla se convierte en una ficha con los mismos datos, colores y acciones.',
            'The 2023 design was desktop only. On small screens, each table row becomes a card with the same data, colors and actions.',
          ),
        },
        {
          type: 'palette',
          label: l('Coherencia visual', 'Visual consistency'),
          title: l('La identidad de 2023', 'The 2023 identity'),
          text: l(
            'Probé un rediseño completo y lo descarté, porque perdía la personalidad del original. Conservé el menú oscuro, el encabezado celeste, las tablas, los íconos y esta paleta. Solo oscurecí algunos tonos para que el texto blanco se lea mejor.',
            'I tried a full redesign and dropped it because it lost the original’s personality. I kept the dark menu, the sky-blue header, the tables, the icons and this palette. I only darkened some shades so white text is easier to read.',
          ),
          columns: 6,
          colors: [
            { name: l('Celeste', 'Sky blue'), hex: '#37BBED', role: l('Encabezado y menú', 'Header and menu') },
            { name: l('Gris oscuro', 'Dark gray'), hex: '#3B4449', role: l('Menú y tablas', 'Menu and tables') },
            { name: l('Violeta', 'Purple'), hex: '#9283DE', role: l('Nuevo', 'New') },
            { name: l('Naranja', 'Orange'), hex: '#F7941E', role: l('Asignado', 'Assigned') },
            { name: l('Verde agua', 'Teal'), hex: '#50B8B1', role: l('En curso', 'In progress') },
            { name: l('Rosa', 'Pink'), hex: '#EE3D8F', role: l('Totales', 'Totals') },
          ],
        },
      ],
    },
    {
      id: 'equipo',
      nav: l('Equipo', 'Team'),
      eyebrow: l('Equipo y aprendizajes', 'Team and learnings'),
      title: l('Trabajo con *el equipo*', 'Working with *the team*'),
      tone: 'wall',
      compact: true,
      blocks: [
        {
          type: 'needs',
          items: [
            {
              title: l('Entregas', 'Deliveries'),
              text: l(
                'Presenté las pantallas en entregas sucesivas y las fui ajustando junto a los desarrolladores.',
                'I shared the screens in successive deliveries and kept adjusting them together with the developers.',
              ),
            },
            {
              title: l('Git', 'Git'),
              text: l(
                'Lo usé en un proyecto compartido y entendí cómo se organizan las versiones y los cambios de un equipo.',
                'I used it on a shared project and learned how a team organizes versions and changes.',
              ),
            },
            {
              title: l('Docker', 'Docker'),
              text: l(
                'Me familiaricé con su uso en el entorno de trabajo. El backend y la infraestructura no eran parte de mi rol.',
                'I became familiar with how it’s used in a work environment. Backend and infrastructure were not part of my role.',
              ),
            },
          ],
        },
        {
          type: 'outcome',
          lead: l(
            'Esta experiencia me acercó al desarrollo de software. Desde entonces, cuando diseño una pantalla, pienso también en cómo se va a construir.',
            'This experience brought me closer to software development. Since then, when I design a screen I also think about how it will be built.',
          ),
          text: l(
            'También aprendí a diseñar para un sistema administrativo, donde cada perfil necesita ver la misma información de otra manera.',
            'I also learned to design for an administrative system, where each role needs to see the same information differently.',
          ),
          signoff: {
            note: l('Sobre estas pantallas', 'About these screens'),
            text: l(
              'Los datos son ficticios. La continuación de 2026 es un trabajo personal: el Ministerio no la encargó, aprobó ni implementó.',
              'All data is fictional. The 2026 continuation is personal work: it was not commissioned, approved or implemented by the Ministry.',
            ),
          },
        },
      ],
    },
  ],
  // Sin enlaces públicos, el cierre con botones no se muestra (ver CaseClosing). Queda listo para cuando haya una demo.
  closing: {
    title: l('Prototipo del *sistema*', 'System *prototype*'),
    text: l('Demostración no oficial, con datos ficticios.', 'Unofficial demo, with fictional data.'),
  },
}
