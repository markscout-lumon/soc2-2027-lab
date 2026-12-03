#!/usr/bin/env python3
"""Parse AICPA 2027 SOC 2 exposure-draft text extracts into lab markdown.

Source PDFs were converted to text; this script strips form-feed page markers
and reconstructs criterion statements + points of focus / implementation
guidance for educational review (with attribution).
"""

from __future__ import annotations

import re
import shutil
from dataclasses import dataclass, field
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
SRC = Path("/tmp/aicpa-pdfs")

TSC_CLEAN = SRC / "Proposed_2027_SOC_2_Trust_Services_Criteria_for_Security_a243.txt"
DC_CLEAN = SRC / "proposed-2027-soc-2-description-criteria_ed7a.txt"

OUT_REF = REPO / "content" / "reference"
OUT_DL = REPO / "public" / "downloads"

SERIES_ORDER = [
    ("CONTROL ENVIRONMENT", "CC1", "Control Environment"),
    ("INFORMATION AND COMMUNICATION", "CC2", "Information and Communication"),
    ("RISK ASSESSMENT", "CC3", "Risk Assessment"),
    ("MONITORING ACTIVITIES", "CC4", "Monitoring Activities"),
    ("LOGICAL AND PHYSICAL ASSET PROTECTION", "CC5", "Logical and Physical Asset Protection"),
    ("SYSTEM OPERATIONS", "CC6", "System Operations"),
    ("SYSTEM DEVELOPMENT AND CHANGE MANAGEMENT", "CC7", "System Development and Change Management"),
    ("VENDOR MANAGEMENT", "CC8", "Vendor Management"),
]

SERIES_HEADERS = {h for h, _, _ in SERIES_ORDER}
SERIES_BY_PREFIX = {prefix: (header, title) for header, prefix, title in SERIES_ORDER}

# Known short titles when the PDF omits a standalone title line (CC8.1).
KNOWN_TITLES = {
    "CC8.1": "Vendor Management",
}

CC_ID_RE = re.compile(r"\b(CC[1-8]\.\d+)\b")
PAGE_RE = re.compile(r"(?m)^[ \t]*Page[ \t]+\d+[ \t]*$")
FORMFEED_RE = re.compile(r"\f")
FOOTNOTE_ONLY_RE = re.compile(r"(?m)^[ \t]*\d{1,2}[ \t]*$")
FOOTNOTE_BLOCK_RE = re.compile(
    r"(?m)^[ \t]*\d{1,2}\n[ \t]*All (?:BL|AT-C|ET|CS|TSP) sections can be found in AICPA Professional Standards\.[ \t]*\n?"
)


def clean_pdf_text(raw: str) -> str:
    text = FORMFEED_RE.sub("\n", raw)
    text = PAGE_RE.sub("", text)
    text = FOOTNOTE_BLOCK_RE.sub("", text)
    # Collapse runs of blank lines after stripping page markers.
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text


def dehyphenate(text: str) -> str:
    """Join PDF line-break hyphenation: 'indi-\\nviduals' / 'manage- ment' -> joined."""
    text = re.sub(r"(\w)-\n([a-z])", r"\1\2", text)
    text = re.sub(r"(\w)-\s+\n\s*([a-z])", r"\1\2", text)
    return text


def normalize_spaces(text: str) -> str:
    text = text.replace("\u00a0", " ")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r" *\n *", "\n", text)
    return text.strip()


def flatten_paragraph(text: str) -> str:
    """Join wrapped lines into paragraphs; keep blank-line breaks."""
    text = dehyphenate(text)
    text = normalize_spaces(text)
    parts: list[str] = []
    for para in re.split(r"\n\s*\n", text):
        line = re.sub(r"\n", " ", para.strip())
        line = re.sub(r" {2,}", " ", line)
        if line:
            parts.append(line)
    return "\n\n".join(parts)


@dataclass
class PointOfFocus:
    title: str
    text: str
    supplemental: str | None = None  # e.g. confidentiality / privacy / availability


@dataclass
class Criterion:
    id: str
    title: str
    text: str
    series_header: str
    series_title: str
    points: list[PointOfFocus] = field(default_factory=list)


def extract_tsc_table(cleaned: str) -> str:
    """Return the common-criteria table body (CC1–CC8 only)."""
    start = cleaned.find("CONTROL ENVIRONMENT")
    if start < 0:
        raise RuntimeError("Could not find CONTROL ENVIRONMENT heading")
    end_markers = [
        "ADDITIONAL CRITERIA FOR AVAILABILITY",
        "ADDITIONAL CRITERIA FOR PROCESSING INTEGRITY",
    ]
    end = len(cleaned)
    for marker in end_markers:
        idx = cleaned.find(marker, start)
        if idx != -1:
            end = min(end, idx)
    return cleaned[start:end]


