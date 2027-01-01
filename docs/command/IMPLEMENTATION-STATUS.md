# SMACK COMMAND completion tracker

Updated 2027-01-01. The user has authorised finishing the complete master admin panel. This is an active implementation, not a production-readiness certificate. Keep the 22 departments and existing routes. Use BASELINE-AUDIT.md as the defect and route register.

## Verified in this pass

- Content overview and editorial queue now select LiveContentStudio instead of the static manifest renderer. Route changes reset workspace state.
- Static business metrics and manifest records are explicitly identified as design references and collapsed initially.
- The old operationally named action now says what it does: view saved legacy notes.
- Planned department access rules are labelled as planned. The sign-in gate no longer claims all activity is audited.
- The Command sign-out handler displays an error if the adapter throws and clears its password state after a successful adapter return. Remote session revocation has not been verified.
- Added 12 automated checks for administrator authorization, fail-closed handling, draft validation, forged fields, publication bypass prevention and content workspace selection.
- `npm test`: 52 passed, 0 failed. These are local helper tests, not live API/database/browser certification.
- Local `tsc --noEmit`: exit 0. Platform TypeScript and route checks are still requested separately.

## Next required evidence

Request live table inventory, schemas for the five existing entities, RLS audit, project health and signed-in content preview through 3Edit. The reference database snapshot contradicts itself; never use it as proof of current connection health. The context packet reports a pending SUPABASE_PUBLISHABLE_KEY input; do not read secret files or repeat that request unless platform evidence establishes that it remains necessary.

## Work still required

| Area | Remaining implementation and acceptance evidence |
| --- | --- |
| Backend foundation | Confirm entity mappings, schema and policies; enforce department permissions and privileged step-up; atomic version checks, idempotency and append-only audit records. |
| Content workflow | Immutable revisions, independent version-bound approvals, evidence and rights checks, archive/restore and detail routes; prove blocked and successful transitions with database read-back. |
| Editorial tools | Rich document editor, saved autosave/recovery, history, global filtering, queue decisions and real calendar scheduling with timezone/conflict checks. |
| Media and exercises | Private quarantine, validated uploads, scanning integration, review and rights metadata, reusable assets; versioned exercise definitions and usage relationships. |
| Customers | Persist waitlist, consent, verification, assessment/discovery, founding applications and entitlement lifecycle; real email/invitation delivery and customer detail history. |
| Programmes and community | Purpose-specific course/module/lesson, class/booking, event/ticket and group workspaces, capacity constraints and appropriate nested routes. |
| Other departments | Replace each remaining manifest workspace with its actual domain records and authorized actions. Generic notes cannot stand in for operational entities. |
| Finance and distribution | Provider configuration, signed webhooks, reconciliation, scheduled publication workers and idempotent execution records. Never label a local note as a payment, invitation or external execution. |
| Verification | API denial/permission/concurrency tests; live CRUD and read-back; desktop/mobile and keyboard checks; production build and platform readiness. |

## Platform boundary

All database setup and policy mutations must use `owned_db` actions with automatic backup/read-back. Do not modify platform-managed runtime files. External providers and emails must not be simulated. Request missing configuration using secure 3Edit actions only after the code and concrete requirements are ready. No production deployment or external sending has occurred in this pass.
