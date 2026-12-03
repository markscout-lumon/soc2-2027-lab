# Access Control Policy

**Owner:** Identity Lead  
**Reviewed:** 2028-01-15

## Purpose

Establish requirements for authenticating and authorizing workforce users, service accounts, and the praeparo.ai agent when accessing Praeparo systems and customer engagement evidence sources.

## Requirements

1. Workforce users authenticate through Okta SSO with phishing-resistant MFA where supported.
2. Production AWS access uses IAM Identity Center permission sets; standing admin is prohibited.
3. Agent connectors receive per-engagement, time-bounded, least-privilege credentials via the MCP gateway.
4. Agent identities cannot merge pull requests; human approval is required.
5. Access reviews covering users and service accounts run at least quarterly.
