---
title: Big differences — 2017 Trust Services Criteria (with 2022 Points of Focus) → Proposed 2027
source: Grounded in the AICPA exposure draft Notice to Readers and redlined TSC extract
draft_date: 2026-10-27
comments_due: 2027-01-15
notice: >
  Educational comparison for reviewing/analyzing the AICPA exposure draft. Not an official
  AICPA publication. Attribution encouraged. Not for sale.
---

# Changes: 2017 TSC (with 2022 PoF) → Proposed 2027 TSC

## Attribution / Notice

Comparison notes for lab use, grounded in the **Proposed 2027 SOC 2 Trust Services Criteria** exposure draft (**October 27, 2026**) Notice to Readers and the redlined extract versus the **2017 Trust Services Criteria (With Revised Points of Focus — 2022)**. This is not an official AICPA mapping table. Where the redline is ambiguous because inserted/deleted text is interleaved, that uncertainty is called out.

© 2026 American Institute of Certified Public Accountants material is reproduced here only for reviewing/analyzing the exposure draft. This lab excerpt is not an official AICPA publication and is not for sale.

---

## Purpose of the rewrite

The Notice to Readers states two primary objectives for the proposed 2027 criteria and points of focus:

1. **Usability / clarity.** Reduce complexity, improve clarity, and enhance the overall usability of SOC 2 reports through targeted restructuring — including **combining similar criteria**, **removing unnecessary criteria**, **adding new criteria for enhanced clarity**, and **revising criteria language** so the purpose of each criterion is concise and uniform.
2. **Modernization for emerging technology.** Update criteria and points of focus for modern information systems. The draft specifically calls out proliferation of **automation and artificial intelligence (AI)**, new risks to security/availability/processing integrity/confidentiality/privacy, and the need for criteria flexible enough for emerging tech **without** locking the text to only today’s technologies. AI is called out for autonomous decision-making, complex datasets, transparency/explainability, and ongoing monitoring. The Working Group **supplemented criteria with points of focus specific to emerging technologies and AI**.

---

## SOC 2–specific TSC vs 2017 remaining for other engagements

This is one of the largest structural policy shifts in the Notice:

- The **proposed 2027 TSC** is designed specifically for use in **SOC 2 and SOC 3** engagements.
- The **2017 Trust Services Criteria (With Revised Points of Focus — 2022)** are intended to remain for **SOC for Cybersecurity** and **SOC for Supply Chain** engagements.

In other words: 2027 is not framed as a silent in-place edit of a single universal TSC for every SOC brand. SOC 2/SOC 3 would move to the new criteria (if finalized); Cybersecurity and Supply Chain would continue to use the 2017 (2022 PoF) version per the Notice.

Effective date (if issued as final): engagements beginning on or after **December 31, 2027**; early implementation permitted.

---

## Series restructure (2017 CC1–CC9 → 2027 CC1–CC8)

### 2017 common-criteria series (conceptual)

The 2017 common criteria were organized roughly as:

| 2017 series | Theme (high level) |
|---|---|
| CC1 | Control environment |
| CC2 | Communication and information |
| CC3 | Risk assessment |
| CC4 | Monitoring activities |
| CC5 | Control activities |
| CC6 | Logical and physical access controls |
| CC7 | System operations |
| CC8 | Change management |
| CC9 | Risk mitigation (incl. vendors) |

The 2017 criteria also leaned on explicit **COSO principle** labeling in many CC1–CC5 statements (visible throughout the redline as removed/overwritten COSO principle text).

### 2027 common-criteria series (from the clean draft)

| 2027 series | Theme |
|---|---|
| CC1 | Control environment |
| CC2 | Information and communication |
| CC3 | Risk assessment |
| CC4 | Monitoring activities |
| CC5 | Logical and physical asset protection |
| CC6 | System operations |
| CC7 | System development and change management |
| CC8 | Vendor management |

**Net naming change:** nine common-criteria series → **eight**. Security still uses **only** the common criteria (no extra Security-only series). Availability / Processing Integrity / Confidentiality / Privacy still add their category-specific series (A / PI / C / P).

### What the rename roughly corresponds to

Grounded in the Notice’s “combining / removing / restructuring” language plus redline leftovers of 2017 IDs:

- **2017 CC5 (COSO-style control activities)** as a standalone series is largely **removed/absorbed**; 2027 does not keep a CC5 “selects and develops control activities” COSO block.
- **2017 CC6 (logical/physical access)** themes largely land in **2027 CC5** (“Logical and physical asset protection”), expanded (e.g., encryption, vulnerability management as distinct criteria).
- **2017 CC7 (system operations)** themes largely land in **2027 CC6**.
- **2017 CC8 (change management)** themes largely land in **2027 CC7**, and are **split** into infrastructure / acquired software / internally developed software criteria.
- **2017 CC9.2 (vendors/business partners)** largely lands in **2027 CC8.1**.
- **2017 CC9.1 (risk mitigation activities)** does **not** keep a CC9 home; risk-program content is reflected in the rewritten **2027 CC3** risk-management-program criteria. (Exact one-to-one sentence mapping is not fully recoverable from the interleaved redline alone.)

