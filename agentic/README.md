# Runbook Search · Now Assist

**Field technician** — A technician is preparing for a visit. Choose a work order and compare the equipment with published procedure titles. Ask which procedure to inspect first.

[Download the update set](https://github.com/leeonpassi/sn-runbook-search/releases/download/agentic-v2.0.0/x_snc_ai_runbook.xml) · [SHA-256](https://github.com/leeonpassi/sn-runbook-search/releases/download/agentic-v2.0.0/SHA256SUMS)

## Install in a development instance

- Tested on Australia. Requires AI Agent Studio, AI Agent Orchestrator, configured Now Assist model access and the relevant business application. Confirm entitlement for generative AI and a custom table. Agent runs may consume model capacity.
- Active field service work orders and published articles must already be available. Source tables are `wm_task, kb_knowledge`. No sample rows are installed. No manual upload or local service is needed.
- Confirm `x_snc_ai_runbook` is unused. This is an independent app and can coexist with the older version. Existing data is not migrated.
- As an administrator open **System Update Sets → Retrieved Update Sets → Import Update Set from XML**. Upload **x_snc_ai_runbook.xml** and preview **Runbook Search AI**. Expect 46 updates. Inspect the agent, tools, ACLs and workflow, resolve preview issues, then commit.
- Assign `x_snc_ai_runbook.operator` to an authorized test user. Ensure source access, agent runtime permissions and any required cross-scope grants are available. Start a fresh session.

## Walkthrough

1. Open **All → Runbook Search AI → Agent workspace** or `/x_snc_ai_runbook_assist.do`. Select a live record and verify the evidence against the source.
2. Request the briefing. The scoped service re-reads the worklist with GlideRecordSecure, captures the selected evidence and starts a native agentic workflow. The specialist inspects the snapshot and saves a recommendation through separate script tools.
3. Read the generated advice against the source. The app does not verify equipment compatibility. Follow approved safety procedures.
4. Use the save action to mark the briefing accepted. The app stores the snapshot, recommendation and operator disposition in `x_snc_ai_runbook_case`. The operator remains responsible for follow-up. The source record is unchanged.

## Validation and data handling

The release test used an authenticated administrator, checked both successful tool executions, a completed execution plan with generative AI usage and a persisted acceptance. Validate non-admin access and the configured model in your environment. Only select records approved for processing. Selected fields and excerpts can reach the model and execution logs. Apply your retention controls to both.

If the list is empty, confirm source records and read access. For a delayed briefing inspect AI Agent Studio execution details and the corresponding execution plan. A submitted request alone does not mean the agent finished. Never substitute a fixed answer.

## Development

From this directory run `npm install`, `npm run build` and `python3 package.py` with Node.js 22+, Python 3.10+ and the declared SDK dependencies. AIUX components run inside a scoped UI Page. The scoped API is `/api/x_snc_ai_runbook/workflow/case`. Test any rebuilt XML in an isolated instance before distribution.

For removal disable the workflow, preserve required audit history, remove role assignments and inspect the committed set’s backout preview. Stop if later records depend on the application.
