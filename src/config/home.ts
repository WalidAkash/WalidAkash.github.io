export const homeContent = {
  hero: {
    eyebrow: 'Hi, I am Sayeed',
    title: 'Sayeed Bin Ataur Rahman Aditta',
    role: 'English Studies BA Student & Researcher',
    description:
      "A passionate English Studies student with a strong focus on children's literature, media/cultural studies, and comparative literature, supported by digital humanities methods and text-focused research.",
    image: {
      src: '/sayeed_profile_photo.PNG',
      alt: 'Sayeed Bin Ataur Rahman Aditta',
    },
    actions: [
      { href: '/projects', label: 'View publications', variant: 'primary' },
      { href: '/contact', label: 'Contact Sayeed', variant: 'secondary' },
    ],
    stats: [
      { label: 'CGPA', value: '3.97 / 4.00' },
      { label: 'Focus', value: 'Comparative Lit' },
      { label: 'Research', value: 'Cross-cultural' },
    ],
  },
  about: {
    eyebrow: 'About',
    title: 'Exploring borders, data governance, and narrative authority.',
    description:
      'My research investigates how data systems shape stories, identity, and access. I am focused on independent archival projects, textual analysis, and sharing my findings at academic conferences.',
    points: [
      'Applies digital humanities methods to analyze the intersection of artificial intelligence and cultural narratives.',
      'Investigates the sociopolitical implications of data quality and border discipline in modern society.',
      'Presents comprehensive literary analyses connecting personal affect to broader structures at remote and global conferences.',
    ],
  },
  skills: {
    eyebrow: 'Skills',
    title: 'Research & Technical toolkit',
    groups: [
      {
        label: 'Domain Knowledge',
        items: ['Literary Analysis', 'Cross-cultural Research', 'Text Mining', 'Immigration Policy'],
      },
      {
        label: 'Communication',
        items: ['Bengali', 'English', 'Content Writing', 'Discourse'],
      },
      {
        label: 'Technical',
        items: ['Python', 'JavaScript', 'Java', 'BGP'],
      },
    ],
  },
  projects: {
    eyebrow: 'Publications & Presentations',
    title: 'Selected research work',
    items: [
      {
        title: 'Formats of Belief: Documentary Form and Adolescent Credibility in Young Adult Fiction',
        description:
          'BA thesis analyzing documentary forms in YA fiction. Supervised by Rezina Sultana, Canadian University of Bangladesh.',
        tags: ['BA Thesis', 'YA Fiction', 'Literary Analysis'],
      },
    ],
  },
  experience: {
    eyebrow: 'Experience',
    title: 'Academic engagement',
    role: 'Undergraduate Researcher',
    company: 'Canadian University of Bangladesh',
    duration: 'Current',
    summary:
      'Actively engaging in academic research, conference presentations, and volunteer educational outreach while maintaining a high academic standing.',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Open to research and higher studies opportunities.',
    description:
      'Best fit for: Graduate programs in Literature or Digital Humanities, research assistantships, and cross-cultural academic collaborations.',
    email: 'mailto:sayeedaditta@gmail.com',
  },
} as const;
