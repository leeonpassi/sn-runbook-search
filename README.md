# Runbook Search · Now Assist

**Field technician** — A technician is preparing for a visit. Choose a work order and compare the equipment with published procedure titles. Ask which procedure to inspect first.

[Download the update set](https://github.com/leeonpassi/sn-runbook-search/releases/download/agentic-v2.0.0/x_snc_ai_runbook.xml) · [SHA-256](https://github.com/leeonpassi/sn-runbook-search/releases/download/agentic-v2.0.0/SHA256SUMS)

## Your workflow

Open **Runbook Search AI → Agent workspace**. Identify which published procedure best fits this work order and cite the supporting article number. Flag missing compatibility evidence. The native AI agent reads evidence from ServiceNow and stores a briefing for human review.

[Install and run](agentic/README.md) · [Agent and tools](agentic/src/fluent/workflow.now.ts) · [Workspace](agentic/src/client/page.js)

**Required data** — Active field service work orders and published articles. The latest update set uses its own scope and replaces the manual assessment experience for new installations. Earlier versions remain separate.
