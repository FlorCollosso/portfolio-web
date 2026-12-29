import type { PortfolioData, Project, TimelineItem } from '../types/portfolio'
import { portfolioData as es } from './portfolioData'

// English version of the content. It reuses everything that doesn't change between languages
// (ids, links, images, tags, brand names) and only overrides the text, matched by id.
// To edit a translation, change it here; to add a project, add it to portfolioData.ts and give it an entry below.

type ProjectText = Pick<Project, 'summary' | 'role'> & Partial<Pick<Project, 'title' | 'year' | 'challenge' | 'process' | 'highlights' | 'tags' | 'kicker'>> & { alt?: string }
type TimelineText = Partial<Pick<TimelineItem, 'title' | 'organization' | 'period' | 'bullets'>>

const projects: Record<string, ProjectText> = {
  'mr-obras': {
    year: '2024 – present',
    summary: 'Corporate website for a construction company in Córdoba that specializes in steel framing and dry construction.',
    role: 'UX/UI design and frontend development',
    challenge: 'The company needed to show its services, past builds and home models, and receive quote requests from mobile phones.',
    process: [
      'Content architecture and prototype in Figma',
      'Built with React, TypeScript, Vite and Tailwind CSS',
      '360° tours of finished builds with Photo Sphere Viewer',
      'Section-based navigation with React Router',
    ],
    highlights: ['Titles and meta descriptions written with search engines in mind', 'Alt text on every image', 'Responsive design, mobile first'],
    alt: 'Laptop on a brick wall at a steel-framing construction site, showing the MR Obras homepage',
  },
  'sistema-tickets': {
    title: 'Ticket Management System',
    kicker: 'UX/UI Design · Enterprise Software',
    summary:
      'An internal system for logging, assigning and tracking IT support requests, with screens tailored to each role. In 2026 I returned to the design to complete the prototype.',
    role: 'UX/UI design within a development team',
    alt: 'Ticket system dashboard, with a sky-blue header and colored counters, and in front of it the Assignment and History panels of a ticket',
  },
  rodanteros: {
    summary: 'An app for people traveling in motorhomes, vans and campers: plan routes, discover places and connect with other travelers.',
    role: 'Research, UX/UI design and prototyping',
    challenge: 'People who travel in RVs don’t have one platform that gathers the information they actually need for that kind of trip.',
    process: [
      'Competitive analysis based on real reviews from Google Maps and Lambus',
      'User personas and points of view (POV)',
      'Storyboard and user flows',
      'Wireframes and a clickable prototype based on Material Design',
    ],
    alt: 'Rodanteros cover: the Rodanterxs logo over a road through autumn woods with an RV, and a phone showing the app’s feed and map',
  },
  spark: {
    summary: 'An app with short daily challenges for creative people who don’t know where to start.',
    role: 'UX/UI design and prototyping',
    process: ['Research', 'Problem definition', 'Ideation', 'Prototyping', 'User testing'],
    tags: ['Figma', 'Prototyping', 'Usability testing'],
    alt: 'Spark cover: three phones over a lime glow; the center one shows the logo and the “¡Bienvenidos Creativos!” sign-in screen',
  },
  'los-andes': {
    summary: 'A twelve-page travel magazine about the destinations, cultures and wildlife of the Andes.',
    role: 'Editorial design and layout',
    tags: ['InDesign', 'Photoshop', 'Grid', 'Typography'],
    alt: 'Los Andes magazine: the Machu Picchu cover next to an open spread',
  },
  'magic-bloom': {
    summary: 'Visual identity for a design studio: logo, palette, typefaces and printed pieces.',
    role: 'Identity design',
    alt: 'Magic Bloom logo in white over a purple night landscape with mountains and glowing flowers',
  },
  ocha: {
    title: 'O’Cha, tea house',
    summary: 'Cards and an invitation for the opening of a tea house in Güemes, Córdoba.',
    role: 'Graphic design',
    alt: 'The O’Cha invitation leaning on a white teapot, on a garden table next to the India card',
  },
  fpfix: {
    summary: 'Logo for a phone repair service.',
    role: 'Identity design',
    alt: 'FPfix logo on a dark background: a gray F, a violet-to-cyan gradient P and a phone holding a wrench',
  },
  crafting: {
    summary: 'Brand, Instagram posts and packaging for a small business selling 3D-printed objects.',
    role: 'Graphic design',
    tags: ['Branding', 'Social media', 'Packaging'],
    alt: 'Textured orange Crafting box, with the white logo on a yellow circle on the lid',
  },
  'stand-unc': {
    summary: 'Academic proposal for the graphics and signage of a stand for UNC’s Faculty of Chemical Sciences.',
    role: 'Spatial design / Graphic design',
    tags: ['Signage', '3D render', 'Illustrator'],
    alt: 'Render of the stand from the front, with three blue graphic walls and the periodic table at the back',
  },
  pokedex: {
    summary: 'A web app to search for Pokémon, compare their stats and explore their regions on an interactive map.',
    role: 'Interface design and frontend development',
    alt: 'Pokédex main screen: a grid of cards with sprites, types and stats on a midnight-blue background',
  },
  'gotas-de-oasis': {
    summary: 'Packaging coursework for a tea line: two flavors in boxes of 20 and 50 tea bags, sachets and tags.',
    role: 'Graphic design',
    tags: ['Packaging', 'Logo', '3D models'],
    alt: 'Naranja de Invierno tea box with an illustrated orange and a green arch with a sachet sticking out',
  },
  raisse: {
    summary: 'Packaging coursework for two natural soaps: die-cut labels and patterned tissue paper.',
    role: 'Graphic design',
    tags: ['Packaging', 'Labels', '3D models'],
    alt: 'Two soaps wrapped in tissue paper: Lavanda with a flower-shaped label and Miel y Cera de Abejas with a hexagonal one',
  },
}

