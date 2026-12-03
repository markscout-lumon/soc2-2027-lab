---
title: Proposed 2027 Description Criteria for a Description of a Service Organization’s System in a SOC 2 Report
source: AICPA Assurance Services Executive Committee SOC 2 Working Group exposure draft
draft_date: 2026-11-16
comments_due: 2027-01-15
effective: Engagements beginning on or after December 31, 2027 (if issued as final); early implementation permitted
notice: >
  Reproduction and distribution of this work, in whole or in part, is permitted for purposes of
  reviewing, analyzing, discussing, or responding to the exposure draft. Users are encouraged to
  attribute excerpts to the American Institute of Certified Public Accountants. This work may not
  be sold or incorporated into a product offered for sale. This lab excerpt is not an official AICPA
  publication.
---

# Proposed 2027 Description Criteria (DC1–DC9)

## Attribution / Notice

This markdown is an educational extract of the **Proposed 2027 Description Criteria for a Description of a Service Organization’s System in a SOC 2® Report** exposure draft prepared by the AICPA Assurance Services Executive Committee SOC 2 Working Group (dated **November 16, 2026**). Comments were requested by **January 15, 2027**. If issued as final, the criteria would be effective for engagements beginning on or after **December 31, 2027**; early implementation would be permitted.

© 2026 American Institute of Certified Public Accountants. Permission is granted to reproduce and distribute this work, in whole or in part, for purposes of reviewing, analyzing, discussing, or responding to this exposure draft. Users are encouraged to attribute excerpts to the American Institute of Certified Public Accountants. This work may not be sold or incorporated into a product offered for sale.

**This lab excerpt is for reviewing/analyzing the draft. It is not an official AICPA publication and is not for sale.**

Implementation guidance below is condensed from the exposure draft (substance retained; page-number and typesetting artifacts removed).

## DC1

### Criterion

The types of services provided, including the specific products, platforms, or features that are covered by the description and the mechanism through which the services are provided.

### Implementation guidance (condensed)

Examples of service types include customer support; healthcare claims management and processing; enterprise IT outsourcing; managed security; financial technology services; **artificial intelligence (AI) services** (use, host, train, deploy, monitor, or operate AI/ML capabilities); and **API services**.

To be useful, the description should clearly identify the services that are the focus of the SOC 2 examination, including specific products, platforms, or features in scope; mechanisms through which the service is provided; relevant deployment or tenant model; and in-scope and out-of-scope features.

When the examination addresses privacy, disclose whether the service organization acts as a data processor, data controller, or both (including hybrid roles across the PII lifecycle), so users can understand privacy responsibilities relative to principal service commitments and system requirements.

---

## DC2

### Criterion

The principal service commitments and system requirements.

### Implementation guidance (condensed)

**Principal service commitments.** When designing a service, the organization identifies commitments that must be achieved for the system to meet user needs (for example, protecting hosted data from unauthorized access; retaining/destroying confidential information per contracts; controlled hosting-environment maintenance; system availability hours; encryption standards for stored customer data). Within a SOC 2 engagement, disclose the **principal** service commitments—those distinguished by relevance to users’ use of the service and to the trust services criteria.

**System requirements.** Identify requirements that must be in place to support those commitments (for example, approved/need-based/reviewed logical access; boundary segregation; encryption at rest and in transit; monitoring/alerting for external access attempts; regulatory encryption requirements).

**Role in the examination.** Principal service commitments and system requirements bridge entity-specific offerings and the trust services criteria, enabling useful comparison across organizations with different maturity and industry context. Without them, practitioners would evaluate controls only against abstract criterion language. They also inform materiality of control deviations. A mapping among commitments, requirements, criteria, and controls may be included in the description but is not required.

---

## DC3

### Criterion

The boundaries of the system necessary to provide the services and achieve the principal service commitments and system requirements, including the following components: (a) Infrastructure; (b) Software; (c) People; (d) Procedures; (e) Data.

### Implementation guidance (condensed)

**Boundaries of the system.** Identify the system that is the focus of the examination and, within each component (infrastructure, software, people, procedures, and data), clarify what is included and—when needed to avoid confusion—what is outside the boundary (including enterprise functions, user entities, and third parties).