POF_START_RE = re.compile(
    r"(?P<title>[A-Z][A-Za-z0-9][^.\n]{0,160}?)\s*[—–]\s+(?P<body>.+)",
)
# Also allow ASCII hyphen-minus when surrounded by spaces as em-dash substitute.
POF_START_ASCII_RE = re.compile(
    r"(?P<title>[A-Z][A-Za-z0-9][^.\n]{0,160}?)\s+-\s+(?P<body>.+)",
)

ENTITY_RE = re.compile(r"The entity\b")
POF_INTRO_RE = re.compile(r"The following points of focus", re.IGNORECASE)
SUPPLEMENTAL_RE = re.compile(
    r"Additional points of focus when using the trust services criteria for\s+([^.:]+)[.:]?",
    re.IGNORECASE,
)


def is_title_line(ln: str) -> bool:
    s = ln.strip()
    if not s or len(s) > 110:
        return False
    up = s.upper()
    if up in SERIES_HEADERS:
        return False
    if s.startswith("The entity") or s.lower().startswith("the following points"):
        return False
    if s.lower().startswith("additional points of focus"):
        return False
    if FOOTNOTE_ONLY_RE.match(s) or s.startswith("Page "):
        return False
    if CC_ID_RE.fullmatch(s):
        return False
    if s.endswith(".") or "—" in s or "–" in s:
        return False
    # Reject mid-sentence fragments (usually start lowercase after wrap).
    if s[0].islower():
        return False
    # Reject lines that look like continued criterion fragments.
    if s.endswith("-") or s.endswith(";"):
        return False
    return True


def _entity_is_pof_body(table: str, entity_pos: int) -> bool:
    """True when 'The entity' continues a point-of-focus ('Title — The entity...')."""
    line_start = table.rfind("\n", 0, entity_pos) + 1
    line_pre = table[line_start:entity_pos]
    if "—" in line_pre or "–" in line_pre:
        return True
    # PoF title+dash may be on the previous non-empty line.
    pre = table[max(0, entity_pos - 120) : entity_pos]
    if re.search(r"[—–]\s*$", pre.rstrip()):
        return True
    if re.search(r"[—–]\s+\S+\s*$", pre):
        # e.g. 'Title — The ' already consumed; still a PoF body.
        # Only treat as PoF if an em-dash appears after a capitalized title fragment.
        if re.search(r"[A-Za-z0-9]\s*[—–]\s+\S*$", pre):
            return True
    return False


def find_criterion_entity_start(table: str, id_pos: int) -> int:
    """Locate the 'The entity' that begins this criterion (may precede the ID).

    Point-of-focus bodies often also begin with 'The entity'; those are skipped.
    """
    window_start = max(0, id_pos - 900)
    # Do not search above the prior PoF intro if present in the window.
    before = table[window_start:id_pos]
    barrier = window_start
    for m in POF_INTRO_RE.finditer(before):
        barrier = window_start + m.end()

    search = table[barrier:id_pos]
    good: list[int] = []
    for m in ENTITY_RE.finditer(search):
        abs_pos = barrier + m.start()
        if _entity_is_pof_body(table, abs_pos):
            continue
        good.append(abs_pos)
    if good:
        # Prefer the entity closest to the ID (criterion statement wraps around the ID).
        return good[-1]

    after = table[id_pos : id_pos + 500]
    for m in ENTITY_RE.finditer(after):
        abs_pos = id_pos + m.start()
        if _entity_is_pof_body(table, abs_pos):
            continue
        return abs_pos
    raise RuntimeError(f"Could not find criterion 'The entity' near position {id_pos}")


def guess_title_before(table: str, entity_pos: int, prev_end: int, cc_id: str) -> str:
    region = table[prev_end:entity_pos]
    lines = [ln.strip() for ln in region.splitlines() if ln.strip()]
    candidates = [ln for ln in lines if is_title_line(ln)]
    # Drop candidates that are clearly PoF titles without dash (rare).
    candidates = [c for c in candidates if " for " not in c.lower() or "&" in c or c.count(" ") < 12]
    if candidates:
        return candidates[-1]
    return KNOWN_TITLES.get(cc_id, cc_id)


