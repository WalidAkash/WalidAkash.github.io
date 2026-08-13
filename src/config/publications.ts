/**
 * `/publications` content. Real citation data for the one published paper,
 * supplied by Walid directly (IEEE Xplore record):
 *
 *   Rifa Tasnim Rupoma, Walid Bin Ataur Rahman Akash, Md. Golam Mostafa,
 *   "Improved Channel Model of UAV to UAV Millimeter Wave Link Under
 *   Hovering Fluctuations and Doppler Effect," 2023 International
 *   Conference on Device Intelligence, Computing and Communication
 *   Technologies (DICCT), Dehradun, India, 17–18 March 2023. IEEE.
 *   DOI: 10.1109/DICCT56244.2023.10110142
 *
 * This is a conference paper, not a journal article, so it has no
 * volume/issue/page numbers — those fields are intentionally absent from
 * `citationFields` and `bibtex` rather than rendered empty. A public PDF
 * distinct from the DOI landing page, and a one-line note on Walid's
 * specific contribution, were not supplied and are not fabricated here.
 */

export type CitationField = {
  key: string;
  label: string;
  value: string;
};

export const publicationTitle =
  'Improved Channel Model of UAV to UAV Millimeter Wave Link Under Hovering Fluctuations and Doppler Effect';

export const publicationAuthors = [
  'Rifa Tasnim Rupoma',
  'Walid Bin Ataur Rahman Akash',
  'Md. Golam Mostafa',
];

export const publicationVenue =
  '2023 International Conference on Device Intelligence, Computing and Communication Technologies (DICCT), Dehradun, India — IEEE, 17–18 March 2023';

export const publicationYear = 2023;

export const publicationDoi = '10.1109/DICCT56244.2023.10110142';

export const publicationDoiUrl = `https://doi.org/${publicationDoi}`;

/** Only fields that apply to a conference paper and are actually known.
 * Volume/issue/pages don't exist for this publication type and are simply
 * not included here — no empty rows, no placeholders. */
export const citationFields: CitationField[] = [
  {
    key: 'authors',
    label: 'Authors',
    value: publicationAuthors.join(', '),
  },
  {
    key: 'venue',
    label: 'Venue',
    value: publicationVenue,
  },
  {
    key: 'year',
    label: 'Year',
    value: String(publicationYear),
  },
  {
    key: 'doi',
    label: 'DOI',
    value: publicationDoi,
  },
];

/** Real, complete BibTeX entry for what's known. `@inproceedings` is the
 * correct entry type for a conference paper — `volume`/`number`/`pages`
 * are omitted entirely since conference proceedings don't carry them. */
export const bibtex = `@inproceedings{rupoma2023uavmmwave,
  title     = {Improved Channel Model of UAV to UAV Millimeter Wave Link Under Hovering Fluctuations and Doppler Effect},
  author    = {Rifa Tasnim Rupoma and Walid Bin Ataur Rahman Akash and Md. Golam Mostafa},
  booktitle = {2023 International Conference on Device Intelligence, Computing and Communication Technologies (DICCT)},
  year      = {2023},
  month     = mar,
  publisher = {IEEE},
  doi       = {10.1109/DICCT56244.2023.10110142},
}`;

/** One-sentence relevance bridge connecting the academic publication to the
 * DV coverage-analysis work described on `/work` and `/research`. Confirmed
 * wording. */
export const relevanceBridge =
  'Stochastic channel modeling under platform instability shares its shape with statistical reasoning about rare-event behavior, which is the same problem as coverage-hole analysis.';

/** Paraphrased abstract summary, supplied directly by Walid — not a
 * verbatim reproduction of the paper's formal abstract. */
export const publicationSummary =
  'The paper improves an existing channel model for UAV-based millimeter wave (mmWave) communications, focusing on a direct UAV-to-UAV link where both source and destination are moving, and accounts for the Doppler effect. It evaluates system reliability using outage probability for SINR and SNR regimes, finding that Doppler-induced interference significantly affects network performance, with the SINR regime matching Monte Carlo simulation results more closely than the SNR regime.';

export type AcademicIdentityField = {
  key: 'orcid' | 'googleScholar' | 'dblp' | 'semanticScholar';
  label: string;
  hrefFor: (id: string) => string;
};

/** Renders `siteConfig.academicIds` — one row per ID that's actually
 * present. None are populated yet, so the whole "Academic identity"
 * section is currently omitted on the page rather than shown empty; see
 * `/publications`'s `hasAcademicIdentity` check. */
export const academicIdentityFields: AcademicIdentityField[] = [
  {
    key: 'orcid',
    label: 'ORCID iD',
    hrefFor: (id) => `https://orcid.org/${id}`,
  },
  {
    key: 'googleScholar',
    label: 'Google Scholar profile',
    hrefFor: (id) => id,
  },
  {
    key: 'dblp',
    label: 'DBLP',
    hrefFor: (id) => id,
  },
  {
    key: 'semanticScholar',
    label: 'Semantic Scholar',
    hrefFor: (id) => id,
  },
];
