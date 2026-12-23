# Runbook Search Live

Find a published procedure that explicitly covers the installed firmware.

[Download the ServiceNow update set](https://github.com/leeonpassi/sn-runbook-search/releases/download/live-v1.0.0/x_snc_wf_runbook.xml) · [SHA-256](https://github.com/leeonpassi/sn-runbook-search/releases/download/live-v1.0.0/SHA256SUMS)

## Install in a development instance

1. Use a separate development instance. The tested release is Australia. Check that scope `x_snc_wf_runbook` is unused and that your instance permits a scoped custom table, a UI page and Scripted REST. Check custom table entitlement with the platform owner.
2. As admin, open **System Update Sets → Retrieved Update Sets → Import Update Set from XML**. Choose **x_snc_wf_runbook.xml**. Use the raw XML file.
3. Select **Runbook Search Live** and preview it. Expect 28 customer updates. Inspect every conflict and missing dependency. Stop if any are unresolved. Commit the clean preview and check its completion log.
4. Grant **x_snc_wf_runbook.operator** to a test operator. Reopen the session, then choose **All → Runbook Search → Live workspace** or open `/x_snc_wf_runbook_live.do`.
5. Confirm the user can access the necessary source records. The app does not grant source permissions. Test a separate user without the operator role before wider use.

## Run the workflow

**Prerequisites** — A readable, active, published knowledge article with a distinct firmware token in the title.

Enter a title phrase and the exact version token. A matching title produces up to five KB citations. Search with an absent version to see the no-match path. Matching is title-based.

Select **Run assessment**. The scoped server evaluates the submitted evidence and inserts a pending decision in `x_snc_wf_runbook_case`. Inspect the findings, enter a rationale and select **Acknowledge** or **Escalate**. Reload and reopen the decision under **My recent decisions**. The last 20 decisions are available to their creator. Reviewed decisions cannot be reviewed again through the app.

## Boundaries

The installed page uses ServiceNow AIUX components in a Now SDK UI Page. The same-origin Scripted REST endpoint is `POST /api/x_snc_wf_runbook/workflow/case`. All decisions run on the instance. No local model, Docker, external credentials or preloaded responses are needed. External exports, where required, are supplied by the operator. No automatic third-party synchronization is included.

The disposition changes the scoped decision record only. Escalation records an exception for follow-up. It does not notify people, approve releases or change business records. Use authorized de-identified inputs. References, findings, account ownership and review notes persist on the instance. Apply local retention and access rules.

## Verification and removal

The downloadable XML was imported, previewed and committed in an Australia development instance. The authenticated admin browser test created a decision, acknowledged it, reloaded the saved review and verified a repeat review returned HTTP 409. This is a development test. Non-admin access and other release families require local validation.

For removal, preserve required review evidence, remove role assignments and inspect the committed set's backout preview for dependent changes or possible data loss. Stop if later work depends on the scope.

## Build from source

From this directory, use Node.js 22+, npm, Python 3.10+ and access to the declared ServiceNow packages. Run `npm install`, `npm run build` and `python3 package.py`. The packager keeps runtime records and excludes source maps and builder-only artifacts. Rebuilding generates a new candidate that needs its own import test. See [ServiceNow update set guidance](https://www.servicenow.com/docs/r/application-development/system-update-sets/t_CommitAnUpdateSet.html).
