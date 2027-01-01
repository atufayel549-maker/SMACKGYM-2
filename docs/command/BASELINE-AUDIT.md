# SMACK COMMAND — baseline route and control audit

Captured 2027-01-01 before implementation. Static source inspection, not a live workflow certification. All 22 departments and 125 distinct manifest routes are retained. No duplicate manifest route strings found. `/admin` falls back to the first manifest view; department roots and the proposed short URLs have no explicit resolution. Dynamic record routes are absent.

Baseline: `npm test` passed 40 tests. These cover domain helpers and creator intake validation, not Command CRUD, uploads or publishing. Local `npx tsc --noEmit` exited 0. Live schema, RLS, browser access, file storage and workflows remain unverified.

## Classification

- P = partially implemented client/server flow, broken server session propagation; no successful live save established.
- D = decorative/static manifest records with generic `adminRecord` drawer. A successful generic write would not update the main screen or perform the named domain operation.
- E = static empty array with generic drawer; not proof of an empty live database.
- All routes currently use one administrator UI gate; per-department staff permissions are not implemented.

## Route-by-route register and existing information architecture

| Department / route | Screen and current UI | Status | Primary action / defects |
|---|---|---|---|
| founder · `/admin/founder/decision-brief` | Decision brief · analytics | D | Create decision; D01, D03, D04, D15–D19 |
| founder · `/admin/founder/action-centre` | Action Centre · queue | D | Create task; D01, D03, D04, D15–D19 |
| founder · `/admin/founder/agenda` | Agenda · calendar | D | Create agenda item; D01, D03, D04, D15–D19 |
| founder · `/admin/founder/reports` | Reports · table | D | Create report; D01, D03, D04, D15–D19 |
| customers · `/admin/customers/overview` | Overview · analytics | E | Monitor the pre-launch funnel; D01, D03, D04, D13, D14 |
| customers · `/admin/customers/waitlist` | Waiting list · table | E | Add waitlist lead; D01, D03, D04, D13, D14 |
| customers · `/admin/customers/verified-leads` | Verified leads · queue | E | Review verification; D01, D03, D04, D13, D14 |
| customers · `/admin/customers/founding-athletes` | Founding Athletes · table | E | Review founding athlete; D01, D03, D04, D13, D14 |
| customers · `/admin/customers/registered-users` | Registered users · table | E | Review account; D01, D03, D04, D13, D14 |
| customers · `/admin/customers/free-users` | Free users · table | E | Review entitlement; D01, D03, D04, D13, D14 |
| customers · `/admin/customers/paid-subscribers` | Paid subscribers · ledger | E | Review subscriber; D01, D03, D04, D13, D14 |
| customers · `/admin/customers/renewals` | Trials & renewals · queue | E | Review renewal; D01, D03, D04, D13, D14 |
| customers · `/admin/customers/cancellations` | Cancellations · table | E | Review cancellation; D01, D03, D04, D13, D14 |
| customers · `/admin/customers/directory` | Directory · table | D | Add demo record; D01, D03, D04, D13, D14 |
| customers · `/admin/customers/lifecycle` | Lifecycle · funnel | D | Save lifecycle insight; D01, D03, D04, D13, D14 |
| customers · `/admin/customers/segments` | Segments · cards | D | Create segment; D01, D03, D04, D13, D14 |
| customers · `/admin/customers/retention` | Retention · analytics | D | Create retention investigation; D01, D03, D04, D13, D14 |
| customers · `/admin/customers/customer-360` | Customer 360 · profile | D | Create follow-up; D01, D03, D04, D13, D14 |
| finance · `/admin/finance/revenue` | Revenue · analytics | D | Create reconciliation task; D01, D03, D04, D15–D19 |
| finance · `/admin/finance/subscriptions` | Subscriptions · table | D | Create subscription case; D01, D03, D04, D15–D19 |
| finance · `/admin/finance/orders` | Orders · ledger | D | Create order case; D01, D03, D04, D15–D19 |
| finance · `/admin/finance/refunds` | Refunds · queue | D | Create refund case; D01, D03, D04, D15–D19 |
| finance · `/admin/finance/payouts` | Payouts · ledger | D | Create payout review; D01, D03, D04, D15–D19 |
| finance · `/admin/finance/reconciliation` | Reconciliation · queue | D | Create reconciliation case; D01, D03, D04, D15–D19 |
| content · `/admin/content/calendar` | Calendar · calendar | D | Create content; D01, D02, D03, D05, D08–D12 |
| content · `/admin/content/content-queue` | Content queue · kanban | D | Create content; D01, D02, D03, D05, D08–D12 |
| content · `/admin/content/media-library` | Media library · media | D | Upload media; D01, D02, D03, D05, D08–D12 |
| content · `/admin/content/exercise-library` | Exercise library · exercise | D | Create exercise; D01, D02, D03, D05, D08–D12 |
| content · `/admin/content/blogs` | Blogs · blog | P | Create blog; D01, D02, D03, D05, D08–D12 |
| content · `/admin/content/publish` | Published · table | P | Create content; D01, D02, D03, D05, D08–D12 |
| content · `/admin/content/create-content` | Create content · create | P | Save draft; D01, D02, D03, D05, D08–D12 |
| courses · `/admin/courses/official-courses` | Official courses · catalog | D | Create course; D01, D03, D04, D15–D19 |
| courses · `/admin/courses/coach-submissions` | Coach submissions · queue | D | Create submission case; D01, D03, D04, D15–D19 |
| courses · `/admin/courses/enrolments` | Enrolments · table | D | Create enrolment case; D01, D03, D04, D15–D19 |
| courses · `/admin/courses/pricing` | Pricing · settings | D | Create offer; D01, D03, D04, D15–D19 |
| courses · `/admin/courses/reviews` | Reviews · queue | D | Create review case; D01, D03, D04, D15–D19 |
| courses · `/admin/courses/refunds` | Refunds · queue | D | Create refund case; D01, D03, D04, D15–D19 |
| community · `/admin/community/groups` | Groups · cards | D | Create group; D01, D03, D04, D15–D19 |
| community · `/admin/community/events` | Events · calendar | D | Create event; D01, D03, D04, D15–D19 |
| community · `/admin/community/challenges` | Challenges · catalog | D | Create challenge; D01, D03, D04, D15–D19 |
| community · `/admin/community/feed-sharing` | Feed & sharing · feed | D | Create moderation case; D01, D03, D04, D15–D19 |
| community · `/admin/community/moderation` | Moderation · queue | D | Create moderation case; D01, D03, D04, D15–D19 |
| community · `/admin/community/prizes` | Prizes · ledger | D | Create prize review; D01, D03, D04, D15–D19 |
| community · `/admin/community/appeals` | Appeals · queue | D | Create appeal case; D01, D03, D04, D15–D19 |
| support · `/admin/support/inbox` | Inbox · inbox | D | New ticket; D01, D03, D04, D15–D19 |
| support · `/admin/support/assigned-to-me` | Assigned to me · inbox | D | New assigned ticket; D01, D03, D04, D15–D19 |
| support · `/admin/support/escalations` | Escalations · queue | D | Create escalation; D01, D03, D04, D15–D19 |
| support · `/admin/support/templates` | Templates · settings | D | Create template; D01, D03, D04, D15–D19 |
| support · `/admin/support/sla-reports` | SLA reports · analytics | D | Create SLA report; D01, D03, D04, D15–D19 |
| marketing · `/admin/marketing/campaigns` | Campaigns · cards | D | Create campaign; D01, D03, D04, D15–D19 |
| marketing · `/admin/marketing/acquisition` | Acquisition · funnel | D | Create acquisition insight; D01, D03, D04, D15–D19 |
| marketing · `/admin/marketing/attribution` | Attribution · analytics | D | Create attribution review; D01, D03, D04, D15–D19 |
| marketing · `/admin/marketing/seo` | SEO · table | D | Create SEO task; D01, D03, D04, D15–D19 |
| marketing · `/admin/marketing/notifications` | Notifications · calendar | D | Create notification; D01, D03, D04, D15–D19 |
| gamification · `/admin/gamification/xp-rules` | XP rules · settings | D | Create XP rule; D01, D03, D04, D15–D19 |
| gamification · `/admin/gamification/leaderboards` | Leaderboards · leaderboard | D | Create ranking case; D01, D03, D04, D15–D19 |
| gamification · `/admin/gamification/badges` | Badges · cards | D | Create badge; D01, D03, D04, D15–D19 |
| gamification · `/admin/gamification/anti-cheat` | Anti-cheat · queue | D | Create integrity case; D01, D03, D04, D15–D19 |
| gamification · `/admin/gamification/reward-ledger` | Reward ledger · ledger | D | Create correction review; D01, D03, D04, D15–D19 |
| partnerships · `/admin/partnerships/applications` | Applications · kanban | P | Create application case; D01, D03, D04, D15–D19 |
| partnerships · `/admin/partnerships/partners` | Partners · table | D | Create partner record; D01, D03, D04, D15–D19 |
| partnerships · `/admin/partnerships/campaigns` | Campaigns · cards | D | Create partner campaign; D01, D03, D04, D15–D19 |
| partnerships · `/admin/partnerships/attribution` | Attribution · analytics | D | Create attribution case; D01, D03, D04, D15–D19 |
| partnerships · `/admin/partnerships/commissions` | Commissions · ledger | D | Create commission review; D01, D03, D04, D15–D19 |
| customer-research · `/admin/customer-research/feedback-themes` | Feedback themes · analytics | D | Create theme; D01, D03, D04, D15–D19 |
| customer-research · `/admin/customer-research/surveys` | Surveys · cards | D | Create survey; D01, D03, D04, D15–D19 |
| customer-research · `/admin/customer-research/interviews` | Interviews · calendar | D | Schedule interview; D01, D03, D04, D15–D19 |
| customer-research · `/admin/customer-research/exit-reasons` | Exit reasons · analytics | D | Create research task; D01, D03, D04, D15–D19 |
| product · `/admin/product/feature-adoption` | Feature adoption · analytics | D | Create product insight; D01, D03, D04, D15–D19 |
| product · `/admin/product/journeys` | Journeys · funnel | D | Create journey analysis; D01, D03, D04, D15–D19 |
| product · `/admin/product/experiments` | Experiments · table | D | Create experiment; D01, D03, D04, D15–D19 |
| product · `/admin/product/roadmap` | Roadmap · kanban | D | Create roadmap item; D01, D03, D04, D15–D19 |
| product · `/admin/product/guardrails` | Guardrails · health | D | Create guardrail case; D01, D03, D04, D15–D19 |
| market · `/admin/market/markets` | Markets · analytics | D | Create market insight; D01, D03, D04, D15–D19 |
| market · `/admin/market/competitor-research` | Competitor research · table | D | Add research record; D01, D03, D04, D15–D19 |
| market · `/admin/market/localisation` | Localisation · settings | D | Create locale task; D01, D03, D04, D15–D19 |
| market · `/admin/market/opportunities` | Opportunities · kanban | D | Create opportunity; D01, D03, D04, D15–D19 |
| performance · `/admin/performance/my-plan` | My Plan · analytics | D | Create review case; D01, D03, D04, D15–D19 |
| performance · `/admin/performance/meals` | Meals · analytics | D | Create quality review; D01, D03, D04, D15–D19 |
| performance · `/admin/performance/recovery` | Recovery · analytics | D | Create review case; D01, D03, D04, D15–D19 |
| performance · `/admin/performance/progress` | Progress · analytics | D | Create measurement review; D01, D03, D04, D15–D19 |
| performance · `/admin/performance/vision-ai` | Vision AI · health | D | Create Vision review; D01, D03, D04, D15–D19 |
| performance · `/admin/performance/decision-log` | Decision log · queue | D | Create decision review; D01, D03, D04, D15–D19 |
| science · `/admin/science/evidence-register` | Evidence register · table | D | Add evidence record; D01, D03, D04, D15–D19 |
| science · `/admin/science/training-rules` | Training rules · settings | D | Create rule draft; D01, D03, D04, D15–D19 |
| science · `/admin/science/safety-review` | Safety review · queue | D | Create safety review; D01, D03, D04, D15–D19 |
| science · `/admin/science/simulation` | Simulation · workflow | D | Create simulation test; D01, D03, D04, D15–D19 |
| science · `/admin/science/versions` | Versions · ledger | D | Create release review; D01, D03, D04, D15–D19 |
| knowledge · `/admin/knowledge/source-library` | Source library · media | D | Add source; D01, D03, D04, D15–D19 |
| knowledge · `/admin/knowledge/taxonomy` | Taxonomy · tree | D | Create taxonomy node; D01, D03, D04, D15–D19 |
| knowledge · `/admin/knowledge/search` | Search · search | D | Create search test; D01, D03, D04, D15–D19 |
| knowledge · `/admin/knowledge/review-schedule` | Review schedule · calendar | D | Schedule source review; D01, D03, D04, D15–D19 |
| knowledge · `/admin/knowledge/access` | Access · settings | D | Create access review; D01, D03, D04, D15–D19 |
| agents · `/admin/agents/agent-registry` | Agent registry · cards | D | Register agent; D01, D03, D04, D15–D19 |
| agents · `/admin/agents/evaluations` | Evaluations · analytics | D | Create evaluation; D01, D03, D04, D15–D19 |
| agents · `/admin/agents/output-review` | Output review · queue | D | Create output review; D01, D03, D04, D15–D19 |
| agents · `/admin/agents/permissions` | Permissions · settings | D | Create scope review; D01, D03, D04, D15–D19 |
| agents · `/admin/agents/costs` | Costs · analytics | D | Create budget review; D01, D03, D04, D15–D19 |
| automation · `/admin/automation/workflows` | Workflows · workflow | D | Create workflow; D01, D03, D04, D15–D19 |
| automation · `/admin/automation/execution-log` | Execution log · ledger | D | Create run investigation; D01, D03, D04, D15–D19 |
| automation · `/admin/automation/templates` | Templates · cards | D | Create workflow template; D01, D03, D04, D15–D19 |
| automation · `/admin/automation/consent` | Consent · settings | D | Create consent review; D01, D03, D04, D15–D19 |
| automation · `/admin/automation/failures` | Failures · queue | D | Create failure case; D01, D03, D04, D15–D19 |
| brands · `/admin/brands/brands` | Brands · brand | D | Create brand draft; D01, D03, D04, D15–D19 |
| brands · `/admin/brands/brand-assets` | Brand assets · media | D | Upload brand asset; D01, D03, D04, D15–D19 |
| brands · `/admin/brands/permissions` | Permissions · settings | D | Create access review; D01, D03, D04, D15–D19 |
| brands · `/admin/brands/cross-brand-reports` | Cross-brand reports · analytics | D | Create cross-brand report; D01, D03, D04, D15–D19 |
| technology · `/admin/technology/system-health` | System health · health | D | Create incident; D01, D03, D04, D15–D19 |
| technology · `/admin/technology/incidents` | Incidents · queue | D | Create incident; D01, D03, D04, D15–D19 |
| technology · `/admin/technology/releases` | Releases · kanban | D | Create release review; D01, D03, D04, D15–D19 |
| technology · `/admin/technology/feature-flags` | Feature flags · settings | D | Create flag draft; D01, D03, D04, D15–D19 |
| technology · `/admin/technology/integrations` | Integrations · health | D | Create integration case; D01, D03, D04, D15–D19 |
| technology · `/admin/technology/data-quality` | Data quality · analytics | D | Create data issue; D01, D03, D04, D15–D19 |
| security · `/admin/security/incidents` | Incidents · queue | D | Create incident; D01, D03, D04, D15–D19 |
| security · `/admin/security/staff-roles` | Staff roles · settings | D | Create role review; D01, D03, D04, D15–D19 |
| security · `/admin/security/privacy-requests` | Privacy requests · queue | D | Create privacy case; D01, D03, D04, D15–D19 |
| security · `/admin/security/consent` | Consent · settings | D | Create consent case; D01, D03, D04, D15–D19 |
| security · `/admin/security/audit` | Audit · ledger | D | Create audit review; D01, D03, D04, D15–D19 |
| security · `/admin/security/safeguarding` | Safeguarding · queue | D | Create safeguarding case; D01, D03, D04, D15–D19 |
| platform · `/admin/platform/settings` | Settings · settings | D | Propose setting change; D01, D03, D04, D15–D19 |
| platform · `/admin/platform/locales` | Locales · settings | D | Add locale draft; D01, D03, D04, D15–D19 |
| platform · `/admin/platform/currencies` | Currencies · settings | D | Create currency review; D01, D03, D04, D15–D19 |
| platform · `/admin/platform/templates` | Templates · settings | D | Create template; D01, D03, D04, D15–D19 |
| platform · `/admin/platform/storage` | Storage · health | D | Create storage review; D01, D03, D04, D15–D19 |
| platform · `/admin/platform/retention` | Retention · settings | D | Propose retention change; D01, D03, D04, D15–D19 |