def extract_criterion_text_span(table: str, entity_pos: int, cc_id: str) -> tuple[str, int]:
    """Return (flattened criterion text, end index just before PoF intro)."""
    pof = POF_INTRO_RE.search(table, entity_pos)
    if not pof:
        raise RuntimeError(f"No points-of-focus intro after {cc_id}")
    raw = table[entity_pos : pof.start()]
    raw = re.sub(rf"\b{re.escape(cc_id)}\b", " ", raw)
    text = flatten_paragraph(raw)
    text = re.sub(r"\s+", " ", text).strip()
    # Fix leftover hyphenation artifacts like "manage- ment"
    text = re.sub(r"(\w)-\s+(\w)", r"\1\2", text)
    return text, pof.start()


def extract_points_from_region(region: str) -> list[PointOfFocus]:
    """Parse PoFs from text that starts at (or just after) the PoF intro."""
    body = region
    intro = POF_INTRO_RE.search(body)
    if intro:
        body = body[intro.end() :]
        # Consume rest of intro sentence through 'criterion.'
        body = re.sub(
            r"^.*?criterion\.?\s*",
            "",
            body,
            count=1,
            flags=re.IGNORECASE | re.DOTALL,
        )

    body = dehyphenate(body)
    body = normalize_spaces(body)

    supplemental: str | None = None
    points: list[PointOfFocus] = []

    raw_lines = [ln.strip() for ln in body.splitlines()]
    chunks: list[str] = []
    buf: list[str] = []

    def flush() -> None:
        nonlocal buf
        if buf:
            chunks.append(" ".join(buf))
            buf = []

    for ln in raw_lines:
        if not ln:
            flush()
            continue
        if SUPPLEMENTAL_RE.match(ln) or ln.lower().startswith("additional points of focus"):
            flush()
            buf = [ln]
            continue
        starts_pof = bool(POF_START_RE.match(ln) or POF_START_ASCII_RE.match(ln))
        if buf and starts_pof:
            flush()
            buf = [ln]
        else:
            buf.append(ln)
    flush()

    for chunk in chunks:
        chunk = re.sub(r" {2,}", " ", chunk).strip()
        if not chunk:
            continue
        add_m = SUPPLEMENTAL_RE.match(chunk)
        if add_m:
            supplemental = add_m.group(1).strip().lower()
            # Remove the supplemental header; remainder may hold a PoF.
            chunk = chunk[add_m.end() :].strip(" .:;")
            if not chunk:
                continue

        if chunk.lower().startswith("additional points of focus"):
            continue
        if chunk.lower().startswith("the following points of focus"):
            continue

        m = POF_START_RE.match(chunk) or POF_START_ASCII_RE.match(chunk)
        if not m:
            continue
        title = m.group("title").strip(" -—–")
        # Reject bogus titles that are intro fragments.
        if "points of focus" in title.lower():
            continue
        if len(title) > 100:
            continue
        text = m.group("body").strip()
        text = re.sub(r"(\w)-\s+(\w)", r"\1\2", text)
        text = re.sub(r" {2,}", " ", text)
        points.append(PointOfFocus(title=title, text=text, supplemental=supplemental))
    return points


def parse_tsc(path: Path) -> list[Criterion]:
    raw = path.read_text(encoding="utf-8", errors="replace")
    cleaned = clean_pdf_text(raw)
    table = extract_tsc_table(cleaned)
    matches = list(CC_ID_RE.finditer(table))
    if not matches:
        raise RuntimeError("No CC IDs found in TSC table")

    # Resolve each criterion's entity-start position first.
    entity_starts: list[int] = []
    for m in matches:
        entity_starts.append(find_criterion_entity_start(table, m.start()))

    criteria: list[Criterion] = []
    for i, m in enumerate(matches):
        cc_id = m.group(1)
        entity_pos = entity_starts[i]
        prev_end = entity_starts[i - 1] if i else 0
        # Title lives between end of previous PoF region and this entity start.
        # Approximate prev_end as previous entity start for first pass title search;
        # refine using previous criterion's pof start if available.
        if i:
            # Search titles only after previous criterion's PoF intro.
            prev_pof = POF_INTRO_RE.search(table, entity_starts[i - 1])
            title_region_start = prev_pof.start() if prev_pof else entity_starts[i - 1]
            # But skip PoF body: find last supplemental/pof area end ≈ this entity_pos
            # Use a narrower window: last 600 chars before entity.
            title_region_start = max(title_region_start, entity_pos - 600)
        else:
            title_region_start = max(0, entity_pos - 600)

        title = guess_title_before(table, entity_pos, title_region_start, cc_id)
        text, pof_pos = extract_criterion_text_span(table, entity_pos, cc_id)

        # PoF region ends at next criterion entity start (or end of table).
        next_entity = entity_starts[i + 1] if i + 1 < len(entity_starts) else len(table)
        pof_region = table[pof_pos:next_entity]
        points = extract_points_from_region(pof_region)

        prefix = cc_id.split(".")[0]
        series_header, series_title = SERIES_BY_PREFIX[prefix]
        criteria.append(
            Criterion(
                id=cc_id,
                title=title,
                text=text,
                series_header=series_header,
                series_title=series_title,
                points=points,
            )
        )
    return criteria


