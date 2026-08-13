import { formatPeriod, formatTenure } from '@/lib/tenure';

/**
 * `/work` content — positioning line, DSi experience, project index, and the
 * skill map. Derived from `Walid_Bin_Ataur_Rahman_Akash_profile.md`
 * ("Professional Experience", "Significant Project Experience", "Technical
 * Skills") and cross-referenced against the research profile's project
 * summaries (§4.1-4.3) for the project-card one-liners. Full project detail
 * (scope/architecture/problems/methodology) lives in `src/config/projects.ts`,
 * not here — this file only holds the index-level summary for each card.
 */
export const workContent = {
  // Verbatim from `Walid_Bin_Ataur_Rahman_Akash_profile.md` §Summary
  // (second paragraph).
  positioning:
    'Hands-on expertise in SoC design, verifying protocols and interfaces, analyzing failures, closing functional and code coverage, and ensuring design quality through regression planning and root-cause analysis. Comfortable working across the full Design & verification lifecycle, from spec review design and verification planning to testbench development, simulation debug, and signoff support. Strong collaboration with backend teams to improve design optimization and verification efficiency and product reliability.',

  experience: {
    company: 'Dynamic Solution Innovators Ltd.',
    companyShort: 'DSi',
    role: 'Design & Verification Engineer',
    period: formatPeriod(),
    tenure: formatTenure(),
    highlights: [
      'Manages regression automation and CI-integrated verification workflows, coordinating multi-team RTL releases across RISC-V processor and SoC verification efforts.',
      "Develops and maintains UVM testbenches and reusable verification components, verifying AXI, AHB, APB, TileLink, and custom interfaces, and integrating commercial verification IP into the client's environment.",
      'Debugs RTL bugs, protocol violations, and reset and clocking issues down to root cause, applying SVA for simulation-time checks and closing out functional and code coverage against tracked metrics.',
      'Extends verification onto FPGA hardware — validating post-synthesis and post-implementation netlists against RTL behavior, checking clock-domain crossings, and correlating simulation waveforms against on-hardware ILA capture to root-cause failures that only appear at speed.',
    ],
  },

  caseStudiesIntro:
    'Debug narratives for specific verification failures, each in five parts — symptom, first hypothesis and why it was wrong, evidence, root cause, and the fix with its regression guard — with client identity, architecture, and exact metrics stripped throughout.',

  projects: [
    {
      slug: 'riscv-vector-processor',
      title: 'RISC-V Vector Processor for Edge Computing',
      summary:
        'RV64 scalar processor with a fully RVV-1.0-compliant vector co-processor, including custom instruction extensions.',
    },
    {
      slug: 'fpga-prototyping-riscv-soc',
      title: 'FPGA Prototyping & Emulation of a RISC-V SoC',
      summary:
        'FPGA prototyping and cloud-FPGA emulation of a RISC-V SoC across AMD Virtex UltraScale+ VU19P, VU47P+HBM, and VU9P platforms, extended to an AWS F2-class cloud-FPGA deployment with custom RISC-V tile, DDR, UART, and AXI interconnect logic.',
    },
  ],

  // Verbatim from `Walid_Bin_Ataur_Rahman_Akash_profile.md` §Technical
  // Skills, no items added or cut, no tiering. "Mentor's Questa" corrected
  // to "Siemens Questa" per the plan's confirmed vendor-name fix (§9 item 5).
  skillGroups: [
    {
      title: 'Core Competencies',
      items: [
        'SoC Design & Verification',
        'RISC-V Architecture',
        'Universal Verification Methodology (UVM)',
        'Functional and code coverage closure',
        'Assertion-based verification',
        'RTL debug and waveform analysis',
        'Regression triage and bug tracking',
        'Verification planning and testbench architecture',
        'FPGA Prototyping',
        'FPGA Emulation',
      ],
    },
    {
      title: 'Programming Languages & Scripting',
      items: [
        'SystemVerilog/Verilog',
        'Python',
        'C/C++',
        'Cocotb',
        'Bash/Perl',
      ],
    },
    {
      title: 'Tools & Platforms',
      items: [
        'Synopsys VCS',
        'Siemens Questa',
        'AMD Xilinx Vivado',
        'Verilator',
        'Synopsys Verdi',
        'Synopsys Spyglass',
        'GTKWave',
        'Git',
        'JTAG',
      ],
    },
    {
      title: 'FPGA Devices',
      items: [
        'AMD Virtex™ UltraScale+™ VU19P',
        'AMD Virtex™ UltraScale+™ VU47P+HBM',
        'AMD Virtex™ UltraScale+™ VU9P',
      ],
    },
    {
      title: 'Protocols',
      items: ['PCIe', 'UART/SPI/I2C', 'AMBA Protocols (AXI4/AXI4-Lite/APB)'],
    },
  ],
} as const;
