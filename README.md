# SMACKGYM Pre-Launch Demo

A complete, responsive pre-launch website for **SMACKGYM**, an app-based personal fitness and sports performance coach. The site demonstrates three independent journeys: an individual 30-day experience, a Founding Coach application and an organisation partnership enquiry. It also preserves the Performance Check, five-question Training Profile, Founding Athlete Programme and internal demo review system.

> This is a demonstration website. It does not send emails, process payments, create accounts or transmit real personal information to a database.

## Quick start

```bash
npm install
npm run dev      # local development on http://localhost:3000
npm run test     # Assessment, discovery, experience, lead and application tests
npm run build    # production build
npm run start    # serve the production build
```

The 3Edit preview manages port `3000`. When running a separate local server, use another port, for example:

```bash
npx next dev -p 3001
```

## Routes

| Route | Purpose |
|---|---|
| `/` | Individual-focused homepage, Performance Check, Training Profile, ecosystem and 30-day CTA |
| `/assessment` | Six adult/context questions and twelve scored habit questions, one per screen |
| `/assessment/results` | Free Personal Performance Report, six dimension bars, priorities and recommendations |
| `/customer-discovery` | Five-question Training Profile with one question per screen and optional written feedback |
| `/early-access` | Adult registration to claim and save the future 30-day entitlement |
| `/verify` | Simulated email verification with resend and change-email actions |
| `/welcome` | Saved 30-day entitlement confirmation with optional next actions |
| `/founding-athletes` | Founding Athlete Programme landing page |
| `/founding-athletes/apply` | Eligibility gate, reused profile details and application form |
| `/founding-athletes/confirmation` | Under-review confirmation; never presents acceptance |
| `/coaches` | SMACKGYM for Coaches landing page and planned platform capabilities |
| `/coaches/apply` | Founding Coach application form |
| `/coaches/confirmation` | Under-review confirmation; qualifications stay unverified |
| `/partners` | SMACKGYM for Organisations landing page and planned capabilities |
| `/partners/apply` | Organisation partnership enquiry form |
| `/partners/confirmation` | Under-review enquiry confirmation; no partnership or pilot granted |
| `/admin` | Demo-only internal review dashboard; not linked from public navigation |
| `/privacy` | Draft privacy information |
| `/terms` | Draft terms of use |

## Customer journeys

### Individual — 30-day experience

`/` → `/assessment` → `/assessment/results` → `/customer-discovery` → combined reward → `/early-access` → `/verify` → `/welcome`

The Performance Report appears immediately and stays available without registration. The combined assessment reward appears after both the Performance Check and Training Profile are complete.

Registration can also start first:

`/` → `/early-access` → `/verify` → `/welcome` → `/assessment` → `/customer-discovery`

### Founding Coach

`/coaches` → `/coaches/apply` → `/coaches/confirmation`

### Organisation or technology partner

`/partners` → `/partners/apply` → `/partners/confirmation`

### Founding Athlete

Verified adults can apply separately:

`/founding-athletes` → `/founding-athletes/apply` → `/founding-athletes/confirmation`

Key guarantees:

- Results are shown before any email is requested.
- Registration works without completing the assessment, but both the Performance Check and Training Profile are required to create the 30-day reward entitlement.
- The 30-day clock begins only when eligible app access is activated, never on registration or invitation.
- No payment is required and there is no automatic subscription charge when the 30-day period ends.
- Marketing consent, product-analytics consent and voluntary feedback remain optional.
- Training Profile pricing answers never affect recommendations or eligibility, and positive feedback is never required.
- Coach applications are not automatically approved and qualifications are not automatically verified.
- Organisation enquiries do not automatically grant a partnership or pilot place.
- Live marketplace payments remain disabled and commission rates remain unapproved.

## Demo state architecture

All interactive demo data lives in `context/DemoProvider.tsx` using React state and context. This keeps answers available during client-side navigation and browser back/forward navigation without using `localStorage`, `sessionStorage`, cookies, a database or 3Edit auth.

The state is deliberately split into seven independent domains:

