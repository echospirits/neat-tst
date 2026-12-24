# 0013. Keep an aggregate Experiences report in Echo Analytics

Accepted for the Neat TST pilot on December 23, 2026.

## Context

Echo needs a comparison of tours and bottling sessions. Group bookings make guest identity a poor key. The signup workbook is the current staffing record. Board hospitality data is already grouped by venue, date and category and cannot establish individual guide windows.

## Decision

Store one validated summary in `ExperienceSnapshot`, keyed and constrained to Echo, with a report date and generation timestamp. Limit the read route to Echo organization administrators with Analytics. Reject unrecognized payload properties. Derive the report in a scheduled worker outside the request path, publish atomically and refuse out-of-order overwrites. A dated aggregate can be loaded independently into TST without credentials or raw provider records.

Use the existing Eventbrite token facility and the Toast reporting client, venue guards and category rules from the production integration. Use read-only signup data and require explicit, private employee mappings. Never persist guide, booking, guest, check or item identities in this table. Do not connect test jobs to production.

The Grandview export and assigned order server use different IDs for the same employee. For an enabled Experiences refresh, resolve each approved account against both IDs returned by Toast for that location. Keep the ID pairs and deletion status in memory only. Use the same lookup for shared account exclusions and confirmed backups. Reject ambiguous or incomplete mappings before attributing sales. Never fall back to a name match.

## Consequences

The server-only guide map is a one-to-one allowlist. Each shared account is explicitly excluded. The order reader shares a rate limit across concurrent dates, pagination and retries. A covered session requires an eligible selection in its own time window. An order elsewhere on the business date cannot establish a zero. A day without a matching item cannot distinguish a true zero from use of the generic login.

The page reads a single snapshot. Provider failures remain visible through dates and coverage. This design cannot support person-level drilldowns or guest identification. Late adjustments flow through a future successful recomputation. A newly introduced experience series or ticket class requires review. The Board, guide signups and venue totals keep their existing ownership. Promotion requires reconciling the shared Toast client with the production branch, retaining both sets of tests, and proving coverage against actual orders before enabling attribution.

See [Experiences](../product/experiences.md) for metric definitions and rollout checks.
