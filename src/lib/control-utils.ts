import type { Control } from "./schema";

export function evidenceKindsForControl(control: Control): string[] {
  const kinds = new Set(control.evidence.map((item) => item.kind));
  if (control.terraform) kinds.add("terraform");
  if (control.policyAsCode) kinds.add("policy-as-code");
  if (control.rego) kinds.add("rego");
  return [...kinds].sort();
}
