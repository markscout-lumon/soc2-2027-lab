import { z } from "zod";

export const CriterionSchema = z.object({
  id: z.string(),
  title: z.string(),
  summary: z.string(),
  series: z.string(),
  seriesTitle: z.string(),
  categoryId: z.string(),
  categoryLabel: z.string(),
});

export const CriteriaSeriesSchema = z.object({
  id: z.string(),
  title: z.string(),
  criteria: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      summary: z.string(),
    }),
  ),
});

export const CriteriaCategorySchema = z.object({
  id: z.string(),
  label: z.string(),
  blurb: z.string(),
  series: z.array(CriteriaSeriesSchema),
});

export const CriteriaFileSchema = z.object({
  framework: z.literal("soc2-2027-proposed"),
  disclaimer: z.string(),
  categories: z.array(CriteriaCategorySchema),
});

export const ControlArtifactKindSchema = z.enum([
  "document",
  "terraform",
  "rego",
  "policy-as-code",
  "config-snippet",
  "screenshot",
  "mcp-log",
]);

export const ControlArtifactSchema = z.object({
  kind: ControlArtifactKindSchema,
  title: z.string(),
  summary: z.string(),
  /** Inline body (markdown/text/code). Prefer this for lab demos. */
  body: z.string().optional(),
  /** Relative path inside the control folder, e.g. evidence/ack.md */
  path: z.string().optional(),
});

export const ControlSchema = z.object({
  /** NIST SP 800-53 Rev. 5 control ID (e.g. PL-4, AT-2). */
  id: z.string(),
  title: z.string(),
  /** Control language / statement used in the lab. */
  language: z.string(),
  owner: z.string(),
  frequency: z.string(),
  type: z.enum(["preventive", "detective"]),
  status: z.enum(["operating", "designed", "gap"]),
  /** NIST family code (e.g. PL, AT). Derived from id when omitted. */
  nistFamily: z.string().optional(),
  labels: z.array(z.string()).default([]),
  maps: z.object({
    soc2: z.array(z.string()),
  }),
  /** Auditor test procedure applied to this control. */
  auditorTest: z.string().optional(),
  evidence: z.array(ControlArtifactSchema).default([]),
  /** Preventive policy-as-code (e.g. OPA/Conftest policy). */
  policyAsCode: z.string().optional(),
  /** Rego (or similar) that tests the preventive policy. */
  rego: z.string().optional(),
  /** Terraform / IaC module snippet for technical controls. */
  terraform: z.string().optional(),
});

export const CompanySchema = z.object({
  name: z.string(),
  legalName: z.string(),
  product: z.string(),
  examination: z.object({
    type: z.string(),
    category: z.string(),
    criteriaVersion: z.string(),
    periodStart: z.string(),
    periodEnd: z.string(),
    reportDate: z.string(),
    serviceAuditor: z.string(),
  }),
  architecture: z.object({
    summary: z.string(),
    accounts: z.array(z.string()),
    components: z.array(z.string()),
    subserviceOrgs: z.array(
      z.object({ name: z.string(), method: z.string(), services: z.string() }),
    ),
  }),
});

export const ReportSectionSchema = z.object({
  id: z.string(),
  title: z.string(),
  body: z.string(),
});

export type Criterion = z.infer<typeof CriterionSchema>;
export type CriteriaCategory = z.infer<typeof CriteriaCategorySchema>;
export type CriteriaFile = z.infer<typeof CriteriaFileSchema>;
export type Control = z.infer<typeof ControlSchema>;
export type ControlArtifact = z.infer<typeof ControlArtifactSchema>;
export type ControlArtifactKind = z.infer<typeof ControlArtifactKindSchema>;
export type Company = z.infer<typeof CompanySchema>;
export type ReportSection = z.infer<typeof ReportSectionSchema>;