## Existing route contracts

| Family | Inputs | Output / dependency | Destination |
|---|---|---|---|
| `/admin`, 125 manifest routes | Path; administrator browser session | CommandShell + manifest or selected live component | Department links; no record deep links |
| `/admin/login` | Email/password; optional registration | Browser authentication; defaults to registration | `/admin` after role check |
| `/api/admin/content` GET/POST | Browser session incorrectly requested on server; JSON on POST | `contentItem` (incorrect casing); body/status passed without workflow | In-place list |
| `/api/admin/content/:id` PATCH/DELETE | ID; arbitrary text status | Mutable `contentItem`; no version or audit | In-place list |
| `/api/admin/records` GET/POST and `/:id` PATCH/DELETE | View key; title/subtitle/status/detail/media URL | `adminRecord`; generic records, missing explicit owner on insert | Drawer only |
| `/api/admin/upload` POST | Multipart file ≤100 MB | Direct privileged upload; public URL; no media entity | Drawer preview |
| `/api/admin/applications` GET | Server-side browser session | `creatorapplication`; missing mapping represented as empty success | All cards shown as New |
| `/api/public/content` GET | Optional view | Privileged reads, filtering after limit; returns full bodies | Public blog |
| `/api/creator-applications` POST | Validated creator application | Intake explicitly disabled; server uses wrong data client | Confirmation only after acknowledged receipt |

