# SMACKGYM Pre-Launch Acceptance Checklist

This checklist records the implemented requirements and the checks run against
the pre-launch demonstration website.

## Routes

| Route | Requirement | Status |
|---|---|---|
| `/` | Individual-focused homepage with 30-day offer, Performance Check, Training Profile CTA, Founding Athlete CTA, FAQ and closing CTA | Implemented; HTTP 200 |
| `/assessment` | Six context questions and twelve scored habit questions | Implemented; HTTP 200 |
| `/assessment/results` | Overall score, six dimensions, priorities and recommendations | Implemented; HTTP 200 |
| `/customer-discovery` | Five-question Training Profile with one question per screen and optional written feedback | Implemented; HTTP 200 |
| `/early-access` | Adult registration for the 30-day experience with optional marketing and analytics consent | Implemented; HTTP 200 |
| `/verify` | Simulated email verification, resend and change-email actions | Implemented; HTTP 200 |
| `/welcome` | Verified entitlement confirmation without an automatic 30-day start | Implemented; HTTP 200 |
| `/founding-athletes` | Founding Athlete Programme landing page | Implemented; HTTP 200 |
| `/founding-athletes/apply` | Eligibility gate, reused profile details and application form | Implemented; HTTP 200 |
| `/founding-athletes/confirmation` | Under-review confirmation without acceptance claims | Implemented; HTTP 200 |
| `/coaches` | SMACKGYM For Coaches landing page and planned platform capabilities | Implemented; HTTP 200 |
| `/coaches/apply` | Thirteen-field Founding Coach application with privacy and separate optional marketing consent | Implemented; HTTP 200 |
| `/coaches/confirmation` | Under-review confirmation with qualifications explicitly not verified | Implemented; HTTP 200 |
| `/partners` | SMACKGYM For Organisations landing page and planned capabilities | Implemented; HTTP 200 |
| `/partners/apply` | Thirteen-field organisation partnership enquiry with privacy and separate optional marketing consent | Implemented; HTTP 200 |
| `/partners/confirmation` | Enquiry confirmation without guaranteed partnership or pilot access | Implemented; HTTP 200 |
| `/admin` | Demo-only internal customer intelligence and review dashboard | Implemented; HTTP 200; noindex |
| `/privacy` | Draft privacy information covering the 30-day experience, feedback, analytics, coach and partner records | Implemented; HTTP 200 |
| `/terms` | Draft terms of use covering 30-day access, marketplace limits and professional enquiries | Implemented; HTTP 200 |

All nineteen application routes returned HTTP 200 in the 3Edit route health
check. The latest production build generated 22 static pages, including the
not-found page and icon route.

## Core journeys

- **Individual 30-day journey:** `/` → `/assessment` → `/assessment/results` →
  `/customer-discovery` → combined reward → `/early-access` → `/verify` →
  `/welcome`. The Performance Report remains available without registration.
- **Direct individual registration:** `/` → `/early-access` → `/verify` →
  `/welcome`, with both assessment steps remaining part of the eligibility
  journey.
- **Founding Athlete journey:** `/founding-athletes` →
  `/founding-athletes/apply` → `/founding-athletes/confirmation`, requiring
  verified adult early-access registration.
- **Founding Coach journey:** `/coaches` → `/coaches/apply` →
  `/coaches/confirmation`.
- **Organisation journey:** `/partners` → `/partners/apply` →
  `/partners/confirmation`.
- **Internal review:** `/admin` keeps individuals, Founding Athletes, Founding
  Coaches, sports organisations and technology partners in separate records,
  with review, qualification verification, partnership and pilot tracking.

The global header links to How It Works, Performance Check, For Coaches and For
Organisations, with **Get 30 days free** as the primary button.

## Commercial and compliance rules

- All seven-day starter-plan references have been removed.
- The 30-day entitlement progresses through eligible, claimed, invited, active
  and expired states.
- Claiming or verifying email does not start the 30-day clock. Expiry is exactly
  30 days after activation.
- Feedback is voluntary across five windows (days 1–7, 8–14, 15–21, 22–28 and
  29–30). Completing or skipping feedback never changes access or expiry.
- Spending and willingness answers are research data only and never determine
  recommendations or eligibility.
- Positive feedback is never required to unlock or keep access.
- Marketing consent and product analytics consent are separate from one another
  and from registration.
- No automatic charge is created when the free period ends.
- Coach applications start under review with qualifications not verified; no
  coach is auto-approved and no qualification is auto-verified.
- Organisation enquiries start without a granted partnership or pilot place.
- Marketplace payments remain disabled, commission rates are not announced and
  legal, safety, verification and commercial gates remain required.
- The **Dev demo** panel is intentionally visible for pre-launch review and can
  be hidden with `NEXT_PUBLIC_SHOW_DEMO_PANEL=false`.

## Scoring and validation

- Performance Check uses six weighted dimensions and twelve habit responses.
- Missing answers are excluded rather than scored as zero.
- A dimension with no valid answer prevents an overall score until completed.
- Context answers never change the Performance Score.
- Training Profile answers never change the Performance Score.
- Synthetic demo data remains in memory and is not sent to a database or email
  provider.

## Automated and preview checks

| Check | Result |
|---|---|
| `npm test` | 30 tests passed, 0 failed |
| `npx tsc --noEmit` | Passed |
| `npm run build` | Passed; 22 static pages generated |
| 3Edit `check_typescript` | Passed |
| 3Edit `check_route_health` | 19 routes checked, all status 200 |
| 3Edit preview reads | Homepage, `/coaches`, `/coaches/apply`, `/coaches/confirmation` and `/admin` loaded with no browser console errors |
| 3Edit preview screenshots | Homepage, `/coaches`, Founding Coach confirmation and internal review dashboard rendered correctly |
| Coach confirmation via demo data | Verified under review, qualifications not verified, no approval or payment claims |
| Internal dashboard via demo data | Verified separate lead counts, coach review status and marketplace gates |

**Preview interaction gap:** the preview browser's text-entry action did not
complete the full Founding Coach or organisation form submission reliably. The
shared form labels and consent controls were corrected to expose clean
accessible names, but the preview returned to `/` after the first typing step.
Form validation and submission logic are covered by the automated tests, and
the confirmation and review screens were verified with the built-in demo data.
The full interactive coach and partner form submissions were therefore not
confirmed end to end in the preview browser before this handoff.

## Pre-launch limitations

- No live backend, authentication, payments or real email delivery is
  connected.
- Reloading the page clears the in-memory demo state.
- Social links point to platform homepages until official SMACKGYM handles are
  supplied.
- Privacy and terms pages are drafts requiring review before a commercial
  launch.
- Marketplace functionality is architecture and planning only; live payments,
  coach verification and commission terms are not active.
