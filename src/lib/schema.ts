import { z } from "zod";

export const CriterionSchema = z.object({
  id: z.string(),
  title: z.string(),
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

export const ControlTestSchema = z.object({
  procedure: z.string(),
  sampleSize: z.string(),
  evidenceIds: z.array(z.string()),
  conclusion: z.string(),
  result: z.enum(["pass", "deviation"]),
  deviation: z.string().optional(),
});

export const ControlSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  owner: z.string(),
  frequency: z.string(),
  type: z.enum(["preventive", "detective"]),
  status: z.enum(["operating", "designed", "gap"]),
  maps: z.object({
    soc2: z.array(z.string()),
  }),
  tests: z.array(ControlTestSchema).optional(),
});

export const EvidenceSchema = z.object({
  id: z.string(),
  title: z.string(),
  sourceSystem: z.string(),
  collectedAt: z.string(),
  hash: z.string(),
  kind: z.enum([
    "terraform-plan",
    "github-pr",
    "mcp-log",
    "screenshot",
    "config",
    "policy",
  ]),
  summary: z.string(),
  body: z.string(),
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

export const PolicyMetaSchema = z.object({
  id: z.string(),
  title: z.string(),
  owner: z.string(),
  reviewedAt: z.string(),
  path: z.string(),
});

export const RegoMetaSchema = z.object({
  id: z.string(),
  title: z.string(),
  controlIds: z.array(z.string()),
  path: z.string(),
  lastPr: z.string(),
});

export const AgentEventSchema = z.object({
  id: z.string(),
  at: z.string(),
  actor: z.string(),
  action: z.string(),
  detail: z.string(),
  relatedControlIds: z.array(z.string()).optional(),
});

export const IntegrationSchema = z.object({
  id: z.string(),
  name: z.string(),
  status: z.enum(["connected", "degraded", "disconnected"]),
  scope: z.string(),
  auth: z.string(),
  lastSync: z.string(),
});

export type Criterion = z.infer<typeof CriterionSchema>;
export type CriteriaCategory = z.infer<typeof CriteriaCategorySchema>;
export type CriteriaFile = z.infer<typeof CriteriaFileSchema>;
export type Control = z.infer<typeof ControlSchema>;
export type Evidence = z.infer<typeof EvidenceSchema>;
export type Company = z.infer<typeof CompanySchema>;
export type ReportSection = z.infer<typeof ReportSectionSchema>;
export type PolicyMeta = z.infer<typeof PolicyMetaSchema>;
export type RegoMeta = z.infer<typeof RegoMetaSchema>;
export type AgentEvent = z.infer<typeof AgentEventSchema>;
export type Integration = z.infer<typeof IntegrationSchema>;