## Defect register

| ID | Priority | Evidence and impact | Required repair |
|---|---|---|---|
| D01 | P0 | Every admin API calls browser getSession; clients send no bearer token. Managed adapter uses browser storage and returns null server-side. | Authenticate each request with verified provider identity, then fetch authoritative profile role; use owned server data adapter. |
| D02 | P0 | Admin uses contentItem, public uses contentitem; mapped entity is contentitem. | One consistent domain entity name. |
| D03 | P0 | Generic Add form saves all departments to adminRecord; primary screens read manifest arrays. | Replace each domain workflow; retain legacy records separately and label accurately. |
| D04 | P0 | Department metrics and many operational/financial records are static and lack clear fixture labels. | Remove from operational claims; label reference examples and use verified aggregates only. |
| D05 | P0 | Any content can be created or patched as Published, bypassing evidence/rights/review. | Validated transitions, independent reviews, version-bound approvals and publication jobs. |
| D06 | P0 | Upload accepts arbitrary MIME, uses privileged storage credential, returns public URL before review. | User-scoped upload; private quarantine; byte validation/scanner; media entity and rights pipeline. |
| D07 | P0 | Profile staff_permissions and status are not enforced on server; no privileged MFA step-up. | Fail-closed authoritative role checks; domain permissions and MFA before sensitive actions. |
| D08 | P1 | Calendar is four manifest rows, not a calendar or schedule. | Shared scheduledpublication records; month/week/day with timezone, conflict and concurrency checks. |
| D09 | P1 | Queue uses four labels and static cards; no inspectable evidence or decisions. | Version-bound review tasks and comments, full state machine, queue/table views. |
| D10 | P1 | Media grid shows title initials; upload goes to unrelated generic records. Edit without a new file clears existing media_url. Blob previews are not revoked. | Dedicated stable asset records, reuse, metadata and private previews; preserve legacy links. |
| D11 | P1 | Exercise library is a generic table and four-field form. | Versioned exercise definitions, scientific fields, prescriptions, media and usage relationships. |
| D12 | P1 | Blog editor is plain text; create route initially opens a list; all lists include every kind/status. No autosave, history, citations or schedule. | Separate document editor, multistep brief, filtered published list and draft preservation. |
| D13 | P1 | Waitlist, email verification, founding journey and customer intelligence use DemoProvider memory. | Persist identity/lead/consent/lifecycle; actual email verification and invitation delivery. |
| D14 | P1 | Empty subscriber tabs and fake directory/cohort rows cannot represent live customer state. | Unified customer IDs; distinct account/lead/entitlement/payment facts. |
| D15 | P1 | Most layouts fall through to generic RowList. Courses, classes, events and groups lack their entities. | Purpose-specific workspaces and relational storage. |
| D16 | P2 | No scheduled publication worker, provider adapters or webhook/payment reconciliation found in app/api. | Signed idempotent workers and durable execution/distribution records. |
| D17 | P0 | No durable audit writes, transactional version checks or idempotency constraints in admin APIs. | Append-only audit in the same database transaction as mutations. |
| D18 | P1 | Sidebar expands but cannot collapse (setActiveSafe); fixed 262px sidebar consumes tablet/mobile width. | Accessible toggles, responsive navigation, current-page indication. |
| D19 | P1 | Unknown admin paths use public 404; proposed department roots and record links not registered. | Canonical aliases, nested record routes, admin recovery page. |
| D20 | P1 | Blog server fetch uses relative URL when publish URL unset; failures become No published posts. Dark body behind dark blog headings. | Shared server reader; distinct failure/empty states; readable surface. |
| D21 | P1 | Missing mapping in applications returns empty success; all application cards forced to New. Intake is disabled. | Honest dependency error; inspect real review history; preserve disabled intake. |
| D22 | P0 | Updates/deletes accept weakly validated IDs and payloads; provider errors exposed on write failure. | Bounded parsers, allowlists, UUID checks and safe errors. |
| D23 | P0 | Hard delete destroys content/history; published body editable in place. | Immutable revisions and archive controls. |
| D24 | P1 | No admin workflow, auth denial, storage or accessibility automated coverage. | Policy/API integration tests plus real browser and database read-back checks. |
| D25 | P1 | Login pages claim all activity is audited, which source does not support. | Accurate labels until audit exists. |
| D26 | P1 | Unchecked auth requests may overwrite current state; logout errors swallowed. | Race guards, explicit errors/recovery, server authorization remains authoritative. |
| D27 | P1 | Content GET fetches 200 rows; public fetches 100 before filtering; no pagination or truncation notice. | Filter in database, stable ordering, pagination and honest counts. |
| D28 | P0 | Local backend JSON is empty; reference snapshot contains contradictory connection facts. | Live inspect_schema and RLS checks before migrations; never infer production health. |
| D29 | P1 | No class booking, trial-only, lesson/module or asset/exercise detail routes. | Expand hierarchy without deleting or duplicating departments. |
| D30 | P0 | Operational action names imply payouts, rules, invitations or AI execution but only create notes. | Separate notes from executions and disable unconnected operations. |

