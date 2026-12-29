import type { PortfolioData } from '../types/portfolio'

// Única fuente de contenido del sitio. Para editar textos, proyectos o links,
// se cambia este archivo; los componentes solo leen.

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Florencia Collosso',
    role: 'Diseñadora UX/UI y Desarrolladora Frontend',
    location: 'Córdoba, Argentina',
    email: 'florcollosso@gmail.com',
    headline: 'Diseño interfaces en Figma y las llevo a producción con React.',
    summary:
      'Investigo, prototipo y programo interfaces web y móviles. Mi formación en diseño gráfico aparece en la tipografía, el color y la composición.',
    about: [
      'Soy diseñadora UX/UI y desarrolladora frontend en Córdoba. Vengo del diseño gráfico, y eso se nota en cómo cuido la tipografía, el color y la jerarquía visual.',
      'Me formé en desarrollo web full stack en Argentina Programa y en UX/UI en Coderhouse. Hoy trabajo en el sitio de MR Obras: hago los prototipos en Figma y los programo en React y TypeScript.',
      'Me interesan los equipos donde diseño y desarrollo trabajan juntos desde el principio, porque ahí es donde mejor funciono.',
    ],
    photo: { base: '/images/profile-img', alt: 'Florencia Collosso sonriendo, con un saco celeste' },
    socials: [
      { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/florencia-collosso/' },
      { id: 'github', label: 'GitHub', url: 'https://github.com/FlorCollosso' },
      { id: 'behance', label: 'Behance', url: 'https://www.behance.net/florcollos491e' },
    ],
  },

  projects: [
    {
      id: 'mr-obras',
      title: 'MR Obras',
      category: 'web',
      year: '2024 – actualidad',
      summary:
        'Sitio corporativo para una constructora de Córdoba especializada en steel framing y construcción en seco.',
      role: 'Diseño UX/UI y desarrollo frontend',
      challenge:
        'La empresa necesitaba mostrar sus servicios, obras y tipologías de vivienda, y recibir pedidos de presupuesto desde el celular.',
      process: [
        'Arquitectura de contenidos y prototipo en Figma',
        'Desarrollo con React, TypeScript, Vite y Tailwind CSS',
        'Recorridos 360° de obras terminadas con Photo Sphere Viewer',
        'Navegación por secciones con React Router',
      ],
      highlights: [
        'Títulos y meta descripciones pensados para buscadores',
        'Texto alternativo en todas las imágenes',
        'Diseño responsive, priorizando el uso en celular',
      ],
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Figma'],
      image: {
        base: '/images/projects/mr-obras',
        alt: 'Notebook sobre un muro de ladrillos en una obra de steel framing, mostrando la portada del sitio de MR Obras',
        position: '65% center',
      },
      accent: 'teal',
      links: {
        live: 'https://mrobras.com.ar',
        code: 'https://github.com/FlorCollosso/web-mr-obras',
      },
      featured: true,
    },
    {
      id: 'sistema-tickets',
      title: 'Sistema de Tickets',
      category: 'ux',
      kicker: 'Diseño UX/UI · Software de gestión',
      client: 'Ministerio de Desarrollo Social · Argentina',
      year: '2023',
      summary:
        'Sistema interno para registrar, asignar y seguir pedidos de soporte informático, con pantallas propias para cada rol. En 2026 retomé el diseño para completar el prototipo.',
      role: 'Diseño UX/UI dentro de un equipo de desarrollo',
      tags: ['Adobe XD', 'Illustrator'],
      image: {
        base: '/images/projects/sistema-tickets/portada/tarjeta',
        alt: 'Tablero del Sistema de Tickets, con encabezado celeste y contadores de color, y por delante los paneles de Asignación e Historial de un ticket',
      },
      accent: 'teal',
      // Sin demo pública por ahora: al publicarla, sumar links.prototype
      links: {},
      featured: true,
    },
    {
      id: 'rodanteros',
      title: 'Rodanteros',
      category: 'ux',
      year: '2025',
      summary:
        'App para viajeros en motorhomes, vans y campers: planificar rutas, descubrir lugares y conectar con otros viajeros.',
      role: 'Investigación, diseño UX/UI y prototipado',
      challenge:
        'Quienes viajan en casas rodantes no tienen una plataforma que centralice información útil para su tipo de viaje.',
      process: [
        'Análisis de competencia a partir de reseñas reales de Google Maps y Lambus',
        'User personas y puntos de vista (POV)',
        'Storyboard y flujos de usuario',
        'Wireframes y prototipo navegable basado en Material Design',
      ],
      tags: ['Design Thinking', 'Figma', 'Material Design', 'User research'],
      image: {
        base: '/images/projects/rodanteros/cover/rodanterxs-16x11',
        alt: 'Portada de Rodanteros: el logo Rodanterxs sobre una ruta entre bosques otoñales con una casa rodante, y un celular con el feed y el mapa de la app',
      },
      accent: 'rose',
      links: {
        caseStudy: 'https://florcollosso.myportfolio.com/rodanteros-proyecto-final-de-diseno-uxui-coderhouse',
        prototype:
          'https://www.figma.com/proto/BVsRtO0phklPSM1YxWMmwA/Rodanteros-Prototipo?node-id=182-3225&starting-point-node-id=182%3A3225',
      },
      featured: true,
    },
    {
      id: 'spark',
      title: 'Spark',
      category: 'ux',
      year: '2025',
      summary:
        'App con retos diarios y breves para personas creativas que no saben por dónde empezar.',
      role: 'Diseño UX/UI y prototipado',
      process: ['Investigación', 'Definición del problema', 'Ideación', 'Prototipado', 'Testeo con usuarios'],
      tags: ['Figma', 'Prototipado', 'Testeo de usabilidad'],
      image: {
        base: '/images/projects/spark/cover/tarjeta',
        alt: 'Portada de Spark: tres celulares sobre un resplandor verde lima; el del centro muestra el logo y el inicio de sesión “¡Bienvenidos Creativos!”',
      },
      accent: 'ink',
      links: {
        caseStudy: 'https://florcollosso.myportfolio.com/trabajo-final-spark-prototipado-coderhouse',
        prototype:
          'https://www.figma.com/proto/Zz2qMaKB7aYvyGVqhPx2NG/Spark-App?node-id=281-3528&starting-point-node-id=449%3A2526',
      },
      featured: true,
    },
    {
      id: 'los-andes',
      title: 'Los Andes',
      category: 'editorial',
      year: '2024',
      summary: 'Revista de turismo de doce páginas sobre los destinos, las culturas y la biodiversidad de la cordillera de los Andes.',
      role: 'Diseño editorial y diagramación',
      tags: ['InDesign', 'Photoshop', 'Retícula', 'Tipografía'],
      image: {
        base: '/images/projects/los-andes/cover/revista',
        alt: 'La revista Los Andes: la tapa con Machu Picchu junto a una doble página abierta',
      },
      accent: 'teal',
      links: {},
    },
    {
      id: 'magic-bloom',
      title: 'Magic Bloom',
      category: 'brand',
      year: '2024',
      summary: 'Identidad visual para un estudio de diseño: logo, paleta, tipografías y piezas impresas.',
      role: 'Diseño de identidad',
      tags: ['Branding', 'Illustrator', 'Photoshop'],
      image: {
        base: '/images/projects/magic-bloom/portada/logo-ilustracion',
        alt: 'Logotipo de Magic Bloom en blanco sobre un paisaje nocturno violeta con montañas y flores luminosas',
      },
      accent: 'rose',
      links: { caseStudy: 'https://florcollosso.myportfolio.com/magic-bloom-proyecto-final-coderhouse' },
    },
    {
      id: 'ocha',
      title: "O'Cha, casa de té",
      category: 'brand',
      year: '2022',
      summary: 'Tarjetas e invitación para la inauguración de una casa de té en barrio Güemes, Córdoba.',
      role: 'Diseño gráfico',
      tags: ['Editorial', 'Illustrator', 'Photoshop'],
      image: {
        base: '/images/projects/ocha/portada/mockup',
        alt: "La invitación de O'Cha apoyada en una tetera blanca, sobre una mesa en un jardín junto a la tarjeta de India",
      },
      links: { caseStudy: 'https://florcollosso.myportfolio.com/tarjetas-de-evento-para-casa-de-te-trabajo-practico' },
    },
    {
      id: 'fpfix',
      title: 'FPfix',
      category: 'brand',
      summary: 'Logotipo para un servicio técnico de celulares.',
      role: 'Diseño de identidad',
      tags: ['Branding', 'Illustrator'],
      image: {
        base: '/images/projects/fpfix/portada/logo',
        alt: 'Logo de FPfix sobre fondo oscuro: una F gris, una P en degradé violeta a celeste y un celular con una llave',
      },
      links: {},
    },
    {
      id: 'crafting',
      title: 'Crafting',
      category: 'brand',
      summary: 'Marca, posts de Instagram y empaque para un emprendimiento de objetos impresos en 3D.',
      role: 'Diseño gráfico',
      tags: ['Branding', 'Redes', 'Packaging'],
      image: {
        base: '/images/projects/crafting/portada/caja',
        alt: 'Caja de Crafting naranja con textura, el logo blanco sobre un círculo amarillo en la tapa',
      },
      links: {},
    },
    {
      id: 'stand-unc',
      title: 'Stand UNC',
      category: 'spatial',
      year: '2025',
      summary: 'Propuesta académica de gráfica y señalética para un stand de la Facultad de Ciencias Químicas de la UNC.',
      role: 'Diseño espacial / Diseño gráfico',
      tags: ['Señalética', 'Render 3D', 'Illustrator'],
      image: {
        base: '/images/projects/stand-unc/portada/render-frente',
        alt: 'Render del stand visto de frente, con tres paredes gráficas en azul y la tabla periódica al fondo',
      },
      links: {},
    },
    {
      id: 'pokedex',
      title: 'Pokédex',
      category: 'web',
      year: '2023–2026',
      summary: 'Aplicación web para buscar Pokémon, comparar sus estadísticas y recorrer sus regiones en un mapa interactivo.',
      role: 'Diseño de interfaz y desarrollo frontend',
      tags: ['React', 'TypeScript', 'PokéAPI'],
      image: {
        base: '/images/projects/pokedex/portada/tarjeta',
        alt: 'Pantalla principal de la Pokédex: una grilla de tarjetas con sprites, tipos y estadísticas sobre un fondo azul noche',
        position: 'left top',
      },
      links: {
        live: 'https://jeweled-mediumvioletred-gnat-11.hostingersite.com',
        code: 'https://github.com/FlorCollosso/pokedex',
      },
    },
    {
      id: 'gotas-de-oasis',
      title: 'Gotas de Oasis',
      category: 'brand',
      year: '2026',
      summary: 'Trabajo práctico de packaging para una línea de té: dos sabores en cajas de 20 y 50 saquitos, sobres y etiquetas.',
      role: 'Diseño gráfico',
      tags: ['Packaging', 'Logo', 'Modelos 3D'],
      image: {
        base: '/images/projects/gotas-de-oasis/portada/tarjeta',
        alt: 'Caja de té Naranja de Invierno con una naranja ilustrada y un arco verde por el que asoma un sobre',
      },
      links: { model: '/3d/gotas-de-oasis.html#caja=n20' },
    },
    {
      id: 'raisse',
      title: 'RAISSË',
      category: 'brand',
      year: '2026',
      summary: 'Trabajo práctico de packaging para dos jabones naturales: etiquetas troqueladas y papel de seda estampado.',
      role: 'Diseño gráfico',
      tags: ['Packaging', 'Etiquetas', 'Modelos 3D'],
      image: {
        base: '/images/projects/raisse/portada/tarjeta',
        alt: 'Dos jabones envueltos en papel de seda: Lavanda con etiqueta en forma de flor y Miel y Cera de Abejas con etiqueta hexagonal',
      },
      links: { model: '/3d/raisse.html' },
    },
  ],

  experience: [
    {
      id: 'mr-obras',
      title: 'Diseñadora UX/UI y Desarrolladora Frontend',
      organization: 'MR Obras',
      period: 'Dic 2024 – actualidad',
      location: 'Córdoba',
      bullets: [
        'Diseñé en Figma y programé el sitio corporativo mrobras.com.ar.',
        'Implementé recorridos 360° de obras y navegación por secciones con React Router.',
        'Diseño piezas gráficas y campañas de publicidad digital y redes sociales.',
      ],
      tags: ['React', 'TypeScript', 'Tailwind CSS'],
    },
    {
      id: 'ministerio',
      title: 'Desarrolladora y Diseñadora Web',
      organization: 'Ministerio de Desarrollo Social',
      period: 'Abr 2023 – Sep 2023',
      bullets: [
        'Prototipé interfaces para la aplicación del equipo.',
        'Maqueté e implementé estilos CSS en una aplicación desarrollada en React.',
        'Ajusté y mejoré componentes existentes junto al equipo de desarrollo.',
      ],
      tags: ['React', 'CSS'],
    },
  ],

  education: [
    {
      id: 'coderhouse',
      title: 'Carrera de Desarrollo UX/UI',
      organization: 'Coderhouse',
      period: '2023 – 2025',
    },
    {
      id: 'argentina-programa',
      title: 'Web Full Stack Jr.',
      organization: 'Argentina Programa 4.0',
      period: '2022 – 2023',
    },
    {
      id: 'ies',
      title: 'Tec. en Diseño Gráfico',
      organization: 'Colegio Universitario IES',
      period: 'En curso',
      ongoing: true,
    },
  ],

  skills: [
    {
      id: 'frontend',
      title: 'Frontend',
      items: ['HTML', 'CSS', 'Sass', 'Tailwind CSS', 'JavaScript', 'TypeScript', 'React', 'React Router', 'Angular', 'Vite'],
    },
    {
      id: 'ux',
      title: 'UX/UI',
      items: ['Figma', 'Adobe XD', 'Design Thinking', 'User personas', 'Wireframes', 'Prototipado', 'Material Design'],
    },
    {
      id: 'graphic',
      title: 'Diseño gráfico y motion',
      items: ['Illustrator', 'Photoshop', 'InDesign', 'After Effects'],
    },
    {
      id: 'tools',
      title: 'Herramientas',
      items: ['Git', 'GitHub', 'MySQL'],
    },
  ],

  languages: ['Español nativo', 'Inglés intermedio (B1)'],

  // Easter egg: aparece al tocar el papelito escondido entre los libros del inicio.
  // Es un texto personal: cambialo por algo tuyo cuando quieras.
  secretNote: {
    greeting: 'Hola, curiosa (o curioso):',
    body: [
      'Si encontraste esta nota, probablemente seamos parecidas: te fijás en los detalles que casi nadie mira.',
      'Armé este rincón con las cosas que me gustan: libros que se acumulan, luz cálida y un gato que se sienta justo arriba de lo que estás haciendo. Para mí diseñar es eso: cuidar cómo se siente estar en un lugar, aunque ese lugar sea una pantalla.',
      'Gracias por quedarte un ratito más.',
    ],
    signature: 'Flor',
    postscript: 'P.D.: el gato todavía no tiene nombre. Se aceptan sugerencias por mail.',
  },

  // Mis gatitas, en los cuadros del estante de abajo. Al tocar cada cuadro aparece su notita.
  // Para usar fotos reales: guardalas en public/images/gatitas/ (micha-640.webp, micha-1280.webp)
  // y descomentá la línea `photo`. Mientras tanto se ve un retrato ilustrado con estos colores.
  // Mis gatitas: cada una tiene su cuadrito en la repisa de abajo (ver petFrames en data/scene.ts,
  // donde se elige también el color del marco). Para cambiar la frase, editá `note`.
  pets: [
    {
      id: 'micha',
      name: 'Micha',
      note: 'Experta en siestas al sol y en ronronear justo cuando empieza una videollamada.',
      photo: { base: '/images/gatitas/micha', alt: 'Micha, mi gatita naranja, recostada sobre una manta', position: '50% 34%' },
    },
    {
      id: 'nami',
      name: 'Nami',
      note: 'Jefa de control de calidad: si no se sentó sobre el teclado, el diseño no está aprobado.',
      photo: { base: '/images/gatitas/nami', alt: 'Nami, mi gatita gris, sentada sobre el escritorio', position: '50% 22%' },
    },
  ],
}