1. **Performance Assessment** — context answers, scored answers, current step, timestamps and assessment version.
2. **Waitlist** — optional first name, email, adult confirmation, optional marketing and analytics consent, lead category, verification status and timestamps.
3. **Training Profile** — five responses, skipped keys, current step, completion status and preserved response history.
4. **Founding Athlete** — application draft, submitted application, eligibility snapshot, review status and invitation status.
5. **30-day experience** — eligibility, claim, invitation, activation, expiry, experience day, analytics consent and five voluntary feedback windows.
6. **Founding Coach** — application draft, submitted application, review status and qualification-verification status.
7. **Organisation partnership** — enquiry draft, submitted enquiry, lead category, partnership stage and pilot participation status.

Reloading the page starts a fresh demo because no state is persisted outside memory. The developer demo panel's **Reset demo** button clears all seven domains.

`data/threeedit-backend.json` intentionally declares an empty `entities` array. No live backend, auth or real customer data is needed for this synthetic demonstration.

## Developer demo panel

The fixed **DEV DEMO** control in the bottom-right corner appears on every page. It provides direct preview actions for:

- Individual journeys: homepage, Performance Check, sample report, Training Profile, combined reward, 30-day registration, verification, entitlement confirmation and Founding Athlete screens
- Professional and internal journeys: For Coaches, coach application and confirmation, For Organisations, partnership enquiry and confirmation, internal dashboard and experience stages
- Reset demo

Some preview actions load synthetic in-memory records (for example `demo.athlete@smackgym.example`) so the verification, confirmation and application screens can be reviewed immediately.

To hide the panel in a future production deployment, set:

```bash
NEXT_PUBLIC_SHOW_DEMO_PANEL=false
```

For a permanent production build, remove `<DemoPanel />` from `app/layout.tsx` and the `components/DemoPanel.tsx` file.

## Performance Score rules

The model is defined in `lib/assessment.ts`.

| Dimension | Questions | Weight |
|---|---|---:|
| Training structure | B01, B02 | 20% |
| Training consistency | B03, B04 | 20% |
| Nutrition | B05, B06 | 15% |
| Recovery | B07, B08 | 20% |
| Movement preparation | B09, B10 | 15% |
| Progress tracking | B11, B12 | 10% |

Response values are `0–4` for Never through Consistently. `Not sure / Not applicable` and skipped answers are missing values.

```text
Dimension score = average(valid answers in that dimension) × 25
Overall score   = round(sum(dimension score × dimension weight))
```

Rules:

- Missing answers are excluded, never treated as zero.
- One valid answer in a dimension produces a score labelled **Limited information**.
- Both answers missing means the dimension has no score and the overall score is not calculated.
- Available dimension scores and recommendations are still displayed when the overall score is incomplete.
- The example dimension list in the brief (`50, 75, 75, 50, 75, 75`) mathematically produces **65** under the stated weighted formula; the implementation follows the formula and calculates every score from responses.
- Context questions `A01–A06` never contribute to the score.

Interpretation bands:

- `0–19` Starting foundations
- `20–39` Building habits
- `40–59` Developing consistency
- `60–79` Established habits
- `80–100` Strong reported habits

## Profile reuse

`lib/founding.ts` maps earlier answers into the Founding Athlete application:

| Application information | Reused source |
|---|---|
| Primary sport | Assessment A02 |
| Current training level | Assessment A03 |
| Main performance goal | Assessment A04 |
| Training frequency | Assessment A05 |
| Biggest training challenge | Training Profile Q01 |
| Most valuable SMACKGYM feature | Training Profile Q03 |

Training Profile Q01 is also prepopulated from Assessment A02 and remains editable. Available profile values are shown as reused details in the application rather than asked again. If a value is unavailable, the application shows that field in the form.

## Project structure