## Source control inventory

All JSX controls found in the current admin routes, command components and legacy admin components are listed below. Dynamic primary actions expand to the 125 rows above. Line numbers refer to the baseline, before edits. This is an inventory, not proof of button behavior.

### app/admin/[...section]/page.tsx

No JSX controls (route handler or wrapper).

### app/admin/login/page.tsx

- Line 56, Link: `<Link href="/" className="mb-8 inline-block">`
- Line 73, button: `<button type="button" onClick={() => { setMode('create'); setError(''); setNotice('') }} className={'h-8 rounded-lg text-xs font-extrabold transition ${mode ===`
- Line 80, button: `<button type="button" onClick={() => { setMode('login'); setError(''); setNotice('') }} className={'h-8 rounded-lg text-xs font-extrabold transition ${mode === `
- Line 96, form: `<form onSubmit={handleSubmit} className="mt-6 space-y-4">`
- Line 102, input: `<input id="admin-name" type="text" required autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} className="h-10 w-full rounded-[1`
- Line 119, input: `<input id="admin-email" type="email" required autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="h-10 w-full round`
- Line 135, input: `<input id="admin-password" type="password" required minLength={8} autoComplete={mode === 'create' ? 'new-password' : 'current-password'} value={password} onChan`
- Line 148, button: `<button type="submit" disabled={busy} className="h-10 w-full rounded-[10px] bg-[#c7ff00] text-sm font-extrabold text-[#1d2a16] transition hover:brightness-95 di`
- Line 160, button: `<button type="button" onClick={() => setMode('create')} className="font-bold text-[#17232c] hover:underline">`
- Line 165, Link: `<Link href="/" className="text-xs font-semibold text-[#657381] hover:text-[#17232c]">`

