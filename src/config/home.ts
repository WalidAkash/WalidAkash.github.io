import { siteConfig } from '@/config/site';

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
    // "Experience Summary" from the industry résumé, verbatim. The years
    // figure is part of that text, so update it by hand with the résumé.
    credential:
      'Design and Verification Engineer with 3.5+ years of experience in RTL design and functional verification of SoCs and IPs. Develops Vector instruction logic for the RISC-V SoC Vector core. Builds UVM testbenches and reusable verification IP in SystemVerilog, writes SVA checkers, and drives full functional and code coverage closure, most recently on an AXI4 memory subsystem and a PCIe Gen4 subsystem using Synopsys VIP. Also brings hands-on FPGA prototyping experience, from timing and CDC closure to DDR boot and Linux bring-up of a RISC-V SoC. Works closely with design and physical design teams from spec review through signoff.',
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
