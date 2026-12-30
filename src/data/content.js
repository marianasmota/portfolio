export const profile = {
  name: 'Mariana Mota',
  role: 'Product Designer',
  shortTagline: 'Design, Information Architecture, Technology',
  tagline:
    'I design the structure underneath the interface — information architecture, taxonomies and conversational behaviour for AI and data-heavy products.',
  aboutTeaser:
    'I design the structure underneath complex, data-heavy and AI-enabled products: information architecture, taxonomies and conversational behaviour. I work at system level, not just screen level. I can design the taxonomy an AI model learns from, the conversation an assistant has, and the interface people use, and make the three consistent.',
  focusAreas: ['Design', 'Information Architecture', 'Technology'],
  home: {
    subtitle:
      "A designer who's also a librarian? Proof you can be creative and still love making rules.",
  },
  library: {
    title: 'My work library',
    intro:
      'Each book is a case I worked on. Hover over a book to see its cover and read the synopsis.',
    hint: "P.S.: be careful, don't judge a book by its cover.",
  },
  hero: {
    greeting: "Hi, I'm ",
    name: 'Mariana Mota',
    line2: 'a Brazilian product designer based in Barcelona.',
    paragraphs: [
      "I came to design from library science, where I learned that information is only useful when someone can find it, and understand what they found. I still think that's most of the job.",
      'To me, design is translation: taking something tacit, a frustration, a habit, a need no one has named yet, and giving it a structure people can use. Today I do that for AI and data products, where the structure is often invisible: the taxonomy a model learns from, the conversation an assistant has, the interface people use on top of both. I like that work best when rigour and the invisible have to share the same room.',
    ],
  },
  // Short catalog records inside the About and All books covers on the home page
  records: {
    about: [
      { label: 'Role', value: 'Product designer' },
      { label: 'Specialist', value: 'Information architecture' },
      { label: 'Degree', value: 'Library science' },
      { label: "Master's", value: 'Information science' },
      { label: 'Based in', value: 'Barcelona' },
      { label: 'Subjects', value: 'AI, information architecture, taxonomies' },
    ],
    allBooks: [
      { label: 'Period', value: '2021 – 2026' },
      { label: 'Subjects', value: 'AI UX, IA, research, UI' },
    ],
  },
  about: {
    // The page title, one entry per staggered line
    hello: ['Hi,', "I'm", 'Mariana'],
    // Catalog record on the About page
    record: [
      { label: 'Role', value: 'Product designer' },
      { label: 'Specialist', value: 'Information architecture' },
      { label: 'Degree', value: 'Library science' },
      { label: "Master's", value: 'Information science' },
      { label: 'Based in', value: 'Barcelona' },
      { label: 'Languages', value: 'Portuguese, English, Spanish (basic)' },
      { label: 'Tools', value: 'Claude, Figma, Photoshop' },
    ],
    subjects: ['AI', 'Information architecture', 'Taxonomies'],
    sections: [
      {
        heading: 'About me',
        paragraphs: [
          "I'm a product designer specialized in information architecture. I'm drawn to problems with layers of complexity, which are common in AI and data products. I started in library science, where I learned that information is only useful when people can find it. That idea took me to information architecture, then to Birdie, where I built taxonomies that trained machine learning models. At Globo, Latin America's largest media company, I took AI tools for advertising from first idea to production. Along the way I did a Master's on taxonomies for recommendation systems, and I now teach Information Architecture at The Starter.",
        ],
        jobs: [
          {
            role: 'Information Architecture Instructor',
            company: 'The Starter',
            period: '2025–Present',
            text: 'I created and teach a 4-week course on information architecture for digital and AI-enabled products.',
          },
          {
            role: 'Product Designer',
            company: 'Globo',
            period: '2022–2026',
            text: 'Designed AI-enabled and data products for advertising and audience intelligence, including Personas (−60% time to segment).',
          },
          {
            role: 'Information Architect',
            company: 'Birdie',
            period: '2020–2022',
            text: 'Designed taxonomies and an ontology for language-model training.',
          },
          {
            role: 'UX Designer',
            company: 'Freelance',
            period: '2017–2020',
            text: 'Designed information architecture and navigation for websites and apps, plus creative design for social media.',
          },
        ],
      },
      {
        heading: 'How I work',
        paragraphs: [
          'I start from the problem: how people think, what they expect, and where systems fail them. To me, design feels like translation, taking something tacit (a frustration, a need, a behaviour no one has named yet) and turning it into something clear and usable.',
          "AI has changed how fast I get there. I use it to analyse research videos and text files, cross-check findings across studies and prototype ideas early. I've also built my own information architecture skills and agents, which take the repetitive structural work off my plate. AI speeds up the groundwork; the judgment about what matters stays with me.",
          'And now you know how someone can be creative and still like to make rules: sometimes you need a solid structure before you can make changes in a creative and fun way.',
        ],
      },
    ],
  },
  skills: [
    'Information Architecture',
    'Taxonomies & Ontologies',
    'AI & Conversational Design',
    'Data-heavy Interfaces',
    'User Research',
    'UX UI Design',
    'Heuristic Evaluation',
    'AI-assisted Prototyping',
  ],
  contact: {
    email: 'marianamk3@gmail.com',
    linkedin: 'https://linkedin.com/in/marianasmota',
    bookCall: 'https://calendar.app.google/iAFWChPJPLbtvi5a7',
    github: 'https://github.com/marianasmota',
  },
}

