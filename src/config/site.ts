export const siteConfig = {
  name: 'Sayeed Bin Ataur Rahman Aditta Portfolio',
  author: 'Sayeed Bin Ataur Rahman Aditta',
  description:
    'Personal portfolio for Sayeed Bin Ataur Rahman Aditta, an English Studies BA student focused on literature, digital humanities, and cross-cultural research.',
  url: 'https://sites.google.com/view/sayeedbinataurrahmanaditta',
  keywords: [
    'English Studies',
    'Comparative Literature',
    'Digital Humanities',
    "Children's Literature",
    'Data Governance',
    'Cross-cultural Research',
  ],
  links: {
    github: 'https://sites.google.com/view/sayeedbinataurrahmanaditta',
    linkedin: 'https://www.linkedin.com/in/sayeed-bin-ataur-rahman-aditta/',
    email: 'mailto:sayeedaditta@gmail.com',
  },
  themeStorageKey: 'sayeed-aditta-theme',
} as const;

export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Publications' },
  { href: '/experience', label: 'Experience' },
  { href: '/skills', label: 'Skills' },
  { href: '/contact', label: 'Contact' },
] as const;
