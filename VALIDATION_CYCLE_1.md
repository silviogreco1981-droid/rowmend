# RowMend — Validation cycle 1
Date: 2026-12-28
Budget: €0
Status: research and pipeline review completed; no external contacts, publications, merge or deploy performed.

## Decision question
Does RowMend solve a repeatable ERP/CRM data-control problem that is materially more valuable than one-off cleaning or AI-generated scripts?

## Evidence checked
- Gmail: 11 first-contact emails sent on 2026-12-27 (4 in wave 1, 7 in wave 2). Inbox search on 2026-12-28 found no replies from the 11 recipient domains. This is too early to infer rejection, especially over the holiday period.
- Tally: Founding Workflow Pilot form (eq47KQ) has 0 submissions; feedback form (QKbBZp) has 0 submissions. The 30-day insight call returned zero metrics; Tally did not return visits/submissions/dimensions for this period on the current plan. Do not treat this as a reliable site-traffic count.
- GitHub issue #59 remains open with 0 comments. No real recurring workflow has yet been submitted through that channel.
- PR #67 (source-to-target mapping) is merged into main. PR #68 (homepage pilot CTA) is open, not merged; Netlify posted a successful Deploy Preview for commit 90d91cf at https://deploy-preview-68--rowmend.netlify.app. Production was not changed.
- PR #65 (advanced reusable transforms) remains open and currently reports mergeable=false. Its latest PR workflow run for head 457b62f succeeded (run 36287665762). The mergeability issue therefore needs separate investigation; do not merge until the branch is reconciled with current main and checks are re-run.
- Netlify support confirmed on 2026-12-27 that there is no independent-developer discount/coupon. Open Source plan eligibility requires a non-commercial open-source project, an OSI-approved or Creative Commons licence, a Code of Conduct and a Netlify link. That conflicts with the current commercial pilot goal unless the project intentionally changes its licensing/commercial model; do not apply or change licensing.

## Market signal — problem plausibility, not willingness to pay
Public service pages explicitly describe repeated migration validation, staging, de-duplication, trial runs and reconciliation:
- STW Services, Pune: CRM-to-Dynamics 365 migration with staging, mapping documents, trial runs and reconciliation. https://www.stw-services.com/crm-to-dynamics-365-migration/
- DX8: Odoo migration services explicitly mention auditing duplicates, formatting inconsistencies, missing mandatory fields and orphaned records before migration. https://dx8.in/odoo-migration/
- Zehntech: Odoo migration services distinguish static master data from dynamic relational data. https://www.zehntech.com/erp-crm/odoo-services/odoo-migration-services/
These pages confirm the category of work exists; they do not prove these firms need RowMend or will pay for it.

## New qualified lead candidates (research only; no contact sent)
1. STW Services — Pune; CRM/Dynamics 365 migration; support@stw-services.com. Strongest fit because the public service description explicitly mentions staging, trial runs and reconciliation. Sources: https://www.stw-services.com/crm-to-dynamics-365-migration/ and https://www.stw-services.com/contact-us/
2. DX8 Technologies — India; Odoo migrations, including data audit and pre-migration cleansing; info@dx8.in. Sources: https://dx8.in/odoo-migration/ and https://dx8.in/contact/
3. Zehntech — Indore; Odoo implementation/migration/integration; hello@zehntech.com. Source: https://www.zehntech.com/erp-crm/odoo-services/odoo-migration-services/ and https://www.zehntech.com/contact-us/
Avoid contacting them during the holiday period. Recheck duplicate status and timing before any outreach; no email is authorized by this record.

## Demonstration scenario to implement and measure
Scenario: recurring customer/vendor master import into an ERP target.
- Source delivery A: 8 rows, fields supplier_code, legal_name, vat_number, email, country, payment_terms.
- Target extract A: 7 rows, fields vendor_id, company_name, tax_id, contact_email, country_code, terms_code.
- Intentionally include: one duplicate supplier key; one missing tax ID; one malformed email; one unsupported payment term; one changed VAT ID; one source row absent from target; one target-only row.
- Run 1: profile, map source-to-target fields, define contract, validate, compare source/target and save the Local Project/baseline.
- Run 2: change one column name, introduce one new invalid term and alter one existing supplier's email; compare with the baseline and record drift.
- Success criteria: deterministic re-run using the same saved configuration; all planted defects surfaced or explicitly documented as unsupported; no silent key collision; source/target changes distinguishable from ordinary cleanup; no source rows uploaded.
- Measurements to capture: planted defects vs detected defects, false positives, manual mapping overrides, number of setup steps repeated, elapsed operator time, and residual work after export.
- Current status: scenario specified, not yet executed in the browser product. Do not claim test results until run against the actual app.

## Commercial economics guardrail
At €59 / €119 one-off, a hands-on pilot that includes discovery, workflow design, configuration, testing and handover can quickly become uneconomic. Until actual delivery time is measured, cap the first proposed scope to one file pair, one repeatable workflow, one agreed contract and one handover; record all delivery/support time. If delivery exceeds 2 hours at €59 or 4 hours at €119, flag pricing/scope as unsustainable rather than silently absorbing work. These are internal guardrails for testing, not published promises.

## Cycle 1 conclusions
- No evidence of paid demand yet: 0 pilot submissions, 0 verified replies, 0 paid pilots.
- The problem category is plausible and clearly present in migration-provider messaging, but RowMend's differentiated value and willingness to pay remain unvalidated.
- The highest-value next action is to execute the repeatable master-data scenario in RowMend, then use a concrete before/after result to qualify conversations. Avoid feature expansion and avoid AI feature work until prospects identify a specific gap.

## Next priorities
1. Execute and measure the synthetic customer/vendor master scenario against the actual RowMend workflow, including a second run and source-target reconciliation.
2. Investigate PR #65 mergeability conflict with main; rebase/update on a separate branch and rerun checks before proposing any merge.
3. After the holiday restart, review replies and only then consider a small, personalized follow-up wave; no sends without explicit authorization.
