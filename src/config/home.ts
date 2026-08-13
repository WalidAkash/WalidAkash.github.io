import { siteConfig } from '@/config/site';
import { formatYearsPlus } from '@/lib/tenure';

/**
 * Home is identity + fork only (Phase 3 IA). No about/skills/projects/
 * experience/contact sections here anymore — each now lives on exactly one
 * destination page (`/work`, `/research`, `/cv`, `/contact`).
 */
export const homeContent = {
  identity: {
    fullName: siteConfig.person.fullName,
    shortName: siteConfig.person.shortName,
    roleLine:
      'Design & Verification Engineer · RISC-V vector microarchitecture · UVM Verification · FPGA Emulation & Prototyping · Researcher',
    // Profile summary paragraph, quoted verbatim from
    // Walid_Bin_Ataur_Rahman_Akash_profile.md §Summary (first paragraph),
    // with the tenure figure interpolated via formatYearsPlus() rather than
    // hardcoded, so it never goes stale.
    credential: `A Design & Verification Engineer with over ${formatYearsPlus()} of industry experience in RTL Design & functional verification of SoCs and IPs. Strong background in RTL Design, SystemVerilog, UVM, SVA, coverage-driven verification methodologies, FPGA prototyping and emulation. Experienced in building reusable verification environments, developing test plans, writing constrained-random and directed tests, creating assertions, and performing debug at RTL and waveform level.`,
    // Restored to the hero per explicit request (previously dropped in the
    // Phase 3 identity+fork rewrite). Actual file is 1086x1448px.
    image: {
      src: '/walid_akash_profile_photo.png',
      alt: 'Walid Bin Ataur Rahman Akash',
    },
  },
  fork: {
    industry: {
      label: 'Design & Verification Work',
      href: '/work',
      description:
        'UVM verification environments, RISC-V processor and SoC development project experience, and FPGA prototyping and emulation work for ASIC/FPGA design teams.',
    },
    research: {
      label: 'Research',
      href: '/research',
      description:
        'Research interests in RISC-V microarchitecture, hardware security, and integration-level verification methodology, grounded in production DV experience.',
    },
  },
} as const;