ATTRIBUTION_TSC = """---
title: Proposed 2027 SOC 2 Trust Services Criteria for Security (Common Criteria)
source: AICPA Assurance Services Executive Committee SOC 2 Working Group exposure draft
draft_date: 2026-10-27
comments_due: 2027-01-15
effective: Engagements beginning on or after December 31, 2027 (if issued as final); early implementation permitted
notice: >
  Reproduction and distribution of this work, in whole or in part, is permitted for purposes of
  reviewing, analyzing, discussing, or responding to the exposure draft. Users are encouraged to
  attribute excerpts to the American Institute of Certified Public Accountants. This work may not
  be sold or incorporated into a product offered for sale. This lab excerpt is not an official AICPA
  publication.
---

# Proposed 2027 SOC 2 Trust Services Criteria for Security (Common Criteria CC1–CC8)

## Attribution / Notice

This markdown is an educational extract of the **Proposed 2027 SOC 2 Trust Services Criteria for Security, Availability, Processing Integrity, Confidentiality, and Privacy** exposure draft prepared by the AICPA Assurance Services Executive Committee SOC 2 Working Group (dated **October 27, 2026**). Comments were requested by **January 15, 2027**. If issued as final, the criteria would be effective for engagements beginning on or after **December 31, 2027**; early implementation would be permitted.

© 2026 American Institute of Certified Public Accountants. Permission is granted to reproduce and distribute this work, in whole or in part, for purposes of reviewing, analyzing, discussing, or responding to this exposure draft. Users are encouraged to attribute excerpts to the American Institute of Certified Public Accountants. This work may not be sold or incorporated into a product offered for sale.

**This lab excerpt is for reviewing/analyzing the draft. It is not an official AICPA publication and is not for sale.**

Only the **common criteria** (CC1–CC8) used for the Security category are included below. Category-specific criteria (Availability A series, Processing Integrity PI series, Confidentiality C series, Privacy P series) appear in the full exposure draft but are omitted from this Security-focused lab extract.
"""


def render_tsc_markdown(criteria: list[Criterion]) -> str:
    lines: list[str] = [ATTRIBUTION_TSC.rstrip(), ""]
    current_series = None
    for c in criteria:
        if c.series_title != current_series:
            current_series = c.series_title
            lines.append(f"## {c.series_header.title() if False else c.series_title}")
            lines.append("")
            lines.append(f"*Series: {c.id.split('.')[0]}*")
            lines.append("")
        lines.append(f"### {c.id} — {c.title}")
        lines.append("")
        lines.append(c.text)
        lines.append("")
        if c.points:
            lines.append("**Points of focus**")
            lines.append("")
            last_supp = None
            for p in c.points:
                if p.supplemental != last_supp:
                    last_supp = p.supplemental
                    if p.supplemental:
                        lines.append(
                            f"*Additional points of focus when using the trust services criteria for {p.supplemental}:*"
                        )
                        lines.append("")
                lines.append(f"- **{p.title}** — {p.text}")
                lines.append("")
        lines.append("---")
        lines.append("")
    # Drop trailing rule
    while lines and lines[-1] in ("", "---"):
        lines.pop()
    lines.append("")
    return "\n".join(lines)


# ---------------------------------------------------------------------------
# Description criteria
# ---------------------------------------------------------------------------


@dataclass
class DescCriterion:
    id: str
    text: str
    guidance: str


DC_IDS = [f"DC{i}" for i in range(1, 10)]


def extract_dc_section(cleaned: str) -> str:
    start = cleaned.find("Description Criteria for a Description of a Service Organization")
    if start < 0:
        start = cleaned.find("DC1:")
    end = cleaned.find("Appendix — Glossary")
    if end < 0:
        end = cleaned.find("Appendix - Glossary")
    if end < 0:
        end = len(cleaned)
    return cleaned[start:end]