### app/admin/page.tsx

No JSX controls (route handler or wrapper).

### app/api/admin/applications/route.ts

No JSX controls (route handler or wrapper).

### app/api/admin/content/[id]/route.ts

No JSX controls (route handler or wrapper).

### app/api/admin/content/route.ts

No JSX controls (route handler or wrapper).

### app/api/admin/records/[id]/route.ts

No JSX controls (route handler or wrapper).

### app/api/admin/records/route.ts

No JSX controls (route handler or wrapper).

### app/api/admin/upload/route.ts

No JSX controls (route handler or wrapper).

### app/api/creator-applications/route.ts

No JSX controls (route handler or wrapper).

### app/api/public/content/route.ts

No JSX controls (route handler or wrapper).

### components/command/CommandBits.tsx

No JSX controls (route handler or wrapper).

### components/command/CommandShell.tsx

- Line 140, input: `<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={'Search ${COMMAND_MANIFEST.route_count} screens…'} aria-label`
- Line 151, Link: `<Link key={view.route} href={view.route} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs hover:bg-[#f6f8fa]">`
- Line 164, button: `<button type="button" onClick={handleLogout} className="rounded-lg border border-[#e6eaf0] px-3 py-1.5 text-[11px] font-bold text-[#394957] hover:bg-[#f6f8fa]" `
- Line 227, button: `<button type="button" onClick={() => { setActiveSafe(open, () => setOpen(!open)) onActivate() }} aria-expanded={open} className={'flex w-full items-center gap-2`
- Line 242, Link: `<Link key={tab.route} href={tab.route} className={'block rounded-[7px] px-2.5 py-[7px] text-[11px] ${tab.route === currentRoute ? 'bg-[#f4fae7] font-bold text-[`
- Line 325, form: `<form onSubmit={onSubmit} className="mt-6 space-y-4">`
- Line 328, input: `<input id="gate-email" type="email" required autoComplete="email" value={email} onChange={(event) => onEmail(event.target.value)} className="h-10 w-full rounded`
- Line 341, input: `<input id="gate-password" type="password" required autoComplete="current-password" value={password} onChange={(event) => onPassword(event.target.value)} classNa`
- Line 352, button: `<button type="submit" disabled={busy} className="h-10 w-full rounded-[10px] bg-[#c7ff00] text-sm font-extrabold text-[#1d2a16] transition hover:brightness-95 di`
- Line 366, Link: `<Link href="/" className="text-xs font-semibold text-[#657381] hover:text-[#17232c]">`
- Line 379, Link: `<Link href="/" className="mt-6 inline-block text-xs font-semibold text-[#657381] hover:text-[#17232c]">`