**Infrastructure.** Disclose physical/virtual/cloud resources supporting the IT environment (locations and CSP facilities; hardware; virtualization/containers/orchestration; network architecture including VPCs/subnets; managed/serverless resources). When hosted in cloud, specify service model (IaaS/PaaS/SaaS), identify the CSP, and identify complementary subservice organization controls for underlying physical/environmental infrastructure. Infrastructure-as-code provisioning/management disclosures can aid clarity.

**Software.** Disclose application organization/architecture; in-house and key COTS/third-party applications; supporting IT system software; databases; external-facing web apps, APIs, and mobile vs desktop apps. Modern practices may warrant CI/CD, version control, and open-source governance disclosures. For **AI/ML**, consider model nature, development/training frameworks, versioning, performance/bias monitoring, training-data lifecycle, and AI-influenced outputs used by user entities. For **blockchain**, consider network role, ledger type, consensus, and smart-contract purpose/governance.

**People / procedures / data.** Describe roles that govern, manage, operate, support, and secure the system; procedures through which service activities are initiated, authorized, performed, and delivered (including risk assessment context); and types/categories of data created, collected, processed, transmitted, used, or stored—especially customer data and, when confidentiality/privacy are in scope, data elements subject to enhanced protections.

**Third-party access.** Disclose nature of third-party access/connectivity and functions performed, plus monitoring of vendor/third-party risks when significant to achieving principal service commitments and system requirements.

---

## DC4

### Criterion

Identified incidents, resulting from controls that were absent, not suitably designed or not operating effectively, or that resulted in the failure to achieve one or more of the principal service commitments or system requirements, as of the date of the description (for a SOC 2 Type 1 examination) or during the period of time covered by the description (for a SOC 2 Type 2 examination). For each identified incident, the following information is included: (a) Nature of each incident; (b) Timing of each incident; (c) Extent of each incident’s impact and its disposition, including relevant corrective action.

### Implementation guidance (condensed)

Judgment is required when deciding whether to disclose an incident. Consider whether the incident resulted from unsuitable design or ineffective operation of controls; drove control changes; caused failure to achieve principal service commitments or system requirements; required public disclosure by law/regulation; had material financial/regulatory effects; led to fines/sanctions, market withdrawal, or contract cancellation; involved theft/alteration/unauthorized use of sensitive information; involved ransom demands; or became generally known.

Incidents affecting out-of-description systems may still need disclosure if caused by ineffective shared controls and the in-scope system lacks controls (for example, segmentation) that would prevent a similar breach.

Disclosures should enable users to understand risks and impacts without providing detail that would help a hostile party exploit vulnerabilities. Consider known subservice-organization incidents that impacted (or may have impacted) the described system, regardless of inclusive vs carve-out. Disclose in-progress remediation when relevant. If no disclosable incidents occurred, management may say so. Management may also elect to disclose an incident even when not required.

---

## DC5

### Criterion

The applicable trust services criteria and the related controls designed to provide reasonable assurance that the service organization’s principal service commitments and system requirements were achieved.

### Implementation guidance (condensed)

The 2027 Trust Services Criteria for Security, Availability, Processing Integrity, Confidentiality, and Privacy present the criteria for each trust services category (to be codified in TSP section 100 once final). The description identifies the trust services category or categories and how they relate to the services offered and to achievement of principal service commitments and system requirements. Although often presented in a separate section, the controls are part of management’s description.

---

## DC6

### Criterion

Controls that service organization management assumes, in the design of the system, will be implemented by user entities and that are necessary, in combination with controls at the service organization, to meet the principal service commitments and system requirements.

### Implementation guidance (condensed)

**Complementary user entity controls (CUECs)** are controls that management assumed, in designing the system, would be implemented by user entities and that are necessary, in combination with service-organization controls, to provide reasonable assurance that principal service commitments and system requirements would be achieved.

It is uncommon for CUECs to be required when commitments are limited to matters the service organization can reasonably achieve through its own controls. The description meets this criterion when CUECs are complete, accurately described, and relevant.

**User entity responsibilities** (distinct from CUECs) are needed for users to derive intended benefits of the service and are often communicated outside the description (for example, user manuals). The description ordinarily identifies the types of communications made about those responsibilities. If responsibilities are communicated only to specific parties and other report users would likely misunderstand the report, management should limit distribution or include the responsibilities in the description.