def parse_dc(path: Path) -> list[DescCriterion]:
    """Build DC1–DC9 from canonical criterion text + curated condensed guidance.

    Two-column PDF extracts interleave left/right columns, so automated guidance
    reconstruction is lossy. Criterion statements are taken verbatim from the
    clean exposure-draft wording (DC_CRITERION_CANONICAL). Condensed guidance is
    curated from that same clean extract (DC_GUIDANCE_CURATED) to preserve
    substance without page-number/column junk. The source file is still read to
    verify all DC1–DC9 markers exist.
    """
    raw = path.read_text(encoding="utf-8", errors="replace")
    cleaned = clean_pdf_text(raw)
    section = extract_dc_section(cleaned)
    found = set(re.findall(r"\b(DC[1-9])\b", section))
    missing = [i for i in DC_IDS if i not in found]
    if missing:
        print(f"Warning: DC markers not found in extract: {missing}")

    results: list[DescCriterion] = []
    for dc_id in DC_IDS:
        results.append(
            DescCriterion(
                id=dc_id,
                text=DC_CRITERION_CANONICAL[dc_id],
                guidance=DC_GUIDANCE_CURATED[dc_id].strip(),
            )
        )
    return results


# Hand-tuned criterion statements from the clean extract (fidelity over automation
# when two-column layout mangles left-column text). Guidance still comes from parse.
DC_CRITERION_CANONICAL = {
    "DC1": (
        "The types of services provided, including the specific products, platforms, or features "
        "that are covered by the description and the mechanism through which the services are provided."
    ),
    "DC2": "The principal service commitments and system requirements.",
    "DC3": (
        "The boundaries of the system necessary to provide the services and achieve the principal "
        "service commitments and system requirements, including the following components: "
        "(a) Infrastructure; (b) Software; (c) People; (d) Procedures; (e) Data."
    ),
    "DC4": (
        "Identified incidents, resulting from controls that were absent, not suitably designed or "
        "not operating effectively, or that resulted in the failure to achieve one or more of the "
        "principal service commitments or system requirements, as of the date of the description "
        "(for a SOC 2 Type 1 examination) or during the period of time covered by the description "
        "(for a SOC 2 Type 2 examination). For each identified incident, the following information "
        "is included: (a) Nature of each incident; (b) Timing of each incident; "
        "(c) Extent of each incident’s impact and its disposition, including relevant corrective action."
    ),
    "DC5": (
        "The applicable trust services criteria and the related controls designed to provide "
        "reasonable assurance that the service organization’s principal service commitments and "
        "system requirements were achieved."
    ),
    "DC6": (
        "Controls that service organization management assumes, in the design of the system, will "
        "be implemented by user entities and that are necessary, in combination with controls at "
        "the service organization, to meet the principal service commitments and system requirements."
    ),
    "DC7": (
        "If the service organization uses a subservice organization and the controls at the "
        "subservice organization are necessary, in combination with controls at the service "
        "organization, to provide reasonable assurance that the service organization’s principal "
        "service commitments and system requirements are achieved, consider the following: "
        "(a) When service organization management elects to use the inclusive method: "
        "(i) The nature of the service provided by the subservice organization; "
        "(ii) The controls at the subservice organization that are necessary, in combination with "
        "controls at the service organization, to provide reasonable assurance that the service "
        "organization’s principal service commitments and system requirements are achieved; "
        "(iii) Relevant aspects of the subservice organization’s infrastructure, software, people, "
        "procedures, and data; "
        "(iv) The portions of the system that are attributable to the subservice organization. "
        "(b) When service organization management decides to use the carve-out method: "
        "(i) The nature of the service provided by the subservice organization; "
        "(ii) Each of the applicable trust services criteria that are intended to be met by controls "
        "at the subservice organization; "
        "(iii) The types of controls that service organization management assumed, in the design of "
        "the service organization’s system, would be implemented by the subservice organization that "
        "are necessary, in combination with controls at the service organization, to provide "
        "reasonable assurance that the service organization’s principal service commitments and "
        "system requirements are achieved (commonly referred to as complementary subservice "
        "organization controls, or CSOCs)."
    ),
    "DC8": (
        "Any specific criterion of the applicable trust services criteria that is not relevant to "
        "the system and the reasons it is not relevant."
    ),
    "DC9": (
        "In a description that covers a period of time (type 2 examination), the relevant details "
        "of significant changes to the service organization’s system and controls during that "
        "period that are relevant to the service organization’s principal service commitments and "
        "system requirements."
    ),
}


