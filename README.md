# SMACKGYM Pre-Launch Demo

A complete, responsive pre-launch website for **SMACKGYM**, an app-based personal fitness and sports performance coach. The site demonstrates the full customer journey: a free Performance Score, verified early-access waiting list, five-question Customer Discovery survey and a separate Founding Athlete Programme application.

> This is a demonstration website. It does not send emails, process payments, create accounts or transmit real personal information to a database.

## Quick start

```bash
npm install
npm run dev      # local development on http://localhost:3000
npm run test     # Performance Score maths and missing-answer tests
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
| `/` | Homepage, ecosystem, free score CTA, Founding Athlete CTA and FAQ |
| `/assessment` | Six adult/context questions and twelve scored habit questions, one per screen |
| `/assessment/results` | Calculated 0–100 score, six dimension bars, priority areas and recommendations |
| `/early-access` | Adult waitlist registration with optional name and optional marketing consent |
| `/verify` | Simulated email verification with resend and change-email actions |
| `/welcome` | Waitlist confirmation with two optional next actions |
| `/customer-discovery` | Exactly five optional research questions and a completion summary |
| `/founding-athletes` | Founding Athlete Programme landing page |
| `/founding-athletes/apply` | Eligibility gate, reused profile details and application form |
| `/founding-athletes/confirmation` | Under-review confirmation; never presents acceptance |
| `/privacy` | Draft privacy information |
| `/terms` | Draft terms of use |

## Customer journeys

### Route A — score first

`/` → `/assessment` → `/assessment/results` → `/early-access` → `/verify` → `/welcome` → optional `/customer-discovery` → optional `/founding-athletes/apply` → `/founding-athletes/confirmation`

### Route B — waitlist first

`/` → `/early-access` → `/verify` → `/welcome` → optional `/customer-discovery` → optional `/founding-athletes` → optional `/founding-athletes/apply` → `/founding-athletes/confirmation`

Key guarantees:

- Results are shown before any email is requested.
- Early-access registration works without completing the assessment.
- Customer Discovery and Founding Athlete application remain optional.
- Verified adult early access is required before submitting a Founding Athlete application.
- Customer Discovery answers never change the Performance Score and are never used as a purchase-based selection rule.

## Demo state architecture

All interactive demo data lives in `context/DemoProvider.tsx` using React state and context. This keeps answers available during client-side navigation and browser back/forward navigation without using `localStorage`, `sessionStorage`, cookies, a database or 3Edit auth.

The state is deliberately split into four independent domains:

1. **Performance Assessment** — context answers, scored answers, current step, timestamps and assessment version.
2. **Waitlist** — optional first name, email, adult confirmation, optional marketing consent, verification status and timestamps.
3. **Customer Discovery** — five responses, skipped keys, current step and completion status.
4. **Founding Athlete** — application draft, submitted application, eligibility snapshot, review status and invitation status.

Reloading the page starts a fresh demo because no state is persisted outside memory. The developer demo panel's **Reset demo** button clears all four domains.

`data/threeedit-backend.json` intentionally declares an empty `entities` array. No live backend, auth or real customer data is needed for this synthetic demonstration.

## Developer demo panel

The fixed **DEV DEMO** control in the bottom-right corner appears on every page. It provides direct preview actions for:

- Homepage
- Assessment
- Sample results
- Early-access registration
- Email verification
- Waitlist confirmation
- Customer Discovery
- Founding Athlete landing page
- Founding Athlete application
- Application confirmation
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
| Biggest training challenge | Customer Discovery Q02 |
| Most valuable SMACKGYM feature | Customer Discovery Q03 |

Customer Discovery Q01 is also prepopulated from Assessment A02 and remains editable. Available profile values are shown as reused details in the application rather than asked again. If a value is unavailable, the application shows that field in the form.

## Project structure

```text
app/
  assessment/                Assessment and results routes
  customer-discovery/        Five-question research route
  early-access/              Waitlist registration
  founding-athletes/         Programme, application and confirmation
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
  assessment/                Wizard, score ring, dimension bars, recommendations
  discovery/                 Five-question survey and completion summary
  early-access/              Registration, verification and welcome screens
  founding/                  Programme landing, application and confirmation
  home/                      Homepage sections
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
  discovery.ts               Exactly five discovery questions and options
  founding.ts                Programme options, eligibility and profile reuse
  demo-preview.ts            Synthetic sample records for demo navigation
  demo-types.ts              Shared state TypeScript types

tests/
  assessment.test.mjs        Automated scoring and missing-answer tests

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
- Performance Score CTA: `/images/3edit-managed/pexels-franco-monsalvo-7e41c8033a5c052fa5db.jpg`
- Founding Athlete homepage CTA: `/images/3edit-managed/pexels-princeton-dsouza-98986c12ed03c2e7f4eb.jpg`
- Founding Athlete landing page: `/images/3edit-managed/pexels-stephen-leonardi-af7b0a1136a9d4b1fa0e.jpg`

## Known pre-launch decisions

- **No live backend:** registration, verification and application data intentionally stay in memory for this synthetic demo.
- **No real email:** the verification screen uses a labelled simulation button and states that no email is sent.
- **Social links:** footer icons currently link to the main Instagram, TikTok, YouTube and X platforms because official SMACKGYM handles have not been supplied. Replace them with the official profile URLs before launch.
- **Legal copy:** privacy and terms pages are clearly marked drafts and need review before commercial launch.
- **Illustrative price:** `$4.99/month` is research-only, in USD, and is not a confirmed plan or offer.
- **Planned product features:** TRAIN, FUEL, RECOVER, LEARN and PROGRESS are explicitly labelled planned capabilities.

## Verification

Run:

```bash
npm run test
npx tsc --noEmit
npm run build
```

See `ACCEPTANCE_TESTS.md` for the requirement-by-requirement checklist and evidence.