### components/command/CommandView.tsx

- Line 243, button: `<button type="button" onClick={() => setShowForm(true)} className="h-9 shrink-0 rounded-[10px] bg-[#c7ff00] px-4 text-xs font-extrabold text-[#1d2a16] transitio`

### components/command/LiveApplications.tsx

No JSX controls (route handler or wrapper).

### components/command/LiveContentStudio.tsx

- Line 179, form: `<form onSubmit={save} className="space-y-3.5 rounded-[15px] border border-[#e6eaf0] bg-white p-5">`
- Line 193, input: `<input id="content-title" required value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} placeholder="e.g. `
- Line 204, input: `<input id="content-slug" value={form.slug} onChange={(event) => setForm((current) => ({ ...current, slug: event.target.value }))} placeholder="recover-faster-be`
- Line 214, select: `<select id="content-kind" value={form.kind} onChange={(event) => setForm((current) => ({ ...current, kind: event.target.value }))} className={fieldClass()} >`
- Line 227, select: `<select id="content-status" value={form.status} onChange={(event) => setForm((current) => ({ ...current, status: event.target.value }))} className={fieldClass()`
- Line 240, input: `<input id="content-destination" value={form.destination} onChange={(event) => setForm((current) => ({ ...current, destination: event.target.value }))} placehold`
- Line 250, input: `<input id="content-summary" value={form.summary} onChange={(event) => setForm((current) => ({ ...current, summary: event.target.value }))} placeholder="One line`
- Line 260, textarea: `<textarea id="content-body" rows={8} value={form.body} onChange={(event) => setForm((current) => ({ ...current, body: event.target.value }))} placeholder="Write`
- Line 272, button: `<button type="submit" disabled={busy} className="h-9 rounded-[10px] bg-[#c7ff00] px-4 text-xs font-extrabold text-[#1d2a16] transition hover:brightness-95 disab`
- Line 279, button: `<button type="button" onClick={cancel} className="h-9 rounded-[10px] border border-[#e6eaf0] px-4 text-xs font-bold text-[#394957] hover:bg-[#f6f8fa]" >`
- Line 316, button: `<button type="button" onClick={startCreate} className="h-9 shrink-0 rounded-[10px] bg-[#c7ff00] px-4 text-xs font-extrabold text-[#1d2a16] transition hover:brig`
- Line 345, select: `<select aria-label={'Status for ${row.title}'} value={row.status} onChange={(event) => void changeStatus(row, event.target.value)} className="rounded-[8px] bord`
- Line 355, button: `<button type="button" onClick={() => startEdit(row)} className="rounded-[8px] border border-[#e6eaf0] px-2.5 py-1 text-[11px] font-bold text-[#394957] hover:bg-`
- Line 390, button: `<button type="button" onClick={() => startEdit(row)} className="rounded-[8px] border border-[#e6eaf0] px-2.5 py-1 text-[11px] font-bold text-[#394957] hover:bg-`
- Line 394, button: `<button type="button" onClick={() => void changeStatus(row, 'Published')} className="rounded-[8px] bg-[#17232c] px-2.5 py-1 text-[11px] font-bold text-white hov`
- Line 398, button: `<button type="button" onClick={() => void remove(row)} className="rounded-[8px] border border-[#f5c6c6] px-2.5 py-1 text-[11px] font-bold text-[#a33] hover:bg-[`