```text
app/
  admin/                     Demo-only internal review dashboard
  assessment/                Assessment and results routes
  coaches/                   For Coaches landing, application and confirmation
  customer-discovery/        Five-question research route
  early-access/              Waitlist registration
  founding-athletes/         Programme, application and confirmation
  partners/                  For Organisations landing, enquiry and confirmation
  privacy/                   Draft privacy page
  terms/                     Draft terms page
  verify/                    Simulated email verification
  welcome/                   Waitlist confirmation
  globals.css                Brand tokens and shared utility classes
  layout.tsx                 Fonts, metadata, header, footer, provider, demo panel
  page.tsx                   Homepage composition
  not-found.tsx              Branded 404
  icon.svg                   Branded favicon

components/
  admin/                     Internal tracker and review panels
  assessment/                Wizard, score ring, dimension bars, recommendations
  coaches/                   For Coaches landing, form and confirmation
  discovery/                 Five-question survey and completion summary
  early-access/              Registration, verification and welcome screens
  experience/                Combined assessment reward card
  founding/                  Programme landing, application and confirmation
  home/                      Homepage sections
  partners/                  For Organisations landing, form and confirmation
  ui/                        Buttons and form controls
  Brand.tsx                  Shared upright SMACKGYM wordmark with activity icon
  DemoPanel.tsx              Developer-only demonstration controls
  Footer.tsx                 Global footer
  Header.tsx                 Responsive global navigation
  LegalPage.tsx              Shared legal document layout
  PageIntro.tsx              Shared interior page hero

context/
  DemoProvider.tsx           In-memory demonstration state and actions

lib/
  assessment.ts              Questions, weights, scoring and recommendations
  coaches.ts                 Founding Coach options, validation and application model
  customer-intelligence.ts   Lead categories, review statuses and counts
  discovery.ts               Exactly five discovery questions and options
  experience.ts              30-day entitlement, activation and feedback schedule
  founding.ts                Programme options, eligibility and profile reuse
  marketplace.ts             Future marketplace model and disabled payment gates
  partners.ts                Organisation options, validation and enquiry model
  demo-preview.ts            Synthetic sample records for demo navigation
  demo-types.ts              Shared state TypeScript types

tests/
  assessment.test.mjs        Automated scoring and missing-answer tests
  discovery.test.mjs         Five-question Training Profile tests
  experience.test.mjs        30-day lifecycle and optional feedback tests
  professional.test.mjs      Coach, partner and marketplace guardrail tests

data/
  threeedit-backend.json     Empty backend declaration for a static demo
```

## Design system

- Primary action / progress: Electric Lime `#C7FF00`
- Background: Deep Black `#101212`
- Secondary surface: `#1B1E1E`
- Border: `#343838`
- Secondary text: `#AEB7B4`
- Primary text: `#FFFFFF`
- Headlines: Anton, upright only
- Body / interface: Inter

Shared colour and font tokens live in `tailwind.config.ts` and `app/globals.css`. The layout collapses to a menu below `lg`, forms and cards stack on mobile, and result grids never require horizontal scrolling.

## Photography

All photography is local and comes from the 3Edit stock-image search. Paths are defined as static string constants and rendered with `next/image`:

- Hero: `/images/3edit-managed/pexels-tima-miroshnichenko-4d886811abc789482a6e.jpg`
- Problem section main image: `/images/3edit-managed/pexels-rdne-stock-project-ec1bb8ba862ccbe70f8b.jpg`
- Problem section secondary image: `/images/3edit-managed/pexels-yaroslav-shuraev-5a037738349edb2a12b3.jpg`
- Performance Check CTA: `/images/3edit-managed/pexels-franco-monsalvo-7e41c8033a5c052fa5db.jpg`
- Founding Athlete homepage CTA: `/images/3edit-managed/pexels-princeton-dsouza-98986c12ed03c2e7f4eb.jpg`
- Founding Athlete landing page: `/images/3edit-managed/pexels-stephen-leonardi-af7b0a1136a9d4b1fa0e.jpg`

## Known pre-launch decisions

- **No live backend:** registration, verification and application data intentionally stay in memory for this synthetic demo.
- **No real email:** the verification screen uses a labelled simulation button and states that no email is sent.
- **No live marketplace payments:** the future marketplace architecture is prepared, but payments, payouts and commission rates remain disabled or unapproved.
- **No automatic approval:** Founding Coach applications start under review with qualifications unverified; organisation enquiries grant no partnership or pilot place.
- **Social links:** footer icons currently link to the main Instagram, TikTok, YouTube and X platforms because official SMACKGYM handles have not been supplied. Replace them with the official profile URLs before launch.
- **Legal copy:** privacy and terms pages are clearly marked drafts and need review before commercial launch.
- **Planned product features:** TRAIN, FUEL, RECOVER, LEARN and PROGRESS are explicitly labelled planned capabilities.

## Verification

Run:

```bash
npm run test
npx tsc --noEmit
npm run build
```

See `ACCEPTANCE_TESTS.md` for the requirement-by-requirement checklist and evidence.