const experience: Record<string, TimelineText> = {
  'mr-obras': {
    title: 'UX/UI Designer & Frontend Developer',
    period: 'Dec 2024 – present',
    bullets: [
      'Designed the corporate website mrobras.com.ar in Figma and coded it.',
      'Implemented 360° tours of builds and section-based navigation with React Router.',
      'Design graphic pieces and digital advertising and social media campaigns.',
    ],
  },
  ministerio: {
    title: 'Web Developer & Designer',
    organization: 'Ministerio de Desarrollo Social (Ministry of Social Development)',
    period: 'Apr 2023 – Sep 2023',
    bullets: [
      'Prototyped interfaces for the team’s application.',
      'Built layouts and implemented CSS styles in a React application.',
      'Adjusted and improved existing components together with the development team.',
    ],
  },
}

const education: Record<string, TimelineText> = {
  coderhouse: { title: 'UX/UI Development Program' },
  'argentina-programa': { title: 'Full Stack Web Developer (Jr.)' },
  ies: { title: 'Graphic Design', period: 'In progress' },
}

const skillTitles: Record<string, string> = {
  graphic: 'Graphic design & motion',
  tools: 'Tools',
}
const skillItems: Record<string, string> = { Prototipado: 'Prototyping' }

const pick = <T extends { id: string }, O extends object>(items: T[], overrides: Record<string, O>, map: (item: T, o: O) => T) =>
  items.map((item) => (overrides[item.id] ? map(item, overrides[item.id]) : item))

export const portfolioDataEn: PortfolioData = {
  ...es,
  profile: {
    ...es.profile,
    role: 'UX/UI Designer and Frontend Developer',
    headline: 'I design interfaces in Figma and ship them with React.',
    summary:
      'I research, prototype and code web and mobile interfaces. My graphic design training shows in the type, color and composition.',
    about: [
      'I’m a UX/UI designer and frontend developer based in Córdoba, Argentina. I come from graphic design, and it shows in how I care for typography, color and visual hierarchy.',
      'I trained in full stack web development at Argentina Programa and in UX/UI at Coderhouse. Today I work on the MR Obras website: I prototype it in Figma and code it in React and TypeScript.',
      'I’m drawn to teams where design and development work together from day one, because that’s where I do my best work.',
    ],
    photo: { ...es.profile.photo, alt: 'Florencia Collosso smiling, wearing a light blue blazer' },
  },
  projects: pick(es.projects, projects, (p, o) => ({
    ...p,
    ...o,
    image: p.image && o.alt ? { ...p.image, alt: o.alt } : p.image,
  })),
  experience: pick(es.experience, experience, (item, o) => ({ ...item, ...o })),
  education: pick(es.education, education, (item, o) => ({ ...item, ...o })),
  skills: es.skills.map((group) => ({
    ...group,
    title: skillTitles[group.id] ?? group.title,
    items: group.items.map((item) => skillItems[item] ?? item),
  })),
  languages: ['Spanish (native)', 'English (intermediate, B1)'],
  secretNote: {
    greeting: 'Hello, curious one:',
    body: [
      'If you found this note, we’re probably alike: you notice the details almost nobody looks at.',
      'I put this corner together with things I love: books that keep piling up, warm light, and a cat that sits right on top of whatever you’re working on. To me, that’s what design is: caring about how it feels to be somewhere, even when that somewhere is a screen.',
      'Thanks for sticking around a little longer.',
    ],
    signature: 'Flor',
    postscript: 'P.S.: the cat still doesn’t have a name. Suggestions welcome by email.',
  },
  pets: es.pets.map((pet) =>
    pet.id === 'micha'
      ? {
          ...pet,
          note: 'Expert in sunny naps and in purring right when a video call starts.',
          photo: { ...pet.photo, alt: 'Micha, my orange cat, lying on a blanket' },
        }
      : pet.id === 'nami'
        ? {
            ...pet,
            note: 'Head of quality control: if she hasn’t sat on the keyboard, the design isn’t approved.',
            photo: { ...pet.photo, alt: 'Nami, my gray cat, sitting on the desk' },
          }
        : pet,
  ),
}
