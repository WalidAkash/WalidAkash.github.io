# Research Profile — Walid Bin Ataur Rahman Akash

**Design & Verification Engineer, Dynamic Solution Innovators Ltd. (DSi)**
Dhaka, Bangladesh · [walidakash070@gmail.com](mailto:walidakash070@gmail.com)
[LinkedIn](http://www.linkedin.com/in/walid-bin-ataur-rahman-akash) · [GitHub](https://github.com/WalidAkash) · [Portfolio](https://walid-akash.vercel.app/)

B.Sc. in Electrical, Electronic and Communication Engineering — Military Institute of Science and Technology (MIST), 2019–2023

---

## 1. Research Statement

My work sits at the intersection of **RISC-V microarchitecture, ASIC/FPGA implementation, and verification methodology** — specifically on the question of how correctness and performance guarantees survive the transition from RTL intent to silicon (or to an FPGA emulation platform) once heterogeneous clock domains, third-party IP, and vendor toolchains enter the picture.

Over 3.5+ years of industrial DV practice on an RV64 scalar core with an RVV-1.0-compliant vector co-processor, and on multi-device FPGA prototyping/emulation of that SoC, I have repeatedly found that the hardest failures are not RTL logic bugs but **interface- and integration-level failures**: CDC metastability at aggressive clock ratios, address-map and aperture misconfiguration across partial crossbars, IP-version-dependent behavior, and timing-dependent faults that are invisible at simulation abstraction. My research interest is in making these classes of failure *systematically* detectable — through assertion-based and formal methods, coverage models that target integration state rather than block state, and emulation infrastructure that closes the loop between simulation waveforms and on-hardware capture.

Longer term, I intend to apply this integration-correctness perspective to **domain-specific accelerators (ML/AI) and hardware security**, where the same interface boundaries — memory hierarchy, NoC/interconnect, host-accelerator control planes — are simultaneously the performance bottleneck and the attack surface.

---

## 2. Research Interests

### 2.1 Primary

**RISC-V Architecture and SoC Microarchitecture**
- Out-of-order execution for vector instruction streams; hazard resolution and register renaming under RVV-1.0 semantics
- Custom instruction extension design and its verification burden (ISA-level coverage, reference-model co-simulation)
- Scalar/vector co-processor decoupling, issue-queue design, and memory-ordering behavior
- Open-source core ecosystems (CVA6-class cores) as research and prototyping vehicles

**AI / ML Accelerator Design**
- Vector and SIMD datapaths as a substrate for edge-class ML inference; RVV as an accelerator ISA versus fixed-function alternatives
- Systolic/dataflow array microarchitecture, on-chip memory hierarchy design, and bandwidth-limited scheduling
- Host–accelerator interface design (AXI-attached, PCIe-attached) and its correctness/performance trade-offs
- Quantization- and sparsity-aware datapath design and the verification of numerically approximate hardware

**ASIC Design and Implementation Methodology**
- RTL-to-signoff flow: synthesis, lint/CDC signoff, STA, false-path and multicycle-path constraint correctness
- Power, performance, and area trade-off exploration at the microarchitectural level
- Design-for-verification and design-for-debug as first-class RTL concerns
- Constraint correctness as a verification problem in its own right (constraints as unverified assertions about design intent)

**FPGA Prototyping and Emulation**
- Large-SoC partitioning across multi-SLR / multi-device platforms (AMD Virtex UltraScale+ VU19P, VU47P+HBM, VU9P) and SLR-crossing timing closure
- Cloud-FPGA emulation infrastructure (AWS F2 class): shell/custom-logic interfacing, DDR and UART bring-up, AXI interconnect fabric construction
- CDC-safe bridging between widely separated clock domains (e.g. 250 MHz custom-logic domain ↔ ~15.6 MHz shell/DDR interface) using clock converters and register slices rather than opportunistic SmartConnect insertion
- Simulation-to-hardware correlation methodology: ILA/ChipScope capture reconciled against RTL waveforms to root-cause discrepancies (uninitialized BRAM, IP configuration drift, unmodeled clock uncertainty)
- Emulation as a research platform: throughput, observability, and reproducibility trade-offs versus software simulation

**Functional Verification Methodology**
- UVM environment architecture, reusable verification component design, and testbench scalability across IP → subsystem → full-chip
- Assertion-based verification (SVA) and the practical boundary between simulation-time assertions and formal property verification
- Coverage-driven verification: coverage model construction, cross-coverage of integration state (address map × burst type × clock ratio × reset phase), and closure methodology
- Regression architecture, CI/CD-integrated verification, triage automation, and root-cause analysis workflow
- Protocol verification across AMBA (AXI4 / AXI4-Lite / APB), TileLink, PCIe, and custom interfaces; commercial VIP integration into bespoke environments

### 2.2 Emerging / Aspirational

**Hardware Security**
- Formal methods for security property verification (information-flow tracking, non-interference properties at RTL)
- Hardware Trojan detection: RTL-level and side-channel-based, and the detectability limits of coverage-driven flows
- Secure RISC-V: PMP/enclave architectures, speculation- and vector-related microarchitectural side channels
- Post-quantum cryptography accelerator design and constant-time hardware implementation
- Security of ML accelerators: model extraction via side channels, integrity of on-chip weight storage, fault-injection resilience

**Verification of Emerging Architectures**
- Verification cost scaling for domain-specific accelerators, where the reference model itself is approximate or data-dependent
- Applying formal and semi-formal techniques where constrained-random coverage closure is intractable

---

## 3. Technical Foundation

| Domain | Detail |
|---|---|
| **HDL / Verification Languages** | SystemVerilog, Verilog, UVM, SVA, cocotb |
| **Programming / Scripting** | Python, C/C++, Bash, Perl, Tcl |
| **Simulation / Synthesis** | Synopsys VCS, Siemens Questa, AMD Xilinx Vivado, Verilator |
| **Debug / Static Analysis** | Synopsys Verdi, Synopsys SpyGlass (lint/CDC), GTKWave, ILA/ChipScope |
| **FPGA Devices** | AMD Virtex UltraScale+ VU19P, VU47P+HBM, VU9P |
| **Protocols / Interfaces** | AXI4, AXI4-Lite, APB, TileLink, PCIe, UART, SPI, I²C, JTAG |
| **Verification IP** | Synopsys VC AXI VIP, Core Consultant VIP integration into custom environments |
| **Infrastructure** | Git, CI-integrated regression flows, cloud-FPGA (AWS F2) deployment |

---

## 4. Research-Relevant Project Experience

### 4.1 RISC-V Vector Processor for Edge Computing
*Client: California-based fabless semiconductor company · DSi, 2023–present*

RV64 scalar processor with a fully RVV-1.0-compliant vector co-processor, including custom instruction extensions.

- Designed and implemented **out-of-order execution for vector instructions**, addressing hazard detection and completion ordering under variable-length vector operations
- Built and maintained UVM testbenches and reusable verification components for IP- and subsystem-level verification within an SoC environment
- Authored coverage-driven verification plans; drove functional and code coverage closure with metric tracking
- Applied SVA for simulation-time protocol and architectural-invariant checking
- Verified AXI/AHB/APB/TileLink and custom interfaces; integrated commercial VIP into the client's bespoke environment
- Owned regression management/automation, CI-integrated verification workflow, RTL bug root-cause analysis, and coordination of multi-team RTL releases
- Debug focus: corner cases, protocol violations, and reset/clocking issues

### 4.2 FPGA Prototyping and Emulation of a RISC-V SoC
*Client: California-based fabless semiconductor company · DSi*

Implementation of the RISC-V SoC on AMD Virtex UltraScale+ VU19P, VU47P+HBM, and VU9P platforms.

- Pre-synthesis RTL functional verification; post-synthesis and post-implementation netlist validation (gate-level and timing-annotated simulation) against RTL reference behavior
- **CDC verification** across multiple clock domains sourced from MMCM/PLL outputs and external reference clocks
- Timing closure validation: STA review and verification of false-path / multicycle-path constraints
- Resource utilization budgeting (LUT/FF/BRAM/DSP) against target device capacity
- Vendor IP integration verified against datasheets rather than RTL intent alone (memory controllers, transceivers)
- On-hardware debug via ILA/ChipScope and logic analyzers; **simulation-to-hardware waveform correlation** to root-cause at-speed-only failures

### 4.3 Cloud-FPGA Emulation Infrastructure (AWS F2 Custom Logic)
*Current primary work thread*

Custom-logic design integrating a RISC-V tile subsystem, DDR, UART, and an AXI interconnect fabric on an AWS F2-class platform.

- Diagnosed and resolved **CDC metastability between the 250 MHz custom-logic domain and the ~15.6 MHz shell DDR interface** by replacing SmartConnect with an explicit AXI Clock Converter — a representative case of implicit tool-inserted infrastructure violating designer assumptions
- Deployed AXI Register Slices in SLR-crossing mode for 512-bit read-data path CDC and timing closure
- Root-caused a base-address mapping defect in the CL adapter; formalized IP Integrator address-space/aperture semantics (address spaces, master/slave segments, aperture locking, block-design-container hierarchy) as a design-review checklist
- Managed toolchain-version-dependent IP behavior across Vivado releases as a reproducibility hazard for emulation platforms

### 4.4 Independent Design and Verification Work

- **AXI interconnect design and verification**: RV64 target, 40-bit physical address space, 4-master/6-slave partial crossbar, verified with Synopsys VC AXI VIP
- **UART protocol implementation**: RTL TX/RX FSMs with 16× oversampling and baud-rate generation for a 7.8125 MHz FPGA clock domain, APB bridge architecture, and a full UVM testbench (CVA6 / ns16550-class target)
- **AXI data-width converter debug**: root-cause analysis of handshake propagation failure traced to clock configuration

---

## 5. Publications

- *Improved Channel Model of UAV-to-UAV Millimeter Wave Link Under Hovering Fluctuations and Doppler Effect* — undergraduate research on stochastic channel modeling under platform instability; grounding in mathematical modeling, simulation-based validation, and statistical analysis of system behavior under non-ideal conditions.

---

## 6. Research Direction and Goals

**Near-term (industry-embedded):** deepen work on emulation-platform correctness — treating the emulation infrastructure itself (interconnect, CDC bridging, address mapping, vendor IP configuration) as a verifiable artifact rather than plumbing, and formalizing the checks that currently rely on engineer experience.

**PhD-track (targeting Fall 2027 entry, US and EU programs):** research at the intersection of **hardware security and ML accelerator architecture**, with a methodological anchor in formal verification. Candidate directions:

1. Formal information-flow verification for accelerator control and memory paths
2. RTL-level hardware Trojan detection, and characterizing what coverage-driven verification structurally cannot catch
3. Secure RISC-V microarchitecture — vector-unit and speculation-related side channels
4. PQC accelerator design with verified constant-time behavior
5. Security and reliability of ML accelerators under fault injection and side-channel observation

**What I bring to a research group:** production-scale RTL and UVM experience on a commercial RISC-V vector processor; multi-device FPGA prototyping and cloud-FPGA emulation capability for rapid hardware evaluation of research designs; commercial EDA toolchain fluency (Synopsys, Siemens, AMD); and a debug-first methodology built on signal-level reasoning, assertion-based analysis, and simulation-to-silicon correlation.

---

## 7. Languages

Bengali (native/bilingual) · English (full professional)
