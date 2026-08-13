import { withBasePath } from '@/lib/utils';

/**
 * `/cv` content. Two documents, unambiguously labelled — an admissions
 * reader must never be asked to download something called "resume".
 */
export const cvContent = {
  resume: {
    label: 'Résumé',
    description:
      'Two pages, industry-facing — for design verification and hardware engineering roles.',
    href: withBasePath('/Walid_Bin_Ataur_Rahman_Akash_Resume.pdf'),
    fileLabel: 'Walid_Bin_Ataur_Rahman_Akash_Resume.pdf',
  },
  academicCv: {
    label: 'Academic CV',
    description:
      'Education, publications, technical reports, and research direction — for research and admissions readers.',
    href: withBasePath('/Walid_Bin_Ataur_Rahman_Akash_Academic_CV.pdf'),
    fileLabel: 'Walid_Bin_Ataur_Rahman_Akash_Academic_CV.pdf',
  },
} as const;
