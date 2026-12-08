const defaultSiteUrl = 'https://walid-akash.vercel.app';

export const siteConfig = {
  name: 'Walid Bin Ataur Rahman Akash',
  author: 'Walid Bin Ataur Rahman Akash',
  description:
    'Personal portfolio for Walid Bin Ataur Rahman Akash, a Design & Verification Engineer focused on ASIC, FPGA, SystemVerilog, UVM, and coverage-driven verification.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? defaultSiteUrl,
  keywords: [
    'Design & Verification Engineer',
    'ASIC verification',
    'FPGA verification',
    'SystemVerilog',
    'UVM',
    'RTL',
    'Semiconductor',
  ],
  links: {
    github: 'https://github.com/WalidAkash',
    linkedin: 'https://www.linkedin.com/in/walid-bin-ataur-rahman-akash',
    email: 'mailto:walid.bin.ataur@gmail.com',
  },
  themeStorageKey: 'walid-akash-theme',
  person: {
    fullName: 'Walid Bin Ataur Rahman Akash',
    shortName: 'Walid Akash',
    familyName: 'Akash',
    givenName: 'Walid',
  } as const,
  // TODO(walid): TODO-05/06 — populate once available. Leave fields
  // undefined/omitted until then; buildPersonSchema() only emits a sameAs
  // entry for an ID that is actually present, never an empty string.
  academicIds: {
    orcid: undefined,
    googleScholar: undefined,
    dblp: undefined,
    semanticScholar: undefined,
  } as {
    orcid?: string;
    googleScholar?: string;
    dblp?: string;
    semanticScholar?: string;
  },
} as const;

export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/research', label: 'Research' },
  { href: '/publications', label: 'Publications' },
  { href: '/writing', label: 'Writing' },
  { href: '/cv', label: 'CV' },
  { href: '/contact', label: 'Contact' },
] as const;
