# RowMend — Zero-cost go-to-market plan

Status: working commercial plan for the current 0.9 validation release.
Constraint: no paid ads, subscriptions, new SaaS tools, paid hosting upgrades, or new external services. Do not trigger a production deploy as part of this plan.

## 1. What is being sold now

RowMend is a local-first browser-based data workflow runner for recurring CSV/Excel handoffs. It profiles, cleans, checks data contracts, validates import files, prepares SQL, compares source and target datasets, and compares repeat runs for data drift. Source files are processed in the visitor's browser; no RowMend application account or backend is required for the current free product.

The current paid offer is not a self-serve SaaS subscription. It is the **Founding Workflow Pilot**, a one-time, scoped setup service:
- Standard: €59 one-time — one recurring workflow configured as a Local Project, relevant profiling/cleanup rules, data contract, import profile, first baseline, short handoff and one reasonable adjustment.
- Extended: €119 one-time — Standard plus up to two related input variants or a source/target reconciliation flow, documented handoff and one follow-up adjustment.

This is the first revenue path while the product validates repeat usage. Do not imply that payment checkout, subscriptions, cloud sync, team accounts, scheduled automation or hosted data processing already exist.

## 2. Best initial customer

Primary: independent ERP/CRM/database implementation consultants and small system integrators who repeatedly receive customer, supplier, product or transaction files and prepare them for imports/migrations.

Secondary: data engineers, DBAs, BI consultants and small operations/data teams with recurring file handoffs.

Avoid broad consumer targeting and student traffic. The buyer has recurring operational pain, owns delivery quality, and can justify paying to eliminate repeated manual preparation.

## 3. Positioning

Core promise:
**Turn recurring CSV/Excel handoffs into a repeatable, checked workflow — before bad data reaches the ERP, CRM or database.**

Supporting proof:
- profile, clean, contract, validate, output and compare in one flow;
- reusable Local Projects and configurations;
- run-to-run drift signals;
- SQL output excludes invalid rows by default;
- local-first processing: source files stay in the user's browser.

Do not call RowMend an AI data migration platform or promise automatic integrations, cloud scheduling, team collaboration or enterprise governance.

## 4. Funnel already present in the product

Acquisition page → 71-second tutorial → preconfigured demo → workflow use → Founding Pilot page → Tally application.

Existing assets:
- homepage: https://rowmend.netlify.app/
- tutorial: https://rowmend.netlify.app/tutorial/
- demo/projects: https://rowmend.netlify.app/projects/
- pilot offer: https://rowmend.netlify.app/pilot/
- application: https://tally.so/r/eq47KQ
- real-workflow request: https://github.com/silviogreco1981-droid/rowmend/issues/59

Keep the existing funnel; improve distribution and qualified conversion before building more features.

## 5. Zero-cost acquisition sequence

### Track A — India-first technical communities
This follows the existing acquisition decision in issue #63. Use genuinely useful, non-spam contributions in relevant communities such as r/developersIndia and r/dataengineersindia. Lead with a concrete recurring vendor/customer CSV problem and a practical workflow, not a generic product advertisement. Follow each community's self-promotion rules. Never mass-post identical copy.

Suggested post:
"How do you handle vendor/customer CSV files that change every month before ERP/CRM import? I built a small local-first workflow tool after repeatedly seeing the same cleanup, schema and validation steps rebuilt by hand. It profiles, cleans, checks a contract, validates rows and compares repeat deliveries in the browser; source files are not uploaded to an app backend. I'm looking for 3–5 real recurring workflows to test the fit. A description or anonymized sample is enough — please don't share production data. If useful, here's a 71-second walkthrough: [tutorial URL with channel-specific UTM]."

### Track B — direct, highly targeted outreach
Build a small hand-qualified list manually from public company/consultant pages and professional profiles. Target implementation consultants and small ERP/CRM integrators, not generic IT executives. Send individual messages that reference their actual service offering; do not scrape addresses or bulk-mail.