---

## DC7

### Criterion

If the service organization uses a subservice organization and the controls at the subservice organization are necessary, in combination with controls at the service organization, to provide reasonable assurance that the service organization’s principal service commitments and system requirements are achieved, consider the following: (a) When service organization management elects to use the inclusive method: (i) The nature of the service provided by the subservice organization; (ii) The controls at the subservice organization that are necessary, in combination with controls at the service organization, to provide reasonable assurance that the service organization’s principal service commitments and system requirements are achieved; (iii) Relevant aspects of the subservice organization’s infrastructure, software, people, procedures, and data; (iv) The portions of the system that are attributable to the subservice organization. (b) When service organization management decides to use the carve-out method: (i) The nature of the service provided by the subservice organization; (ii) Each of the applicable trust services criteria that are intended to be met by controls at the subservice organization; (iii) The types of controls that service organization management assumed, in the design of the service organization’s system, would be implemented by the subservice organization that are necessary, in combination with controls at the service organization, to provide reasonable assurance that the service organization’s principal service commitments and system requirements are achieved (commonly referred to as complementary subservice organization controls, or CSOCs).

### Implementation guidance (condensed)

**Inclusive method.** Relevant aspects of the subservice organization’s infrastructure, software, people, procedures, and data are part of the service organization’s system and are included in the description, with portions attributable to the subservice organization separately identified—including internal-control aspects relevant to risk assessment and to design/implementation/operation of controls.

**Carve-out method.** Disclose the nature of services provided by the subservice organization; each applicable trust services criterion intended to be met by subservice controls; and the types of controls management assumed the subservice organization would implement (CSOCs). Describe CSOCs specifically enough to be meaningful; state that related principal service commitments and system requirements can be achieved only if CSOCs are suitably designed and operating effectively; and may identify instances achieved solely through CSOCs.

Example CSOCs include transaction-processing completeness/accuracy controls; completeness/accuracy of specified reports; logical access controls; **change management controls relevant to development of an AI large language model**; incident detection/response procedures; communication of significant incidents/control deviations; risk assessment and mitigating policies; and monitoring activities such as internal audit or quality reviews.

Regardless of method, disclose service-organization monitoring of subservice services (for example, internal-audit testing, reconciling reports, performance discussions/SLA evaluation, site visits, review of type 2 SOC 2 reports, and monitoring external complaints). A service organization using multiple subservice organizations may mix inclusive and carve-out methods.

---

## DC8

### Criterion

Any specific criterion of the applicable trust services criteria that is not relevant to the system and the reasons it is not relevant.

### Implementation guidance (condensed)

An applicable trust services criterion may be irrelevant if it does not apply to the services provided; explain why. Example: if the organization uses only acquired third-party software and develops none internally, **CC7.3** (internally developed applications) may be irrelevant while **CC7.2** (acquired software) remains relevant.

Privacy example: if user entities—not the service organization—collect personal information from customers, omit user-entity collection controls from the description but disclose the reason. A policy prohibiting an activity is not enough to treat a criterion as not applicable (describe the prohibiting policies/controls instead).

If a criterion is relevant to the services, it remains relevant even when all related system components are outsourced. Example: using carved-out IaaS for all IT systems does not make **CC5.2** (physical access to datacenters/facilities) irrelevant when the service organization still has contractual commitments to protect customer information.

The description may state that all trust services criteria for the addressed category or categories are relevant.

---

## DC9

### Criterion

In a description that covers a period of time (type 2 examination), the relevant details of significant changes to the service organization’s system and controls during that period that are relevant to the service organization’s principal service commitments and system requirements.

### Implementation guidance (condensed)

Significant changes to disclose are those likely relevant to the broad range of report users, with appropriate detail such as when changes occurred and how the system differed before and after. Examples include changes to services provided; system processes and related controls; IT architecture and applications/tools; processes/services/systems provided by subservice organizations; relevant legal/regulatory requirements; organizational structure/responsibilities affecting internal control over the system; and design or operation of controls (for example, after deviations).

The description may state that there were no significant changes to the system and controls relevant to principal service commitments and system requirements.