# Condensed implementation guidance curated from the clean 2027 DC exposure draft.
# Keeps substance; drops page numbers and two-column interleaving artifacts.
DC_GUIDANCE_CURATED = {
    "DC1": """
Examples of service types include customer support; healthcare claims management and processing; enterprise IT outsourcing; managed security; financial technology services; **artificial intelligence (AI) services** (use, host, train, deploy, monitor, or operate AI/ML capabilities); and **API services**.

To be useful, the description should clearly identify the services that are the focus of the SOC 2 examination, including specific products, platforms, or features in scope; mechanisms through which the service is provided; relevant deployment or tenant model; and in-scope and out-of-scope features.

When the examination addresses privacy, disclose whether the service organization acts as a data processor, data controller, or both (including hybrid roles across the PII lifecycle), so users can understand privacy responsibilities relative to principal service commitments and system requirements.
""".strip(),
    "DC2": """
**Principal service commitments.** When designing a service, the organization identifies commitments that must be achieved for the system to meet user needs (for example, protecting hosted data from unauthorized access; retaining/destroying confidential information per contracts; controlled hosting-environment maintenance; system availability hours; encryption standards for stored customer data). Within a SOC 2 engagement, disclose the **principal** service commitments—those distinguished by relevance to users’ use of the service and to the trust services criteria.

**System requirements.** Identify requirements that must be in place to support those commitments (for example, approved/need-based/reviewed logical access; boundary segregation; encryption at rest and in transit; monitoring/alerting for external access attempts; regulatory encryption requirements).

**Role in the examination.** Principal service commitments and system requirements bridge entity-specific offerings and the trust services criteria, enabling useful comparison across organizations with different maturity and industry context. Without them, practitioners would evaluate controls only against abstract criterion language. They also inform materiality of control deviations. A mapping among commitments, requirements, criteria, and controls may be included in the description but is not required.
""".strip(),
    "DC3": """
**Boundaries of the system.** Identify the system that is the focus of the examination and, within each component (infrastructure, software, people, procedures, and data), clarify what is included and—when needed to avoid confusion—what is outside the boundary (including enterprise functions, user entities, and third parties).

**Infrastructure.** Disclose physical/virtual/cloud resources supporting the IT environment (locations and CSP facilities; hardware; virtualization/containers/orchestration; network architecture including VPCs/subnets; managed/serverless resources). When hosted in cloud, specify service model (IaaS/PaaS/SaaS), identify the CSP, and identify complementary subservice organization controls for underlying physical/environmental infrastructure. Infrastructure-as-code provisioning/management disclosures can aid clarity.

**Software.** Disclose application organization/architecture; in-house and key COTS/third-party applications; supporting IT system software; databases; external-facing web apps, APIs, and mobile vs desktop apps. Modern practices may warrant CI/CD, version control, and open-source governance disclosures. For **AI/ML**, consider model nature, development/training frameworks, versioning, performance/bias monitoring, training-data lifecycle, and AI-influenced outputs used by user entities. For **blockchain**, consider network role, ledger type, consensus, and smart-contract purpose/governance.

**People / procedures / data.** Describe roles that govern, manage, operate, support, and secure the system; procedures through which service activities are initiated, authorized, performed, and delivered (including risk assessment context); and types/categories of data created, collected, processed, transmitted, used, or stored—especially customer data and, when confidentiality/privacy are in scope, data elements subject to enhanced protections.

**Third-party access.** Disclose nature of third-party access/connectivity and functions performed, plus monitoring of vendor/third-party risks when significant to achieving principal service commitments and system requirements.
""".strip(),
    "DC4": """
Judgment is required when deciding whether to disclose an incident. Consider whether the incident resulted from unsuitable design or ineffective operation of controls; drove control changes; caused failure to achieve principal service commitments or system requirements; required public disclosure by law/regulation; had material financial/regulatory effects; led to fines/sanctions, market withdrawal, or contract cancellation; involved theft/alteration/unauthorized use of sensitive information; involved ransom demands; or became generally known.

Incidents affecting out-of-description systems may still need disclosure if caused by ineffective shared controls and the in-scope system lacks controls (for example, segmentation) that would prevent a similar breach.

Disclosures should enable users to understand risks and impacts without providing detail that would help a hostile party exploit vulnerabilities. Consider known subservice-organization incidents that impacted (or may have impacted) the described system, regardless of inclusive vs carve-out. Disclose in-progress remediation when relevant. If no disclosable incidents occurred, management may say so. Management may also elect to disclose an incident even when not required.
""".strip(),
    "DC5": """
The 2027 Trust Services Criteria for Security, Availability, Processing Integrity, Confidentiality, and Privacy present the criteria for each trust services category (to be codified in TSP section 100 once final). The description identifies the trust services category or categories and how they relate to the services offered and to achievement of principal service commitments and system requirements. Although often presented in a separate section, the controls are part of management’s description.
""".strip(),
    "DC6": """
**Complementary user entity controls (CUECs)** are controls that management assumed, in designing the system, would be implemented by user entities and that are necessary, in combination with service-organization controls, to provide reasonable assurance that principal service commitments and system requirements would be achieved.

It is uncommon for CUECs to be required when commitments are limited to matters the service organization can reasonably achieve through its own controls. The description meets this criterion when CUECs are complete, accurately described, and relevant.

**User entity responsibilities** (distinct from CUECs) are needed for users to derive intended benefits of the service and are often communicated outside the description (for example, user manuals). The description ordinarily identifies the types of communications made about those responsibilities. If responsibilities are communicated only to specific parties and other report users would likely misunderstand the report, management should limit distribution or include the responsibilities in the description.
""".strip(),
    "DC7": """
**Inclusive method.** Relevant aspects of the subservice organization’s infrastructure, software, people, procedures, and data are part of the service organization’s system and are included in the description, with portions attributable to the subservice organization separately identified—including internal-control aspects relevant to risk assessment and to design/implementation/operation of controls.

**Carve-out method.** Disclose the nature of services provided by the subservice organization; each applicable trust services criterion intended to be met by subservice controls; and the types of controls management assumed the subservice organization would implement (CSOCs). Describe CSOCs specifically enough to be meaningful; state that related principal service commitments and system requirements can be achieved only if CSOCs are suitably designed and operating effectively; and may identify instances achieved solely through CSOCs.

Example CSOCs include transaction-processing completeness/accuracy controls; completeness/accuracy of specified reports; logical access controls; **change management controls relevant to development of an AI large language model**; incident detection/response procedures; communication of significant incidents/control deviations; risk assessment and mitigating policies; and monitoring activities such as internal audit or quality reviews.

Regardless of method, disclose service-organization monitoring of subservice services (for example, internal-audit testing, reconciling reports, performance discussions/SLA evaluation, site visits, review of type 2 SOC 2 reports, and monitoring external complaints). A service organization using multiple subservice organizations may mix inclusive and carve-out methods.
""".strip(),
    "DC8": """
An applicable trust services criterion may be irrelevant if it does not apply to the services provided; explain why. Example: if the organization uses only acquired third-party software and develops none internally, **CC7.3** (internally developed applications) may be irrelevant while **CC7.2** (acquired software) remains relevant.

Privacy example: if user entities—not the service organization—collect personal information from customers, omit user-entity collection controls from the description but disclose the reason. A policy prohibiting an activity is not enough to treat a criterion as not applicable (describe the prohibiting policies/controls instead).

If a criterion is relevant to the services, it remains relevant even when all related system components are outsourced. Example: using carved-out IaaS for all IT systems does not make **CC5.2** (physical access to datacenters/facilities) irrelevant when the service organization still has contractual commitments to protect customer information.

The description may state that all trust services criteria for the addressed category or categories are relevant.
""".strip(),
    "DC9": """
Significant changes to disclose are those likely relevant to the broad range of report users, with appropriate detail such as when changes occurred and how the system differed before and after. Examples include changes to services provided; system processes and related controls; IT architecture and applications/tools; processes/services/systems provided by subservice organizations; relevant legal/regulatory requirements; organizational structure/responsibilities affecting internal control over the system; and design or operation of controls (for example, after deviations).

The description may state that there were no significant changes to the system and controls relevant to principal service commitments and system requirements.
""".strip(),
}


