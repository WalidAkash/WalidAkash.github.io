import { formatPeriod, formatTenure } from '@/lib/tenure';

/**
 * `/work` content — positioning line, DSi experience, and the skill map.
 * Derived from `Walid_Bin_Ataur_Rahman_Akash_profile.md`. The project cards
 * read from `src/config/projects.ts`, so there is no second list here.
 */
export const workContent = {
  // Kept from the earlier résumé profile at the owner's request.
  positioning:
    'Hands-on expertise in SoC design, verifying protocols and interfaces, analyzing failures, closing functional and code coverage, and ensuring design quality through regression planning and root-cause analysis. Comfortable working across the full Design & verification lifecycle, from spec review design and verification planning to testbench development, simulation debug, and signoff support. Strong collaboration with backend teams to improve design optimization and verification efficiency and product reliability.',

  experience: {
    company: 'Dynamic Solution Innovators Ltd.',
    companyShort: 'DSi',
    role: 'Design & Verification Engineer',
    period: formatPeriod(),
    tenure: formatTenure(),
    // One sentence per project, in the same order as `projects.ts`.
    highlights: [
      'Designed out-of-order execution logic and a custom floating-point instruction controller for the vector core of a RISC-V SoC, and built its UVM and SoC-level testbenches.',
      'Verified an AXI4 memory subsystem for full AXI4 compliance, closing functional and code coverage and automating its regressions in CI/CD.',
      'Integrated Synopsys coreConsultant IP and the PCIe Gen4 VIP into a PCIe subsystem testbench and brought up Gen4 link training and TLP traffic.',
      'Developed a reusable UVM AXI4 verification IP with master and slave agents, SVA protocol checkers and functional coverage, deployed across subsystem testbenches.',
      'Prototyped a RISC-V SoC core on the HTG-950 board and AWS F1/F2, closing timing and CDC and completing DDR boot and Linux bring-up.',
    ],
  },

  caseStudiesIntro:
    'Debug narratives for specific verification failures, each in five parts — symptom, first hypothesis and why it was wrong, evidence, root cause, and the fix with its regression guard — with client identity, architecture, and exact metrics stripped throughout.',

  // Verbatim from the industry résumé's "Technical Skills" section.
  skillGroups: [
    {
      title: 'Core Competencies',
      items: [
        'SoC Design & Verification',
        'RISC-V Architecture',
        'UVM',
        'Functional & Code Coverage Closure',
        'FPGA Prototyping and Emulation',
      ],
    },
    {
      title: 'Programming Languages & Scripting',
      items: [
        'SystemVerilog/Verilog',
        'Python',
        'C/C++',
        'cocotb',
        'Bash/Perl',
      ],
    },
    {
      title: 'Design, Simulation & Debug Tools',
      items: [
        'Synopsys VCS',
        'Mentor Questa',
        'Cadence Xcelium',
        'Xilinx Vivado',
        'Verilator',
        'Synopsys Verdi',
        'Synopsys SpyGlass',
        'GTKWave',
      ],
    },
    {
      title: 'FPGA Devices and Boards',
      items: ['HTG-950', 'AMD Virtex UltraScale+ VU19P', 'VU47P+HBM', 'VU9P'],
    },
    {
      title: 'Protocols & Version Control',
      items: [
        'PCIe',
        'UART/SPI/I2C',
        'AMBA Protocols (AXI/APB)',
        'JTAG',
        'Git',
      ],
    },
  ],
} as const;
