import { formatYearsPlus } from '@/lib/tenure';

/**
 * `/research` content — the academic case. Derived strictly from
 * `Walid_Bin_Ataur_Rahman_Akash_research_profile.md` (all six sections
 * below map to research-profile §1, §2, §3, §6). Nothing here restates
 * `/work` content verbatim; `/work` covers the industry framing of the same
 * underlying experience.
 *
 * Two confirmed decisions this file encodes (overriding earlier, unshipped
 * proposals — see the plan §6c):
 * - Research interests: exactly three named areas (Hardware Security,
 *   AI/ML Accelerator Design, RISC-V Architecture and SoC Microarchitecture)
 *   — the §2.1/§2.2 category names verbatim, not a paraphrase.
 * - Research direction: exactly three of §6's five PhD-track candidates
 *   survive as the primary list; the other two move to `direction.additional`.
 */
export const researchContent = {
  /** §1 Research Statement, lightly restructured into three paragraphs for
   * the page. Tenure phrase uses the canonical `tenure.ts` source of truth
   * rather than the source profile's literal "3.5+ years" (see plan §9.1). */
  statement: {
    paragraphs: [
      'My work sits at the intersection of RISC-V microarchitecture, ASIC/FPGA implementation, and verification methodology — specifically on the question of how correctness and performance guarantees survive the transition from RTL intent to silicon (or to an FPGA emulation platform) once heterogeneous clock domains, third-party IP, and vendor toolchains enter the picture.',
      `Over ${formatYearsPlus()} of industrial DV practice on an RV64 scalar core with an RVV-1.0-compliant vector co-processor, and on multi-device FPGA prototyping and emulation of that SoC, I have repeatedly found that the hardest failures are not RTL logic bugs but interface- and integration-level failures: CDC metastability at aggressive clock ratios, address-map and aperture misconfiguration across partial crossbars, IP-version-dependent behavior, and timing-dependent faults that are invisible at simulation abstraction. My research interest is in making these classes of failure systematically detectable — through assertion-based and formal methods, coverage models that target integration state rather than block state, and emulation infrastructure that closes the loop between simulation waveforms and on-hardware capture.`,
      'Longer term, I intend to apply this integration-correctness perspective to domain-specific accelerators (ML/AI) and hardware security, where the same interface boundaries — memory hierarchy, NoC/interconnect, host-accelerator control planes — are simultaneously the performance bottleneck and the attack surface.',
    ],
  },

  /** The bridge argument — rendered via `<Callout kind="thesis">`, placed
   * second on the page. This is the fix for the source material's
   * structural weakness (§2.1 "Primary" holds the production-evidence
   * areas, §2.2 "Emerging/Aspirational" holds Hardware Security, yet §6
   * names hardware security as the actual PhD target). Confirmed wording. */
  bridge:
    'Integration boundaries — interconnect, memory hierarchy, host–accelerator control plane, clock-domain crossings — are simultaneously where functional correctness fails in practice and where the attack surface lives. I have production evidence of finding failures at exactly those boundaries. Security properties (non-interference, information flow, constant-time behavior) are the same class of property expressed over the same boundaries, and demand the same shift from block-state coverage to integration-state reasoning.',

  /** Exactly three named research interests, in this order (confirmed
   * decision). Each is problem-first prose grounded in the corresponding
   * §2.1/§2.2 bullets — no sub-claims beyond what those bullets state. */
  interests: [
    {
      title: 'Hardware Security',
      paragraphs: [
        "Hardware security properties — non-interference, information flow, constant-time execution — are typically verified as an afterthought layered onto RTL that was already closed for functional correctness. Coverage-driven verification is built to answer whether a design does what it's supposed to do, not whether an attacker can observe or influence state it shouldn't; that gap shows up concretely as detectability limits against RTL-level and side-channel hardware Trojans that coverage-driven flows are not built to catch.",
        'I want to attack this with the shift the bridge argument above names directly: formal methods for security-property verification — information-flow tracking and non-interference properties expressed at RTL — applied at the same integration boundaries (interconnect, memory hierarchy, host-accelerator control planes) where I already have production evidence of functional failures. That includes secure RISC-V microarchitecture specifically: PMP/enclave architectures and the speculation- and vector-related microarchitectural side channels a vector-capable core is exposed to. This is why the area belongs among the primary interests here despite sitting under "Emerging / Aspirational" in the underlying research profile — the bridge argument is the justification, not a relabeling of that section.',
      ],
    },
    {
      title: 'AI/ML Accelerator Design',
      paragraphs: [
        'Domain-specific ML accelerators are usually justified on performance grounds — systolic/dataflow array microarchitecture, on-chip memory hierarchy design, bandwidth-limited scheduling — while the verification burden of numerically approximate hardware (quantization- and sparsity-aware datapaths) and of the host-accelerator interface itself (AXI-attached, PCIe-attached) gets treated as secondary to the datapath. Current practice tends to close the datapath first and verify the interface and the approximation error after the fact.',
        "I'm interested in the open question of whether RVV-class vector and SIMD datapaths are a viable accelerator substrate for edge-class ML inference against fixed-function alternatives, and in treating host-accelerator interface correctness and quantization/sparsity verification as first-class problems rather than afterthoughts. My industrial traction here is direct: I verify a production RVV-1.0-compliant vector co-processor and its AXI-attached host interface today, including the coverage-driven and protocol verification work that a systolic or dataflow accelerator's host interface would need.",
      ],
    },
    {
      title: 'RISC-V Architecture and SoC Microarchitecture',
      paragraphs: [
        'Out-of-order execution for vector instruction streams — hazard resolution and register renaming under RVV-1.0 semantics — is a young design space next to scalar OoO, and the verification burden of custom instruction extensions (ISA-level coverage, reference-model co-simulation) scales with every extension a design adds, often faster than the design effort itself. Scalar/vector co-processor decoupling, issue-queue design, and memory-ordering behavior in that space are underexplored outside a small number of commercial cores.',
        'I want to work on this using open-source core ecosystems (CVA6-class cores) as research and prototyping vehicles rather than closed commercial IP. This is the area closest to what I already do: I designed and implemented out-of-order execution for vector instructions, addressing hazard detection and completion ordering under variable-length vector operations under RVV-1.0 semantics, on a production RV64 scalar core with an RVV-1.0-compliant vector co-processor — the credential the rest of this page builds on.',
      ],
    },
  ],

  /** §2.1 categories not promoted to the three interests above. Preserved
   * in full, not deleted — collapsed by default since they're supplementary
   * to the primary problem-first prose above. Bullet content is verbatim
   * from §2.1. */
  additionalAreas: [
    {
      title: 'ASIC Design and Implementation Methodology',
      items: [
        'RTL-to-signoff flow: synthesis, lint/CDC signoff, STA, false-path and multicycle-path constraint correctness',
        'Power, performance, and area trade-off exploration at the microarchitectural level',
        'Design-for-verification and design-for-debug as first-class RTL concerns',
        'Constraint correctness as a verification problem in its own right (constraints as unverified assertions about design intent)',
      ],
    },
    {
      title: 'FPGA Prototyping and Emulation',
      items: [
        'Large-SoC partitioning across multi-SLR / multi-device platforms (AMD Virtex UltraScale+ VU19P, VU47P+HBM, VU9P) and SLR-crossing timing closure',
        'Cloud-FPGA emulation infrastructure (AWS F2 class): shell/custom-logic interfacing, DDR and UART bring-up, AXI interconnect fabric construction',
        'CDC-safe bridging between widely separated clock domains (e.g. 250 MHz custom-logic domain ↔ ~15.6 MHz shell/DDR interface) using clock converters and register slices rather than opportunistic SmartConnect insertion',
        'Simulation-to-hardware correlation methodology: ILA/ChipScope capture reconciled against RTL waveforms to root-cause discrepancies (uninitialized BRAM, IP configuration drift, unmodeled clock uncertainty)',
        'Emulation as a research platform: throughput, observability, and reproducibility trade-offs versus software simulation',
      ],
    },
    {
      title: 'Functional Verification Methodology',
      items: [
        'UVM environment architecture, reusable verification component design, and testbench scalability across IP → subsystem → full-chip',
        'Assertion-based verification (SVA) and the practical boundary between simulation-time assertions and formal property verification',
        'Coverage-driven verification: coverage model construction, cross-coverage of integration state (address map × burst type × clock ratio × reset phase), and closure methodology',
        'Regression architecture, CI/CD-integrated verification, triage automation, and root-cause analysis workflow',
        'Protocol verification across AMBA (AXI4 / AXI4-Lite / APB), TileLink, PCIe, and custom interfaces; commercial VIP integration into bespoke environments',
      ],
    },
  ],

  /** §6 Research Direction and Goals. Three of the five original PhD-track
   * candidates survive as the primary list (confirmed decision); the other
   * two move to `additional`, not deleted. */
  direction: {
    intro: [
      'Near-term (industry-embedded): deepen work on emulation-platform correctness — treating the emulation infrastructure itself (interconnect, CDC bridging, address mapping, vendor IP configuration) as a verifiable artifact rather than plumbing, and formalizing the checks that currently rely on engineer experience.',
      'PhD-track (targeting Fall 2027 entry, US and EU programs): research at the intersection of hardware security and ML accelerator architecture, with a methodological anchor in formal verification.',
    ],
    candidates: [
      {
        title:
          'Formal information-flow verification for accelerator control and memory paths',
        description:
          "Applying information-flow tracking and non-interference verification to an accelerator's control and memory paths — the same integration boundaries this page's bridge argument identifies as both the site of functional failure and the attack surface.",
      },
      {
        title:
          'RTL-level hardware Trojan detection, and characterizing what coverage-driven verification structurally cannot catch',
        description:
          'Characterizing the detectability limits of coverage-driven verification against RTL-level hardware Trojans — where coverage models built to certify functional intent stop being able to certify the absence of unintended behavior.',
      },
      {
        title:
          'Secure RISC-V microarchitecture — vector-unit and speculation-related side channels',
        description:
          'Speculation- and vector-unit-related microarchitectural side channels in RISC-V cores, extending the secure-RISC-V thread named under Hardware Security above into a specific PhD-scale research direction.',
      },
    ],
    /** The two candidates not promoted above, per §6 — preserved, not
     * deleted. */
    additional: [
      {
        title: 'PQC accelerator design with verified constant-time behavior',
        description:
          'Post-quantum cryptography accelerator design with formally or empirically verified constant-time behavior.',
      },
      {
        title:
          'Security and reliability of ML accelerators under fault injection and side-channel observation',
        description:
          'Security and reliability of ML accelerators under fault injection and side-channel observation.',
      },
    ],
  },

  /** §6 closing paragraph, adapted to make explicit that this is
   * experience most incoming PhD students do not have. */
  whatIBring:
    'Production-scale RTL and UVM experience on a commercial RISC-V vector processor; multi-device FPGA prototyping and cloud-FPGA emulation capability for rapid hardware evaluation of research designs; commercial EDA toolchain fluency (Synopsys, Siemens, AMD); and a debug-first methodology built on signal-level reasoning, assertion-based analysis, and simulation-to-silicon correlation. This is production experience most incoming PhD students do not have — three years spent verifying and emulating a commercial SoC, not coursework or a single tapeout, is the asset an industry-embedded applicant brings to a research group, not a gap to explain away.',

  /** §3 Technical Foundation, transcribed verbatim as domain/detail pairs
   * for a real `<table>` (not tag badges — see plan §6c item 6). */
  technicalFoundation: [
    {
      domain: 'HDL / Verification Languages',
      detail: 'SystemVerilog, Verilog, UVM, SVA, cocotb',
    },
    {
      domain: 'Programming / Scripting',
      detail: 'Python, C/C++, Bash, Perl, Tcl',
    },
    {
      domain: 'Simulation / Synthesis',
      detail: 'Synopsys VCS, Siemens Questa, AMD Xilinx Vivado, Verilator',
    },
    {
      domain: 'Debug / Static Analysis',
      detail:
        'Synopsys Verdi, Synopsys SpyGlass (lint/CDC), GTKWave, ILA/ChipScope',
    },
    {
      domain: 'FPGA Devices',
      detail: 'AMD Virtex UltraScale+ VU19P, VU47P+HBM, VU9P',
    },
    {
      domain: 'Protocols / Interfaces',
      detail: 'AXI4, AXI4-Lite, APB, TileLink, PCIe, UART, SPI, I²C, JTAG',
    },
    {
      domain: 'Verification IP',
      detail:
        'Synopsys VC AXI VIP, Core Consultant VIP integration into custom environments',
    },
    {
      domain: 'Infrastructure',
      detail:
        'Git, CI-integrated regression flows, cloud-FPGA (AWS F2) deployment',
    },
  ],
} as const;