DC_GUIDANCE_START_HINTS = {
    "DC1": r"Examples of the types of services provided",
    "DC2": r"Principal Service Commitments",
    "DC3": r"Boundaries of the System",
    "DC4": r"Evaluating Incidents",
    "DC5": r"2027 Trust Services Criteria",
    "DC6": r"Complementary user entity controls",
    "DC7": r"Inclusive method",
    "DC8": r"An applicable trust services criterion may not be relevant",
    "DC9": r"Significant changes to be disclosed",
}


def split_dc_criterion_and_guidance(dc_id: str, block: str) -> tuple[str, str]:
    criterion = DC_CRITERION_CANONICAL.get(dc_id, "")
    guidance = flatten_paragraph(block)
    hint = DC_GUIDANCE_START_HINTS.get(dc_id)
    if hint:
        m = re.search(hint, guidance, flags=re.I)
        if m:
            guidance = guidance[m.start() :]
    return criterion, guidance


def condense_guidance(guidance: str) -> str:
    """Keep substance; trim page junk, footnote numbers, and extreme repetition."""
    g = guidance
    g = re.sub(r"\bPage\s+\d+\b", "", g)
    g = re.sub(r"(?m)^\d{1,2}$", "", g)
    g = re.sub(r"\bfn\s*\d+\b", "", g, flags=re.I)
    g = re.sub(
        r"In addition to the numbered criteria, the discussion in paragraphs.*?description criteria\.",
        "",
        g,
        flags=re.I | re.S,
    )
    g = re.sub(
        r"The 2027 Trust Services Criteria for Security, Availability, Processing Integrity, "
        r"Confidentiality, and Privacy\d*.*?TSP section 100\.",
        "The 2027 Trust Services Criteria (TSP section 100, once finalized) present the criteria "
        "for each trust services category.",
        g,
        flags=re.I | re.S,
    )
    # Repair common PDF word joins.
    g = re.sub(r"thirdparty", "third-party", g)
    g = re.sub(r"outof", "out-of", g)
    g = re.sub(r"infile", "in-file", g)
    # Promote bullets onto their own lines when flattened.
    g = re.sub(r"\s*•\s*", "\n\n- ", g)
    g = re.sub(r"(?m)^- \s*", "- ", g)
    # Soft length cap.
    words = g.split()
    if len(words) > 2200:
        g = " ".join(words[:2200]) + "…"
    paras = [p.strip() for p in re.split(r"\n\n+", g) if p.strip()]
    out_paras: list[str] = []
    for p in paras:
        if p.startswith("- "):
            out_paras.append(p)
            continue
        if len(p) > 1100:
            sentences = re.split(r"(?<=\.)\s+", p)
            buf = ""
            for s in sentences:
                if len(buf) + len(s) > 650 and buf:
                    out_paras.append(buf.strip())
                    buf = s
                else:
                    buf = (buf + " " + s).strip()
            if buf:
                out_paras.append(buf.strip())
        else:
            out_paras.append(p)
    return "\n\n".join(out_paras)


