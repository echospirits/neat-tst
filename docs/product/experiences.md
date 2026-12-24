# Experiences

Open **Analytics → Experiences** as an active Echo organization administrator with Analytics. The report opens to last month. Use Month to date or Year to date to compare completed Eastern days through yesterday against the same dates one year earlier. All figures use the snapshot date. An older report keeps its original date ranges.

## Reading the report

- **Distillery Tours** count general admissions and redeemed tour pass bookings against the shared event capacity. A reservation measures a booked spot. Attendance and check-in are separate measures.
- **Public BYOB** uses general admission bookings divided by bottling spots offered. Companions have separate inventory. Archived tickets remain in ticket counts and net sales, outside the bottling fill rate. The weekday breakdown pools booked spots and capacity for each day.
- **Private BYOB** contributes its own line to ticket revenue. These sessions never affect public fill. Per-session figures use all eligible completed occurrences, including ones with no bookings.
- **Net ticket sales** use Eventbrite USD net by occurrence date. Events must reconcile to report IDs, quantity and gross less fees. A missing report prevents publication. A dash means there is no observation for the metric. The upcoming panel shows live public sessions starting tomorrow through day 30. Fully hidden sessions are flagged and excluded.
- **Guide-attributed sales** estimate additional Grandview sales on the scheduled guide's assigned Toast orders. Start with booked sessions and check how many match a guide and how many have verified Toast data. Only the covered subset contributes dollars. A combined total and per-ticket average appear once coverage reaches every booked session of that type. The average denominator includes all booked ticket classes.

The same sale already contributes to the venue's Toast results. Do not add this estimate to venue revenue. A server assignment cannot establish which person keyed an item or who bought it. Guest tabs with generic bar staff and later purchases can be missed. Other purchases assigned to that guide during the interval can be included. Never interpret this as incremental lift or use it to evaluate individual staff.

## Operating the pilot

The TST pilot uses a dated, validated aggregate, including real ticket totals and schedule match counts. TST has no live provider refresh. Guide signups continue in Google Sheets. The test pilot stores no employee mapping or raw provider data. Missing Toast coverage stays pending. A new snapshot must pass the strict model, carry the matching Eastern report date and use a newer generation time. The initial TST table install used the replayable SQL migration directly on the verified test database.

The scheduled worker is opt-in for a future approved release. Production setup requires the existing environment, cron and database safeguards, an enabled real Echo Eventbrite connection and `EXPERIENCES_SYNC_ENABLED=true`. Vercel calls the protected route at 10 and 11 UTC. Only the 6 a.m. America/New_York invocation runs, including across daylight saving changes. The existing Board and hospitality jobs are independent.

1. Provide read-only Google Sheets OAuth credentials in server secrets `EXPERIENCES_SHEETS_CLIENT_ID`, `EXPERIENCES_SHEETS_CLIENT_SECRET` and `EXPERIENCES_SHEETS_REFRESH_TOKEN`. Grant access only to the signup workbook. Neat reads Tour Signups columns A through F. It never writes to the workbook or reads a contact list.
2. Validate the existing Toast reporting configuration and the GRANDVIEW restaurant identity. Use `EXPERIENCES_GUIDE_MAP` as server-only JSON with an `employees` array of sheet alias and Toast employee GUID pairs (keys `alias` and `guid`), a `generic` deny list of shared employee GUIDs and an optional `confirmedBackups` object keyed by Eventbrite occurrence ID with actual backup GUID values. Check mappings against the current Toast roster. Do not put credentials, names, mappings or orders in the repository.
3. Before enabling `EXPERIENCES_TOAST_ENABLED`, verify real order server references, item timestamps and categories on sample days against Toast, including a private event, a refund and adjoining sessions. An unassigned guide, generic login, unverified backup, ambiguous match, unavailable business day or missing required field cannot establish coverage. One unique primary at the local start and session type is required. A confirmed backup must match that event's backup column.
4. Check the refresh status, date, booked counts and reconciliation in Analytics. A failed ticket refresh preserves the previous report. A missing roster or failed Toast read leaves the affected coverage unavailable while valid ticket metrics can refresh. Disable the experience flags to stop future work. No new external publishing, email, signup writes, dependency or user permission is required.

Items qualify from 15 minutes before start until, but excluding, 30 minutes after end. The worker uses local creation time, assigned server, discounted selection price and itemized refunds. It skips voids, deferred items and gift card loads. It checks control amounts, excludes ambiguous sessions and does not add modifier prices twice. Spirit Shop bottles, merchandise and other retail remain separate from Bar. A day with only generic orders provides no proof of a guide login.

See the [storage decision](../decisions/0013-experience-reporting.md) and [behavioral tests](../../tests/experiences.test.ts).
