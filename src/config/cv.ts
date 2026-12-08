import { withBasePath } from '@/lib/utils';

/**
 * `/cv` content. Two documents, unambiguously labelled — an admissions
 * reader must never be asked to download something called "resume".
 */
export const cvContent = {
  resume: {
    label: 'Résumé',
    action: 'Download résumé',
    href: withBasePath('/Walid_Bin_Ataur_Rahman_Akash_Resume.pdf'),
    fileLabel: 'Walid_Bin_Ataur_Rahman_Akash_Resume.pdf',
  },
  academicCv: {
    label: 'Academic CV',
    action: 'Download academic CV',
    href: withBasePath('/Walid_Bin_Ataur_Rahman_Akash_Academic_CV.pdf'),
    fileLabel: 'Walid_Bin_Ataur_Rahman_Akash_Academic_CV.pdf',
  },
} as const;
