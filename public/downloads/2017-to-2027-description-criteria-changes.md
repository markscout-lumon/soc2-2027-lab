---
title: Big differences — 2018 Description Criteria (with 2022 implementation guidance) → Proposed 2027
source: Grounded in the AICPA exposure draft clean + redlined Description Criteria extracts
draft_date: 2026-11-16
comments_due: 2027-01-15
notice: >
  Educational comparison for reviewing/analyzing the AICPA exposure draft. Not an official
  AICPA publication. Attribution encouraged. Not for sale.
---

# Changes: 2018 Description Criteria (2022 guidance) → Proposed 2027 DC

## Attribution / Notice

Comparison notes for lab use, grounded in the **Proposed 2027 Description Criteria for a Description of a Service Organization’s System in a SOC 2® Report** exposure draft (**November 16, 2026**) and its redlined extract versus the prior **2018 Description Criteria (With Revised Implementation Guidance — 2022)**. The redline filename/header still shows “2018/2027” collision artifacts; substance below prefers the clean 2027 criterion wording and clear redline insertions/deletions.

© 2026 American Institute of Certified Public Accountants material is reproduced here only for reviewing/analyzing the exposure draft. This lab excerpt is not an official AICPA publication and is not for sale.

Effective date (if issued as final): engagements beginning on or after **December 31, 2027**; early implementation permitted.

---

## Big picture

Unlike the TSC rewrite (which renumbers common criteria from CC1–CC9 to CC1–CC8), the Description Criteria **keep DC1–DC9**. The large differences are in:

- criterion **wording** (especially DC1–DC3),
- **implementation guidance** modernization (cloud, AI/ML, blockchain, APIs),
- consistent emphasis on **principal** service commitments and system requirements,
- examples updated to the **2027 TSC** identifiers (e.g., CC5.2, CC7.2, CC7.3).

The prior 2022 DC update (per historical Notice language still visible in the redline) revised **implementation guidance only** and said it did **not** alter the 2018 criteria. The 2027 exposure draft goes further: criterion text itself changes in material places.

---

## DC1 — Types of services (products/platforms/features + AI examples)

**Criterion shift (clean 2027):** DC1 now calls for the types of services provided, **including the specific products, platforms, or features** covered by the description and the **mechanism through which the services are provided**.

**Guidance / example shifts visible in the redline:**

- Customer-support example wording moves away from older “online or telephonic post-sales support” style language toward broader ongoing customer support/service management.
- **Artificial intelligence (AI) services** example is added: services that use, host, train, deploy, monitor, or operate AI or machine learning capabilities.
- **API services** example is present in the clean 2027 guidance.
- An **ESG metric services** example still appears in the redline near DC1 examples; it does **not** appear in the clean 2027 DC1 example list reviewed for this lab. Treat ESG as likely removed or not carried forward in the clean draft (confirm against the official PDF if needed).
- Guidance stresses identifying in-scope products/platforms/features, delivery mechanisms, deployment/tenant model, and in-/out-of-scope features.
- Privacy role disclosure (processor/controller/hybrid) remains important when privacy is in scope.

---

## DC2 — “Service commitments” → “principal service commitments”

**Criterion (clean 2027):** “The principal service commitments and system requirements.”

Redline noise shows repeated overlays of `service commitments` / `principal service commitments`, indicating a deliberate, document-wide shift to the **principal** framing.

**Guidance substance in 2027** expands why principal service commitments and system requirements matter:

- they bridge entity-specific offerings and the trust services criteria,
- they support evaluation of scope, risk, and controls,
- they inform materiality of deviations,
- mapping to criteria/controls may be included in the description but is not required.

This aligns the DC vocabulary with how the proposed 2027 TSC repeatedly ends criteria with “to meet its system objectives” in a SOC 2 commitments/requirements context.

---

## DC3 — From “components” language toward “boundaries” language

**Redline marker:** `DC3: The boundariescomponents of the system...`

**Clean 2027 criterion:** discloses the **boundaries of the system necessary to provide the services and achieve the principal service commitments and system requirements**, including infrastructure, software, people, procedures, and data.

