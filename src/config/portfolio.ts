export const portfolioContent = {
  person: {
    name: 'Sayeed Bin Ataur Rahman Aditta',
    role: 'English Studies BA Student',
    company: 'Canadian University of Bangladesh',
    location: 'Dhaka, Bangladesh',
    email: 'sayeedaditta@gmail.com',
    linkedin: 'https://www.linkedin.com/in/sayeed-bin-ataur-rahman-aditta/',
    github: 'https://sites.google.com/view/sayeedbinataurrahmanaditta',
  },
  about: {
    title: 'Researcher profile',
    description:
      "English Studies BA (expected June 2026) student with a strong interest and passion for children's literature, media/cultural studies, and comparative literature.",
    summary: [
      'Focuses on text-focused research, applying digital humanities methods to explore intersections of artificial intelligence, culture, and borders.',
      'Current research centers on borders, data governance, and narrative authority—how data systems shape stories, identity, and access.',
      'Executed a strategic transfer from East West University to Canadian University of Bangladesh to pursue focused comparative-literature training.',
    ],
    focusAreas: [
      {
        title: 'Comparative Literature',
        description:
          'Analysis of personal affect, ambient politics, and social structures across varying literary works and contexts.',
      },
      {
        title: 'Data Governance & Borders',
        description:
          'Investigating the implications of data quality as a form of border discipline and narrative control.',
      },
      {
        title: "Children's Literature & Media",
        description:
          'Exploring how artificial intelligence impacts cultural narratives and economic markets for minority entrepreneurs.',
      },
    ],
    educations: [
      {
        school: 'Canadian University of Bangladesh',
        degree: 'B.A. in English',
        period: 'Current (Expected June 2026)',
        notes: 'CGPA: 3.97 / 4.00',
      },
      {
        school: 'National Ideal College',
        degree: 'Higher Secondary Certificate (HSC) — Science',
        period: '2020',
        notes: 'Final Grade: GPA 5.00',
      },
    ],
    publications: [
      {
        title: 'Formats of Belief: Documentary Form and Adolescent Credibility in Young Adult Fiction',
        details: 'BA (Hons.) thesis in English, Canadian University of Bangladesh. April 2026.',
        link: 'https://doi.org/10.17613/7v5pr-r4619'
      },
      {
        title: 'Background Radiation, Private Proof: Ambient Politics and Privatized Feeling in Normal People and Norwegian Wood',
        details: 'Published by Elsevier. January 24, 2026.',
        link: 'https://doi.org/10.2139/ssrn.6126526'
      }
    ],
    languages: ['Bengali', 'English'],
  },
  projects: {
    intro:
      'A collection of conference presentations and academic research papers highlighting cross-cultural and comparative literary studies.',
    items: [
      {
        title: 'The Border Error Budget: Data Quality as Border Discipline in Eurodac',
        client: '2026 Intersectional Studies Remote Conference',
        summary:
          'Presented at the South Carolina State University conference, exploring data systems as mechanisms of border enforcement.',
        responsibilities: [
          'Analyzed data quality control measures in Eurodac.',
          'Discussed the implications of data categorization on migrant identities.',
          'Presented findings to a remote audience of scholars and peers.'
        ],
        tags: [
          'Data Governance',
          'Border Discipline',
          'Intersectional Studies',
        ],
      },
      {
        title: 'The Mathematical Aporia: Logic as a Transversal Gateway',
        client: 'Comparative Borders Conference',
        summary:
          'Presented at Brock University, examining comparative border narratives of Zia Haider Rahman and Madeleine Thien.',
        responsibilities: [
          'Conducted comparative literary analysis of selected texts.',
          'Explored logic and mathematics as narrative devices for crossing cultural borders.',
          'Participated in the "Culture Across Borders" panel discussion.'
        ],
        tags: [
          'Comparative Literature',
          'Border Narratives',
          'Cultural Studies',
        ],
      },
      {
        title: "Human Authored as Trust-Tech: Paratextual Certification Against Klara's Voice",
        client: '1st National Undergraduate and Graduate Conference',
        summary:
          'An exploration of authorship and trust in the context of AI narratives, presented at a national conference on English Language and Literature.',
        responsibilities: [
          'Analyzed the paratextual elements of contemporary literature.',
          'Examined the concept of human authorship in contrast to artificial intelligence.',
          'Engaged with peers on the topic of AI and literary credibility.'
        ],
        tags: [
          'AI and Literature',
          'Authorship',
          'Trust-Tech',
        ],
      },
    ],
  },
  experience: {
    intro:
      'Academic certifications, volunteer work, and foundational workflow for literary research.',
    roles: [
      {
        company: 'Campus Literary Events',
        title: 'Event Organizer & Volunteer',
        period: 'Ongoing',
        tenure: 'Academic Volunteering',
        summary:
          'Assisted in organizing 3+ major events, including debates, readings, and workshops, receiving strong participant satisfaction feedback.',
        highlights: [
          'Coordinated logistics and participant communications for literary debates and readings.',
          'Facilitated workshops aimed at improving student engagement with literature.',
          'Received positive feedback for organizational skills and event success.',
        ],
      },
      {
        company: 'Educational Outreach',
        title: 'English Tutor',
        period: 'Past Experience',
        tenure: 'Volunteer Work',
        summary:
          'Provided over 40 hours of English tutoring for underprivileged students, improving their basic literacy and conversational skills.',
        highlights: [
          'Developed customized lesson plans to address individual student needs.',
          'Enhanced foundational reading and writing skills for students from diverse backgrounds.',
          'Fostered a supportive and encouraging learning environment.',
        ],
      },
    ],
    workflow: [
      'Theoretical framing and primary text selection',
      'Archival research and digital humanities methodology application',
      'Drafting and iterative comparative analysis',
      'Peer review, presentation, and publication preparation',
    ],
  },
  skills: {
    intro:
      'A blend of literary analysis techniques, domain expertise, and technical skills supporting modern digital humanities research.',
    groups: [
      {
        title: 'Research & Domain Knowledge',
        items: [
          'Cross-cultural Research',
          'Literary Analysis',
          'Text Mining',
          'Cross-border Transactions',
          'Migration Projects',
          'Immigration Law',
          'Immigration Policy',
          'Border Management',
        ],
      },
      {
        title: 'Communication & Discourse',
        items: [
          'Content Writing',
          'Discourse Analysis',
          'Academic Writing',
          'Conference Presentation',
          'Editing and Proofreading',
        ],
      },
      {
        title: 'Technical Skills',
        items: [
          'Python',
          'JavaScript',
          'Java',
          'Border Gateway Protocol (BGP)',
          'Digital Humanities Tools',
        ],
      },
    ],
  },
  contact: {
    title: 'Start the conversation',
    description:
      'Best suited for roles and collaborations involving literary research, digital humanities, academic writing, and cross-cultural studies.',
    availability: [
      'Graduate school admissions and fellowships',
      'Research assistant positions',
      'Academic conferences and publishing opportunities',
    ],
  },
} as const;