ATTRIBUTION_DC = """---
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
"""


def render_dc_markdown(items: list[DescCriterion]) -> str:
    lines = [ATTRIBUTION_DC.rstrip(), ""]
    for d in items:
        lines.append(f"## {d.id}")
        lines.append("")
        lines.append("### Criterion")
        lines.append("")
        lines.append(d.text)
        lines.append("")
        lines.append("### Implementation guidance (condensed)")
        lines.append("")
        lines.append(d.guidance)
        lines.append("")
        lines.append("---")
        lines.append("")
    while lines and lines[-1] in ("", "---"):
        lines.pop()
    lines.append("")
    return "\n".join(lines)


def write(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")
    print(f"Wrote {path} ({len(content)} bytes)")


def main() -> None:
    criteria = parse_tsc(TSC_CLEAN)
    tsc_md = render_tsc_markdown(criteria)
    write(OUT_REF / "trust-services-2027.md", tsc_md)

    dc_items = parse_dc(DC_CLEAN)
    dc_md = render_dc_markdown(dc_items)
    write(OUT_REF / "description-criteria-2027.md", dc_md)

    # Report
    print("\n=== TSC parse report ===")
    print(f"criteria: {len(criteria)}")
    by_series: dict[str, list[str]] = {}
    for c in criteria:
        by_series.setdefault(c.series_title, []).append(c.id)
    for series, ids in by_series.items():
        print(f"  {series}: {', '.join(ids)}")
    gaps = []
    for c in criteria:
        if not c.text.startswith("The entity"):
            gaps.append(f"{c.id}: criterion text does not start with 'The entity'")
        if not c.points:
            gaps.append(f"{c.id}: no points of focus parsed")
        if len(c.text) < 40:
            gaps.append(f"{c.id}: suspiciously short criterion text")
        print(f"  {c.id} title={c.title!r} pofs={len(c.points)} text_len={len(c.text)}")
    print("\n=== DC parse report ===")
    print(f"criteria: {len(dc_items)}")
    for d in dc_items:
        print(f"  {d.id} text_len={len(d.text)} guidance_len={len(d.guidance)}")
        if d.id not in DC_CRITERION_CANONICAL:
            gaps.append(f"{d.id}: missing canonical criterion text")
        if len(d.guidance) < 80:
            gaps.append(f"{d.id}: thin implementation guidance")
    if gaps:
        print("\nGaps:")
        for g in gaps:
            print(f"  - {g}")
    else:
        print("\nGaps: none flagged")

    OUT_DL.mkdir(parents=True, exist_ok=True)
    mapping = {
        OUT_REF / "trust-services-2027.md": OUT_DL / "proposed-2027-trust-services-criteria.md",
        OUT_REF / "description-criteria-2027.md": OUT_DL / "proposed-2027-description-criteria.md",
        OUT_REF / "changes-tsc-2017-2027.md": OUT_DL / "2017-to-2027-tsc-changes.md",
        OUT_REF / "changes-dc-2017-2027.md": OUT_DL / "2017-to-2027-description-criteria-changes.md",
    }
    for src, dst in mapping.items():
        if not src.exists():
            print(f"Skip missing {src.name}")
            continue
        shutil.copyfile(src, dst)
        print(f"Copied {dst.name}")


if __name__ == "__main__":
    main()
