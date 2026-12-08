/**
 * `/contact` split fit statement — DV roles vs. research collaboration/PhD
 * supervision inquiries. Industry fit is consolidated from the old
 * `portfolioContent.contact.availability`; research fit is derived from the
 * research profile's own framing (§1's research statement, §6's PhD-track
 * timeline and target areas). `directContact` is the only field of the old
 * `portfolioContent.person` still read anywhere — `src/config/portfolio.ts`
 * has been removed now that nothing else references it.
 */
export const contactContent = {
  intro:
    'One inbox, two audiences: design verification opportunities, and research or PhD-supervision inquiries.',
  directContact: {
    email: 'walid.bin.ataur@gmail.com',
    phone: '+8801912910279',
    linkedin: 'https://www.linkedin.com/in/walid-bin-ataur-rahman-akash',
    github: 'https://github.com/WalidAkash',
    location: 'Dhaka, Bangladesh',
  },
  industryFit: {
    title: 'Design & Verification roles',
    description:
      'Best suited for ASIC/FPGA Design & Verification opportunities centered on processor, IP, and SoC design verification.',
    items: [
      'ASIC/FPGA Design & Verification roles — processor, IP and SoC design & verification.',
      'UVM environment development, coverage-driven verification, and regression or debug ownership.',
      'Open to outreach from engineering managers and recruiters.',
    ],
  },
  researchFit: {
    title: 'Research collaboration & PhD supervision',
    description:
      'Targeting a PhD (Fall 2027 entry, US and EU programs) at the intersection of hardware security and ML accelerator architecture, with a methodological anchor in formal verification.',
    items: [
      'Research collaboration on integration-level verification — CDC, address-mapping, and interface correctness — across RISC-V/SoC and FPGA-emulation platforms.',
      'PhD supervision inquiries for Fall 2027 entry (US and EU programs), in hardware security and ML accelerator architecture.',
      'Open to conversations with faculty and research groups working on RISC-V microarchitecture, hardware security, or verification methodology.',
    ],
  },
} as const;
