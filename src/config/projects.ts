/**
 * `/work/[slug]` project detail records, derived from
 * `Walid_Bin_Ataur_Rahman_Akash_profile.md` §Significant Project Experience.
 * Each project renders as a flat "Key Responsibilities" list — bullets are
 * quoted verbatim from the source profile's "Key Responsibilities" list for
 * that project, not paraphrased. Client is anonymized per the source
 * document: "California-based fabless semiconductor company" — never more
 * specific.
 */

export type ProjectDetail = {
  slug: string;
  title: string;
  client: string;
  summary: string;
  responsibilities: string[];
};

const client = 'California-based fabless semiconductor company';

export const projectsContent: ProjectDetail[] = [
  {
    slug: 'riscv-vector-processor',
    title: 'RISC-V Vector Processor for Edge Computing',
    client,
    summary:
      'RV64 scalar processor with a fully RVV-1.0-compliant vector co-processor, including custom instruction extensions.',
    responsibilities: [
      'Designed and implemented out-of-order execution for vector instructions.',
      "Integrated Synopsys Core-consultant Verification IPs in client's custom verification environment.",
      'Applied assertions for simulation-time condition checking.',
      'Developed coverage-driven verification (CDV) plans and tracked metrics.',
      'Protocol verification (AXI/AHB/APB/TileLink/custom interfaces)',
      'Regression management and automation',
      'RTL bug root-cause analysis',
      'CI-integrated verification workflows',
      'Verification of IPs or subsystems in SoC environments',
      'Development and maintenance of UVM testbenches',
      'Creation of reusable verification components',
      'Debugging corner cases, protocol violations, and reset/clocking issues',
      'Coverage analysis and closure support',
      'Collaboration in full chip or block-level verification flows',
      'Integrated verification environments with CI/CD frameworks.',
      'Coordinated multi-team RTL releases.',
    ],
  },
  {
    slug: 'fpga-prototyping-riscv-soc',
    title: 'FPGA Prototyping & Emulation of a RISC-V SoC',
    client,
    summary:
      'FPGA prototyping and cloud-FPGA emulation of a RISC-V SoC across AMD Virtex UltraScale+ VU19P, VU47P+HBM, and VU9P platforms, extended to an AWS F2-class cloud-FPGA deployment with custom RISC-V tile, DDR, UART, and AXI interconnect logic.',
    responsibilities: [
      'Verify RTL functionality pre-synthesis via simulation',
      'Validate post-synthesis/post-implementation netlists (gate-level sim, timing-annotated sims) match RTL behavior',
      'Bit-file-level sanity checks post-bitstream generation',
      'Clock domain crossing (CDC) verification — especially critical since FPGA designs often integrate multiple clock domains from IP (MMCM/PLL outputs, external refclks)',
      'Timing closure validation — STA review, false path/multicycle path constraint verification',
      'Resource utilization sanity (LUT/FF/BRAM/DSP budget vs. target device)',
      'Verify vendor IP integration (Xilinx/AMD IP cores, memory controllers, transceivers) against datasheets, not just RTL intent',
      'Post-bitstream, on-hardware debug using ILA/ChipScope, logic analyzers',
      'Correlate simulation waveforms against hardware capture to root-cause discrepancies (common source: uninitialized BRAM, IP config mismatches, clock uncertainty not modeled in sim)',
      'Debug timing-related failures that only manifest at speed (not visible at simulation-clock abstraction)',
    ],
  },
];