### components/command/LiveRecordsPanel.tsx

- Line 157, form: `<form onSubmit={save} className="space-y-3.5 rounded-[15px] border border-[#e6eaf0] bg-white p-5">`
- Line 168, input: `<input id={'rec-title-${view.key}'} required value={title} onChange={(event) => setTitle(event.target.value)} placeholder="What is this?" className={fieldClass(`
- Line 181, input: `<input id={'rec-sub-${view.key}'} value={subtitle} onChange={(event) => setSubtitle(event.target.value)} placeholder={'${view.fields[1]}…'} className={fieldClas`
- Line 193, input: `<input id={'rec-status-${view.key}'} value={status} onChange={(event) => setStatus(event.target.value)} placeholder="Draft, In review, Approved…" className={fie`
- Line 204, input: `<input id={'rec-media-${view.key}'} type="file" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/quicktime" onChange={(event) => { const picked`
- Line 234, textarea: `<textarea id={'rec-detail-${view.key}'} rows={4} value={detail} onChange={(event) => setDetail(event.target.value)} placeholder="Anything else worth remembering`
- Line 248, button: `<button type="submit" disabled={busy} className="h-9 rounded-[10px] bg-[#c7ff00] px-4 text-xs font-extrabold text-[#1d2a16] transition hover:brightness-95 disab`
- Line 256, button: `<button type="button" onClick={close} className="h-9 rounded-[10px] border border-[#e6eaf0] px-4 text-xs font-bold text-[#394957] hover:bg-[#f6f8fa]" >`
- Line 294, button: `<button type="button" onClick={() => openEdit(row)} className="rounded-[8px] border border-[#e6eaf0] px-2.5 py-1 text-[11px] font-bold text-[#394957] hover:bg-[`
- Line 297, button: `<button type="button" onClick={() => void remove(row)} className="rounded-[8px] border border-[#f5c6c6] px-2.5 py-1 text-[11px] font-bold text-[#a33] hover:bg-[`