Suggested first contact:
"Hi [Name], I noticed your work around [ERP/CRM implementation/data migration]. I’m validating RowMend, a local-first tool for recurring CSV/Excel imports: it profiles, cleans, checks schemas and validates files before they reach the target system. I’m looking for a handful of consultants with a recurring import workflow to configure as a paid founding pilot (€59/€119 one-time). Would a short description of one recurring file handoff be worth exploring? No production data needed."

### Track C — GitHub and technical search intent
Keep issue #59 open as a real-workflow invitation. Share specific, useful examples in relevant public GitHub discussions only where directly relevant. Use the existing English guides as technical answers, not as link spam.

### Track D — SEO without buying tools
Prioritize the existing intent-led guides:
- messy vendor CSV/Excel imports;
- validate before ERP/database import;
- detect schema drift in recurring files;
- reconcile source and target after migration.
Improve internal links from each guide to the tutorial, demo and pilot. Keep one primary CTA per page.

## 6. UTM convention

Use unique tags for every channel and placement. Examples:
- `utm_source=reddit&utm_medium=community&utm_campaign=founding_pilot_validation&utm_content=india_vendor_csv_problem`
- `utm_source=linkedin&utm_medium=direct_outreach&utm_campaign=founding_pilot_validation&utm_content=erp_consultant`
- `utm_source=github&utm_medium=community&utm_campaign=founding_pilot_validation&utm_content=migration_reconciliation`

Never judge a channel by raw pageviews alone.

## 7. Weekly scorecard

Separate:
1. qualified human visits;
2. tutorial engagement;
3. demo starts/completions;
4. real-file activation (dataset_origin=user_file; this only proves a file was selected);
5. non-demo workflow completions and exports;
6. pilot CTA clicks;
7. completed pilot applications;
8. qualified conversations;
9. paid pilots and delivery effort.

Primary commercial metrics: qualified applications, paid pilots, revenue, time spent delivering each pilot, and referrals/repeat demand.

Do not count demo activity as customer activation. Do not claim an application was submitted unless Tally confirms it.

## 8. 30-day execution plan

Week 1:
- Verify live homepage/tutorial/demo/pilot links and mobile layout.
- Verify that the pilot form is reachable and asks only for enough information to qualify a workflow.
- Establish a baseline in Umami, excluding internal traffic and demo events where appropriate.
- Prepare three channel-specific posts/messages and UTM links.

Week 2:
- Publish one genuinely useful community post where allowed.
- Contact 10 carefully selected ERP/CRM/data consultants individually.
- Respond to every substantive question; invite anonymized workflow descriptions.

Week 3:
- Publish one technical walkthrough focused on a real recurring import failure and how the workflow catches it.
- Contact 10 additional qualified prospects.
- Review which source produces real-file activation and pilot intent, not just clicks.

Week 4:
- Follow up once with engaged prospects.
- Qualify applications against recurrence, pain, input/output format, and measurable time/error reduction.
- Deliver only pilots whose scope fits the published offer; record setup and support time.
- Decide whether to repeat, change message, adjust scope/price, or pause.

## 9. Commercial qualification

A good pilot candidate has:
- a recurring weekly/monthly file handoff;
- repeatable manual cleanup/validation work;
- a clear target (ERP, CRM, database or migration);
- a measurable cost of errors or preparation time;
- permission to describe the workflow without sharing confidential data.

Decline or rescope cases requiring unsupported connectors, cloud processing, large-scale automated scheduling, or guaranteed production database execution.

## 10. Decision gates

Do not build subscription infrastructure yet. The roadmap's Pro gate remains repeat external usage or multiple independent requests for automation, synchronized history, alerts, CLI/CI or team sharing.

First target: 3 qualified pilot applications, then 1–2 paid pilots delivered profitably. These are validation goals, not forecasts.

No paid acquisition until at least one channel shows qualified applications and a pilot converts. No new paid tools. No production deploy without explicit authorization.
