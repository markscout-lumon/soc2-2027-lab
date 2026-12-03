# Incident Response Policy

**Owner:** Head of Security  
**Reviewed:** 2028-01-20

## Purpose

Define how Praeparo detects, triages, contains, and learns from security incidents, including agent-specific events such as prompt injection or unauthorized tool use.

## Requirements

1. Security logging account retains CloudTrail, GuardDuty, and agent telemetry.
2. Sev definitions include agent misuse and evidence integrity failures.
3. On-call acknowledges Sev-1 within 15 minutes; customer-impacting events follow the disclosure runbook.
4. Tabletop exercises run at least annually and include an agent prompt-injection scenario.