**Parsing caveat:** the redline PDF extract interleaves 2017 and 2027 text, so ID collisions like `CC6.1CC5.2` appear. Treat the table above as a **high-level** orientation, not an official AICPA crosswalk.

---

## Combining / removing / clarifying — concrete examples

Examples visible from comparing the clean 2027 common criteria to 2017 ID remnants in the redline:

1. **Control environment compressed.** 2017 had multiple COSO-tagged CC1 criteria (e.g., integrity/ethics, board independence, structure/reporting lines, competence, accountability — CC1.1–CC1.5 style). 2027 presents **CC1.1 Integrity and Ethical Values** and **CC1.2 Commitment to Competence** (board independence / oversight characteristics appear as points of focus under CC1.1 rather than as separate criteria).
2. **Monitoring compressed.** 2017 monitoring included separate COSO-style criteria (e.g., ongoing evaluations and deficiency communication as distinct CC4 items). 2027 has a single **CC4.1 Monitoring and Communication of Deficiencies**.
3. **Risk assessment rewritten as a program.** 2027 CC3 is explicitly:
   - CC3.1 Establish and Structure the Risk Management Program  
   - CC3.2 Execute the Risk Management Program  
   - CC3.3 Monitor and Improve the Risk Management Program  
   This is a clearer “program lifecycle” framing than the 2017 COSO risk-assessment criterion set.
4. **Change management specialized.** 2017’s broad change-management criterion (redline still shows an old CC8.1 “authorizes, designs, develops or acquires…”) becomes three 2027 criteria:
   - CC7.1 Infrastructure Development & Change Management  
   - CC7.2 Acquired Software Development & Change Management  
   - CC7.3 Internally Developed Software Development & Change Management  
5. **Vendor management promoted.** Vendor/business-partner risk moves from 2017 CC9.2 into its own **CC8** series.
6. **Asset-protection criteria made more explicit.** 2027 CC5 breaks out logical access, facility management, IT device/software management, network/boundary protection, encryption, and vulnerability management as separate criteria (CC5.1–CC5.6), instead of the denser 2017 CC6 logical/physical access bundle.

Exact deleted sentence-for-sentence inventories are **not** fully enumerated here because the redline extract is not a clean two-column diff.

---

## Modernization: emerging tech / AI points of focus

The Notice says the Working Group supplemented criteria with **PoFs specific to emerging technologies and AI**. Examples present in the proposed 2027 common criteria (Security extract):

- **CC1.2** — Considers Changes in Technologies (training for emerging/maturing tech, e.g., AI)
- **CC2.2** — Communication of Emerging Technology Operational Considerations; User Awareness of AI-Generated Outputs
- **CC3.2** — AI Risk Considerations (training-data manipulation, adversarial inputs, model misuse, bias, prompt manipulation, data poisoning)
- **CC3.3** — Risk Management Framework recalibration for emerging tech (AI model drift/explainability; blockchain-related examples also appear)
- **CC5.1 / CC5.3 / CC5.6** — AI agents/accounts, unsanctioned AI tools/models, adversarial attacks on AI platforms (prompt injection, jailbreak chaining, data poisoning)
- **CC6.1** — Monitoring AI Components; Detection of Anomalous Model Behavior or Outputs; malicious prompts in detection design
- **CC7.2 / CC7.3** — Changes to Data Affecting AI Components; detection of adversarial inputs against new/changed applications
- **CC8.1** — Evaluation of Third-Party Components explicitly includes AI models, APIs, plugins

This is PoF-level modernization more than a separate “AI category.”

---

## Usability goals (as stated)

From the Notice, usability intent includes:

- Fewer / clearer criteria through combining and removal  
- More uniform criterion wording  
- SOC 2 report usability (less complexity for preparers and users)  
- Points of focus that help entities and practitioners apply criteria to modern stacks without over-specifying tools  

If finalized, practitioners should expect **re-mapping** of existing 2017 control matrices to the CC1–CC8 numbering and rewritten criterion text — not only PoF refreshes like the 2022 update (which the 2017 Notice historically said did **not** alter the criteria themselves).

---

## What this lab extract does / does not claim

- **Does:** summarize Notice-stated purpose, SOC 2 vs Cybersecurity/Supply Chain split, series rename CC9→CC8, and representative combine/split/AI examples from the clean + redline texts.  
- **Does not:** provide an official AICPA criterion-by-criterion crosswalk, or assert completeness of every deletion/insertion in the redline PDF extract.
