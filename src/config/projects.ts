/**
 * Project records for the `/work` cards and `/work/[slug]` pages, in the same
 * order as the industry résumé (`Walid_Bin_Ataur_Rahman_Akash_profile.md`
 * §Significant Project Experience). Titles and responsibilities are verbatim
 * from it — do not paraphrase or add to them. `client` is set only where the
 * source names one, and stays anonymized.
 */

export type ProjectDetail = {
  slug: string;
  title: string;
  client?: string;
  summary: string;
  responsibilities: string[];
};

const client = 'California-based fabless semiconductor company';

export const projectsContent: ProjectDetail[] = [
  {
    slug: 'riscv-vector-processor',
    title: 'Design and Verification of a RISC-V Vector SoC Subsystem',
    client,
    summary:
      'RTL design and verification work on the vector core of a RISC-V SoC. It covers out-of-order execution logic and a custom floating-point instruction controller for vector multiplier operations, plus the UVM and SoC-level testbenches that verify them.',
    responsibilities: [
      'Designed and implemented out-of-order execution logic for vector instructions in the SoC’s vector core.',
      'Developed and owned custom floating point instruction controller block for vector multiplier operations.',
      'Developed and maintained UVM and linear SoC top level testbenches and reusable verification components for the client’s custom verification IP and SoC subsystem-level verification.',
      'Coordinated with the Client’s firmware team for test case scenario generation.',
      'Coordinated multi-team RTL releases.',
    ],
  },
  {
    slug: 'axi4-memory-subsystem-verification',
    title: 'AXI4-Based Memory Subsystem Verification with Full AXI4 Compliance',
    summary:
      'Functional verification of an AXI4 memory subsystem for full AXI4 compliance, including bursts and outstanding and out-of-order transactions. The work ran from a spec-derived coverage plan through RTL debug to full functional and code coverage closure, with regressions automated in CI/CD.',
    responsibilities: [
      'Built coverage-driven verification plan from the AXI4 spec (bursts, outstanding and out-of-order transactions) and closed full functional and code coverage.',
      'Root-caused corner cases, AXI4 protocol violations and reset/clocking issues through RTL and waveform debug in Verdi, and drove the RTL fixes with designers.',
      'Owned regressions and integrated the verification environment into the CI/CD pipeline, automating builds, regression runs, triage and coverage merging.',
    ],
  },
  {
    slug: 'pcie-gen4-vip-integration',
    title:
      'Synopsys coreConsultant IP and PCIe Gen4 VIP Integration for the PCIe Subsystem',
    summary:
      'Integration of Synopsys IP configured in coreConsultant and the Synopsys PCIe Gen4 VIP into the client’s PCIe subsystem UVM testbench. The goal was to bring up Gen4 link training and verify configuration and memory read/write TLPs from the SoC cores.',
    responsibilities: [
      'Configured Synopsys IP in coreConsultant (parameters, configuration checks, RTL and simulation file generation) and integrated it into the client’s subsystem UVM testbench.',
      'Integrated Synopsys PCIe Gen4 VIP as the link partner to the PCIe subsystem that sits on top of the SoC cores, enabling its built-in protocol checks and coverage.',
      'Reached closure by bringing up link training at Gen4, running configuration and memory read/write TLPs from the SoC cores, and debugging VIP-flagged errors.',
    ],
  },
  {
    slug: 'axi4-verification-ip',
    title: 'Development of a Client’s Custom AXI4 Verification IP',
    summary:
      'A reusable UVM AXI4 verification IP built to the client’s specification. It provides active and passive master and slave agents, a sequence library, SVA protocol checkers and functional coverage, and is used across subsystem testbenches.',
    responsibilities: [
      'Developed a reusable UVM AXI4 VIP to the client’s spec: active/passive master and slave agents, sequence library, monitor, SVA protocol checkers and functional coverage.',
      'Deployed the VIP across subsystem testbenches, including the AXI4 memory subsystem’s later TB releases.',
    ],
  },
  {
    slug: 'fpga-prototyping-riscv-soc',
    title: 'FPGA Prototyping and Emulation of a RISC-V SoC Core',
    client,
    summary:
      'FPGA prototyping and emulation of a RISC-V SoC core on the HTG-950 board and AWS F1 and F2 instances. The work covered the FPGA verification flow, timing and CDC closure, DDR clocking and boot, Linux bring-up, and JTAG and UART support.',
    responsibilities: [
      'Prototyped the SoC core on the HTG-950 board and on AWS F1 and F2 instances.',
      'Verified the SoC through the FPGA flow: RTL simulation, gate-level and timing-annotated netlist simulation against RTL, FPGA placement, routing and post-bitstream sanity checks.',
      'Closed timing via STA review and false-path/multicycle constraint checks and verified CDC across MMCM and external clocks, staying within the LUT/FF/BRAM/DSP budget.',
      'Generated DDR clock for HTG-950 by programming the board’s Si5341 chip.',
      'Completed DDR boot for the SoC core and Linux bring-up on the HTG-950 board.',
      'Debugged FPGA bitstreams using ILA in Vivado Hardware manager.',
      'Added JTAG and UART support in the FPGA Subsystem.',
    ],
  },
];
