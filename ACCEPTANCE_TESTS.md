# SMACKGYM Pre-Launch Acceptance Checklist

This checklist records the implemented requirements and the checks run against
the pre-launch demonstration website.

## Routes

| Route | Requirement | Status |
|---|---|---|
| `/` | Homepage with hero, problem, ecosystem, score CTA, Founding Athlete CTA, FAQ and closing CTA | Implemented; HTTP 200 |
| `/assessment` | Six context questions and twelve scored habit questions | Implemented; HTTP 200 |
| `/assessment/results` | Overall score, six dimensions, priorities and recommendations | Implemented; HTTP 200 |
| `/early-access` | Adult waitlist registration with optional name and marketing consent | Implemented; HTTP 200 |
| `/verify` | Simulated email verification, resend and change-email actions | Implemented; HTTP 200 |
| `/welcome` | Verified waitlist confirmation with optional next actions | Implemented; HTTP 200 |
| `/customer-discovery` | Five optional research questions and completion summary | Implemented; HTTP 200 |
| `/founding-athletes` | Founding Athlete Programme landing page | Implemented; HTTP 200 |
| `/founding-athletes/apply` | Eligibility gate, reused profile details and application form | Implemented; HTTP 200 |
| `/founding-athletes/confirmation` | Under-review confirmation without acceptance claims | Implemented; HTTP 200 |
| `/privacy` | Draft privacy information | Implemented; HTTP 200 |
| `/terms` | Draft terms of use | Implemented; HTTP 200 |

All twelve routes returned HTTP 200 in direct local checks. The 3Edit route
health check also confirmed eight route responses with status 200 in its
available batch.

## Core journeys

- **Score first:** `/` → `/assessment` → `/assessment/results` →
  `/early-access` → `/verify` → `/welcome`.
- **Waitlist first:** `/` → `/early-access` → `/verify` → `/welcome`, with the
  assessment remaining optional.
- **Research and pilot:** verified adults can complete Customer Discovery and
  submit a separate Founding Athlete application.
- Each required route is reachable by navigation, CTA or documented journey;
  the global header covers How It Works, Performance Score, Founding Athletes
  and Join Early Access.

## Scoring and validation

- Performance Score uses six weighted dimensions and twelve habit responses.
- Missing answers are excluded rather than scored as zero.
- One valid answer in a dimension is labelled as limited information.
- A dimension with no valid answer prevents an overall score until completed.
- Context answers never change the Performance Score.
- Customer Discovery answers never change the Performance Score.
- The $4.99 price is presented as illustrative research only.
- Founding Athlete submission requires verified adult early access.
- Synthetic demo data remains in memory and is not sent to a database or
  email provider.

## Automated checks

| Check | Result |
|---|---|
| `npm test` | 9 tests passed, 0 failed |
| `npx tsc --noEmit` | Passed |
| `npm run build` | Passed; all routes statically generated |
| 3Edit `check_typescript` | Passed |
| 3Edit `check_route_health` | 8 routes checked, all status 200 |
| 3Edit preview read | Homepage loaded with no browser console errors |
| 3Edit preview screenshot | Hero, navigation, buttons and typography rendered at desktop preview size |

## Pre-launch limitations

- No live backend, authentication, payments or real email delivery is
  connected.
- Reloading the page clears the in-memory demo state.
- Social links point to platform homepages until official SMACKGYM handles are
  supplied.
- Privacy and terms pages are drafts requiring review before a commercial
  launch.
- The **Dev demo** panel is intentionally visible for pre-launch review and can
  be hidden with `NEXT_PUBLIC_SHOW_DEMO_PANEL=false`.