So the components list remains, but the criterion lead-in emphasizes **boundaries** needed to achieve principal commitments/requirements — not merely listing components used to provide services.

**Implementation guidance modernization (clean 2027), high-signal additions:**

- Cloud service models (IaaS/PaaS/SaaS), shared responsibility, CSP identification, complementary subservice organization controls for physical/environmental infrastructure
- Virtualization/containers/orchestration, managed services/serverless, Infrastructure as Code examples
- Software architecture, CI/CD, open-source governance
- **AI/ML** disclosure ideas: model nature, training/versioning, performance/bias monitoring, training-data lifecycle, AI-influenced outputs to user entities — plus an illustrative AI fraud-detection module vignette
- **Blockchain** disclosure ideas: network role, ledger type, consensus, smart-contract governance
- Third-party access / monitoring disclosures tied to achievement of principal commitments and requirements

---

## DC4 — Incidents

DC4 remains focused on identified incidents tied to control failure or failure to achieve principal service commitments/system requirements, with nature/timing/impact/disposition disclosures.

2027 guidance continues to stress judgment, non-detailed disclosure (avoid helping attackers), subservice-organization incidents, and optional disclosure even when not strictly required. No renumbering. Wording refinements exist in the redline; this lab does not claim a full sentence-level inventory.

---

## DC5 — Controls + applicable trust services criteria

Still requires the applicable trust services criteria and related controls that support principal service commitments and system requirements.

**Reference update:** guidance points to the **2027** Trust Services Criteria (to be codified in TSP section 100 once final), replacing references to the **2017** TSC that remain visible as struck/overwritten text in the redline.

---

## DC6 — CUECs / user entity responsibilities

Still addresses complementary user entity controls assumed in system design.

2027 guidance continues to note that CUECs are uncommon when commitments are limited to what the service organization can achieve itself; distinguishes CUECs from broader user entity responsibilities; and discusses communication/distribution implications. Cross-references in examples are updated toward 2027 criterion identifiers where shown.

---

## DC7 — Subservice organizations (inclusive / carve-out)

Structure (inclusive vs carve-out disclosures, CSOCs, monitoring) remains.

Notable 2027 guidance example update: CSOC examples include **change management controls relevant to the development of an AI large language model**, reflecting the same emerging-tech modernization theme as the TSC.

---

## DC8 — Non-relevant criteria

Still requires disclosure when a specific applicable trust services criterion is not relevant, with reasons.

**Example updates in clean 2027 guidance** use 2027 IDs/titles, for example:

- internally developed vs acquired software relevance using **CC7.3** vs **CC7.2**
- carved-out IaaS physical access still relevant via **CC5.2** (datacenter/facility management), because contractual commitments to protect customer information remain

These examples would have pointed at different 2017 IDs/titles before the TSC restructure.

---

## DC9 — Significant changes during the period

Still requires relevant details of significant system/control changes during a type 2 period.

2027 guidance examples include changes to services; system processes/controls; IT architecture/applications/tools; subservice processes/services/systems; legal/regulatory requirements; organizational structure; and design/operation of controls. Clean guidance also allows stating that there were no significant changes.

---

## Practical takeaway for description preparers

If the 2027 DC are finalized as exposed:

1. Re-draft DC1 to name **products/platforms/features** and delivery mechanisms; add AI/API context when applicable.  
2. Ensure DC2 language and content center **principal** service commitments and supporting system requirements.  
3. Rewrite DC3 around **system boundaries** with modern cloud/AI/blockchain detail as needed for the real system.  
4. Retarget DC5/DC8 examples and any criterion citations from 2017 IDs to **2027 CC1–CC8** (and category-specific criteria if in scope).  
5. Expect implementation guidance — not only criterion IDs — to drive more disclosure about emerging technology components inside the system boundary.

---

## Uncertainty / gaps

- The redline extract is not a perfect word processor “track changes” dump; some overlays (repeated “principal principal”, “boundariescomponents”) show collision rather than a clean before/after.  
- Whether every 2018 sentence deleted in guidance is intentional removal vs extraction artifact should be confirmed against the official AICPA PDFs when precision matters.  
- This note does **not** replace reading the full implementation guidance for engagement use.