### components/admin/AdminDashboard.tsx

- Line 42, Button: `<Button onClick={loadDemoCompletedJourney} size="small">`
- Line 46, Button: `<Button onClick={loadDemoCoachApplication} variant="secondary" size="small" >`
- Line 54, Button: `<Button onClick={loadDemoPartnerEnquiry} variant="secondary" size="small" >`

### components/admin/AdminLeadSummary.tsx

No JSX controls (route handler or wrapper).

### components/admin/CoachReviewPanel.tsx

- Line 51, Button: `<Button onClick={loadDemoCoachApplication} variant="secondary" size="small" className="mt-5" >`

### components/admin/CustomerHistoryPanel.tsx

- Line 56, Button: `<Button onClick={loadDemoCompletedJourney} size="small" className="mt-5">`

### components/admin/ExperienceTracker.tsx

- Line 59, Button: `<Button onClick={loadDemoCompletedJourney} size="small">`
- Line 62, Button: `<Button onClick={() => loadDemoExperience('active')} variant="secondary" size="small" >`
- Line 94, Button: `<Button onClick={issueExperienceInvitation} disabled={!canInvite} size="small" >`
- Line 101, Button: `<Button onClick={activateExperienceAccess} disabled={!canActivate} variant="secondary" size="small" >`
- Line 109, Button: `<Button onClick={refreshExperience} variant="secondary" size="small" >`
- Line 187, Button: `<Button onClick={() => loadDemoExperience('claimed')} variant="ghost" size="small" >`
- Line 194, Button: `<Button onClick={() => loadDemoExperience('active')} variant="ghost" size="small" >`
- Line 201, Button: `<Button onClick={() => loadDemoExperience('expired')} variant="ghost" size="small" >`
- Line 251, button: `<button type="button" disabled={!available} onClick={() => recordFeedback(phase.id, 'completed')} className="rounded-lg border border-lime/30 bg-lime/10 px-2 py`
- Line 259, button: `<button type="button" disabled={!available} onClick={() => recordFeedback(phase.id, 'skipped')} className="rounded-lg border border-line px-2 py-2 text-[0.58rem`

### components/admin/FoundingAthleteReviewPanel.tsx

- Line 54, Button: `<Button onClick={loadDemoApplication} variant="secondary" size="small" className="mt-5" >`

### components/admin/MarketplaceReadinessPanel.tsx

No JSX controls (route handler or wrapper).

### components/admin/PartnerReviewPanel.tsx

- Line 45, Button: `<Button onClick={loadDemoPartnerEnquiry} variant="secondary" size="small" className="mt-5" >`

### components/admin/TrackingSelect.tsx

- Line 31, select: `<select id={id} value={value} onChange={(event) => onChange(event.target.value as T)} className="field-shell appearance-none py-2.5 text-sm" >`


## Scope and verification limitations

The public route inventory, deeper database constraints, current RLS/storage policies, configured jobs, provider connections, privileged MFA and all end-to-end workflows need live inspection. No production systems were changed by this audit. The entire platform is not complete.