export const projects = [
  {
    id: 'personas',
    spine: {
      color: '#b8325f',
      height: 1,
      gradient: ['#2d2f78', '#7c109b', '#c022b9', '#e24aa4', '#ee779d'],
    },
    name: 'Personas',
    description:
      'AI audience segmentation at Globo, from first idea to production. −60% time to segment.',
    record: [
      { label: 'Role', value: 'Product designer, sole designer on the team', short: 'Sole product designer' },
      { label: 'Company', value: 'Globo · Globo Ads' },
      { label: 'Period', value: 'Nov 2025 – May 2026' },
      { label: 'Team', value: 'PM, PO, data scientist, 2 data engineers, developer' },
      { label: 'Status', value: 'In production' },
      { label: 'Key result', value: '−60% time to segment' },
    ],
    tags: ['AI UX', 'Information Architecture', 'UX Research'],
    image: 'personas.webp',
    link: '',
    status: 'live',
  },
  {
    id: 'gloria',
    spine: {
      color: '#2f3d63',
      height: 0.92,
      gradient: ['#b0dad3', '#476dd4', '#2c41db', '#2c39f4', '#787df9'],
    },
    name: 'AI Assistant',
    description:
      "Reframed a UI refresh into a redesign of an internal AI assistant's information architecture and conversation.",
    record: [
      {
        label: 'Role',
        value: 'Information architecture, interface, conversation design',
        short: 'IA, interface, conversation',
      },
      { label: 'Company', value: 'Globo' },
      { label: 'Period', value: 'Jul – Nov 2025' },
      { label: 'Team', value: 'PO, 2 designers, data scientist, data engineer, 2 developers' },
      { label: 'Status', value: 'Launched to a test group of managers' },
      {
        label: 'Key result',
        value: 'Became an internal reference across areas',
        short: 'Internal reference across areas',
      },
    ],
    tags: ['AI UX', 'Conversation Design', 'Information Architecture'],
    image: 'gloria.webp',
    link: '',
    status: 'live',
  },
  {
    id: 'ebikes',
    spine: {
      color: '#5f6b3a',
      height: 0.97,
      gradient: ['#cfe93f', '#6eab69', '#8c9b82', '#c79775', '#e66850', '#f26a87'],
    },
    name: 'Ebikes',
    description:
      'The taxonomy and ontology an ML model learned from, turning scattered feedback into a continuous insight system.',
    record: [
      { label: 'Role', value: 'Research lead, information architect' },
      { label: 'Company', value: 'Birdie, for an e-bike brand', short: 'Birdie' },
      { label: 'Period', value: '2021' },
      { label: 'Industry', value: 'Feedback analytics · B2B SaaS' },
      { label: 'Tools', value: 'Miro, Notion, Tableau' },
      {
        label: 'Key result',
        value: 'A continuous insight system instead of a one-off study',
        short: 'Continuous insight system',
      },
    ],
    tags: ['Information Architecture', 'Research'],
    image: 'ebikes.webp',
    link: '',
    status: 'live',
  },
  {
    id: 'crypto-wallet',
    spine: {
      color: '#b9822f',
      height: 0.88,
      gradient: ['#243a2a', '#2c6b36', '#2f8a3b', '#35a142', '#4cbf55'],
    },
    name: 'Crypto Wallet',
    description:
      'Self-initiated concept: a self-custody wallet designed first for beginners.',
    record: [
      { label: 'Role', value: 'Solo product designer: research, UX, UI', short: 'Solo designer, research to UI' },
      { label: 'Type', value: 'Self-initiated concept' },
      { label: 'Period', value: 'Jan – Mar 2026' },
      { label: 'Duration', value: '12 weeks' },
      { label: 'Focus', value: 'Self-custody wallet designed first for beginners' },
    ],
    tags: ['UI Design', 'UX Design'],
    image: 'crypto-wallet.webp',
    link: '',
    status: 'live',
  },
]

/* Work page filters — label to the project ids it shows.
   Information Architecture has no explicit list: it means "all",
   same as its role as the umbrella discipline in profile.focusAreas. */
export const workFilters = [
  { label: 'IA Designer', ids: ['gloria', 'personas'] },
  { label: 'UX/UI', ids: ['crypto-wallet'] },
  { label: 'Research', ids: ['ebikes'] },
  { label: 'Information Architecture', ids: null },
]
