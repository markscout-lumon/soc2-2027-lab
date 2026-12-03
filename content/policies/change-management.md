# Change Management Policy

**Owner:** Platform Engineering  
**Reviewed:** 2028-02-01

## Purpose

Ensure infrastructure, acquired software/model updates, and internally developed software (including Rego policies and agent code) are authorized, reviewed, tested, and approved before production use.

## Requirements

1. Terraform changes require a pull request, plan artifact, and approval before apply.
2. GitHub Actions assumes AWS roles through OIDC; static access keys are forbidden in workflows.
3. Agent and Rego repositories enforce branch protection, required reviews, and automated tests.
4. Model provider and material dependency upgrades are reviewed by AppSec before production rollout.
