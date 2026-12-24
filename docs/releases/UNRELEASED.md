# Unreleased

## Groupon tour proceeds in Experiences — December 24, 2026

Echo administrators in TST see net tour revenue split between Eventbrite tickets and settled Groupon redemptions, plus payment details, package counts, promotional deductions and the net average per voucher. Booking counts stay unchanged. The [private operator import](../product/experiences.md#refreshing-groupon-in-tst) reconciles exports and updates only the optional aggregate on the existing snapshot. No provider credentials, automatic refresh, migration, new permissions, dependencies or production changes.

## Toast employee IDs for Experiences — December 24, 2026

The Grandview Experiences reader connects the active employee export to assigned order servers using the two Toast IDs for each approved account. It excludes shared logins in both formats and withholds uncertain sales. A future activation requires `labor.employees:read` on the reporting credential. TST uses synthetic references in tests and keeps live refresh disabled. No database, dashboard access, venue sync, schedule or dependency changes. See [Experiences](../product/experiences.md).

## Grandview guide sales validation — December 24, 2026

Experiences requires distinct individual Toast IDs and a qualifying item in the scheduled window before counting coverage. Shared logins, earlier activity, voids and empty tabs cannot establish a zero. Orders requests share a rate limit across both day readers, including pagination and retries. No schema, entitlement, UI, dependency or scheduling changes. The guide map belongs only in the production secret store. TST retains aggregate snapshots and disabled provider jobs. See [Experiences](../product/experiences.md) for matching rules and activation checks.

## Direct Insights navigation and Experiences labels — December 24, 2026

Desktop Insights and mobile More → Insights now open each authorized report directly. Sales Overview, Account Performance and Activity & Effectiveness retain shared filters when switching reports. Production Forecasting has one destination under Insights and keeps its independent feature check. Experiences labels the existing pass option **Prepaid Passes**, keeps **Next 30 Days** above its dated booking window and shows public BYOB fill by weekday in an expanded section. No change to ticket totals, provider access, schedules or database schema. TST only.

## Experiences in Echo Analytics — December 23, 2026

Echo organization administrators with Analytics can compare completed tours and public BYOB sessions, see private BYOB revenue separately, check the next 30 days and review schedule and Toast coverage. The TST pilot uses a dated aggregate of ticket data and guide matches. Guide sales await live verification. The additive `20261223235000_echo_experiences_snapshot` migration stores a single Echo summary. The daily GitHub job and secure refresh route are disabled in TST. A future release requires the experience sync flags, read-only Sheets connection, validated employee mapping and existing Eventbrite and Toast settings in the [operator guide](../product/experiences.md). No change to guide signups, Board reports, production configuration or dependencies.

## Spirits calculators — December 14, 2026

Production → Calculators adds eleven browser-based tools for proofing by weight or volume, target batches, mingling, temperature correction, fermentation ABV, proof gallons, gauging, volume conversion and bottling. Mobile access is under More → Production. The [operator guide and DX5 reference checks](../spirits-calculators.md) describe assumptions, rounding and verification limits. Calculators use existing core CRM access for active non-taster users. Entries stay in memory while switching tools. No batch records, inventory writes, third-party connection, migration, dependency change, configuration or new feature flag. TST only.

## Transient wholesale directory entries — December 14, 2026

Neat now ignores OHLQ directory rows marked “transient” in the name or ownership field when checking a buyer’s address. A seller’s address can no longer block a valid permit match or confirm an unrelated location. The sales remain eligible for both tracked and all-spirits totals. Exact saved permits, the unique first-location rule, higher-suffix checks and the 30-day window are unchanged. No migration, historical rewrite, configuration or dependency change.

## First-location wholesale permits — December 14, 2026

A report ending in `-1` can now match a saved bare permit or alias when only one account claims the numeric base and no known address conflicts. Leading zeros are ignored. Explicit permit matches still take priority. Other suffix changes still require confirmation at the same premises. The 30-day window and product filters are unchanged. No migration, historical rewrite, configuration or dependency change.

## Wholesale purchase attribution — December 14, 2026

Purchases now match a unique full permit or a saved permit alias. A different numeric suffix requires the same permit base and a matching street address and locality from the directory entry for the reported permit. Sharing a street, ZIP code, address or official account link alone never credits a sale. Unresolved permits remain unattributed. The inclusive 30-day window and organization product filters are unchanged. This applies to live reads and new purchase processing. Existing ledger history and cached snapshots are not rewritten. No schema, dependency, environment or feature flag change.

## Retail Intelligence sales-risk thresholds and filter groups — December 11, 2026

At Risk covers 30–59 verified in-stock days without a sale. Dead Inventory starts at 60. Both use the same stock, sales coverage and reset rules. Filters group inventory, slow sales and store opportunities alongside All actions. Saved recommendations update through the existing Retail Intelligence refresh.

## Facebook Page analytics pilot — December 11, 2026

Echo administrators can switch between Instagram and Facebook in Social Media Analytics. Facebook shows 7-, 30-, and 90-day content views and reactions with reported-day coverage, current follower count, and lifetime metrics for recent Page posts. The server reads the selected Page using a dedicated read-only Page token kept in `FACEBOOK_INSIGHTS_PAGES`. Enabled in TST for verification. No migration is required.

## Retail replenishment alerts — December 11, 2026

Retail Intelligence shows **Restock** when a product with bottles still on hand has been below the store’s reported minimum for 10 consecutive days. **Out of stock** requires 10 consecutive days at zero. Both require at least one verified case of the same product in the store’s assigned GPT or GRN warehouse. The same rule applies in All actions and to the linked Out of stock dashboard count. No migration or manual refresh is required.

## Analytics dashboard and report navigation — December 11, 2026

Analytics now has a visible Social Media Analytics destination for Echo administrators. Sales, Account Performance, Activity & Effectiveness, Relationship execution, and Production Forecasting use shared KPI cards and charts driven by their existing data, alongside their detailed tables and CSV exports. Missing coverage stays visible, and the design adapts to mobile.

## Instagram Insights pilot — December 11, 2026

Echo administrators can switch between Echo Spirits, The Bar, and On the Vine in **Analytics → Instagram Insights** in Neat TST. Each account shows its own recent feed posts and Reels and indicates when its Meta connection is pending. The page fetches Meta Insights on demand and identifies the retrieval time. Missing fields display as unavailable. Instagram provides the per-post follower breakdown in its own post Insights. The TST deployment uses the server-side `INSTAGRAM_INSIGHTS_ACCESS_TOKEN` secret and the account-specific Meta grant. This pilot has no scheduler, historical storage, or publishing controls.

The account dashboard opens with headline metrics, an activity chart with exact interval values, and a follower breakdown. Select 7, 30, or 90 complete Instagram reporting days or open the comparison table to see all three together. Meta supplies account-level views and interactions, current followers, follows, unfollows, and net follower change on demand. Ninety-day unique reach and engaged accounts remain unavailable because separate request windows can overlap in audience.

## Stock availability in Retail Intelligence — December 9, 2026

Dead Inventory requires 45 verified in-stock days without a sale. A confirmed stockout restarts the count and days with missing or unreconciled data do not count. The Recently restocked filter and each store's Intelligence tab show how many verified selling days have elapsed. The next intelligence refresh updates saved recommendations and fit scores using the existing stock and sales records.

## Ohio retail placement shadow forecast — December 9, 2026

The optional OHLQ post-import processor forecasts 60 stocked days of net retail sell-through for exact Echo agency–SKU pairs using verified Ohio and store history. It detects placements from reconciled inventory, freezes an earlier forecast, and compares the outcome with a statewide baseline. A read-only report shows coverage, forecast errors, and corrected outcomes. The additive migration and `RETAIL_PLACEMENT_SHADOW_ENABLED=false` configuration are included in the local implementation. Release and activation await separate authorization. [Model and review guide](../engineering/retail-placement-shadow.md)

## Placement evidence on retail accounts — December 8, 2026

**Products to investigate** on Ohio retail accounts uses the same product eligibility, retail sell-through and Ohio craft comparisons as the Placement tab. Past placements show observed store sales and available inventory history. First-observed placements show statewide sales per 30 stocked days for the same SKU. The account panel links to Placement for that store.

## Retail Placement evidence — December 8, 2026

Retail Intelligence now shows eligible products missing from a store’s latest confirmed Ohio assortment. Past placements lead with measured retail sell-through per 30 observed in-stock days. First-observed placements use the statewide rate for the same SKU. The tab shows supporting Ohio craft products of comparable style and price where verified sales are available, with product sources and coverage dates. Search and the existing account, visit and follow-up workflows carry store and product context. No migration or new refresh job is required.

## Supplies barrel purchase discovery — December 8, 2026

The Production purchase scan also looks for procurement correspondence about empty, used and filled barrels before a Dx5 alert or catalog match exists. It recognizes barrel, cask, cooperage and BBL wording in a buying context. Existing authenticated confirmation requirements still govern which purchases open a Supplies card.

## Account search by address — November 25, 2026

Find Retail and Restaurant accounts by street address, city, county, state, ZIP, or a combination of address details. This works in Account Search, both account directories, and account pickers for Log Visit and scheduling. No migration is required.

## Supplies freight and recent email — November 25, 2026

Recent watched-order replies and freight notices have a separate 15-minute production check. Older email retains its six-hour cadence. Authenticated vendor messages and their matching bills of lading enrich one shipment. Ward lookup requires approved API access for the configured tenant. TST automatic processing stays paused.

## OHLQ search from wholesale purchases — November 24, 2026

Item codes in Tracked products and All purchases open OHLQ search results for the exact code in a new tab.

## Wholesale account purchase prices — November 24, 2026

Recent OHLQ Purchases shows the latest imported OHLQ wholesale price per bottle for each exact item code in both the tracked and all-products lists. Purchases without a usable Brand Master price show **Unavailable**. Prices may differ from what the account paid.

## Default Log Visit outcome — November 24, 2026

No action needed appears first and starts selected on new sales visits. Selecting another outcome replaces that default. Choosing to save a next step uses Follow-up needed in place of No action needed.

## Log Visit actions at the end of the form — November 24, 2026

Cancel and Save visit appear after the last field in Log Visit. Scroll to the end to save after reviewing the visit details and any photo proof.

## Faster Log Visit — November 23, 2026

New sales visits require notes and at least one outcome. Outcomes and sales status stay visible, with No change selected by default. The voice note option and retail shortcut were removed. Optional photo proof starts with one chooser and adds another after each selection, with support for more than three photos.

## Restaurant Opportunities product eligibility

Echo Settings now shows **Include product** and **Exclude product** in Restaurant product strategy. Existing priority-zero settings are honored as exclusions, and a product can be included again in the same editor. Verified style still informs comparability. Settings changes that affect scoring mark assessments for refresh.

Delisted and A3A DIST-only products are omitted from the strategy editor and from Restaurant Opportunities scoring and its Intelligence purchase timeline. Manual exclusions apply in the selected market. Raw purchase history and existing pursuits remain available. This correction uses the existing product settings and assessment refresh path without a database migration.

## Field workflow performance

Log Visit opens with a small set of account suggestions or the account already supplied by the entry point. It loads contact choices for the selected account and gives immediate search feedback with a retry for failed lookups. My Schedule has a direct mobile Log Visit action. The visit confirmation and My Schedule show their primary content while related work and organization summaries load. Visit history reads display fields and loads gallery images when opened.

Sampled visit timing records use random correlation IDs and fixed phase, duration, and outcome fields. See the [field performance validation](field-performance-validation.md) for environment checks, measurements and the Vercel log queries. No database migration is required.

## My Schedule order — November 23, 2026

Route planning now follows the personal schedule and assigned tastings. Search and unassigned work come before Explore opportunities and Team activity and performance. The organization-wide events list follows both insight sections.

## Echo sales account access — November 23, 2026

Echo Settings no longer has an Account states switch. Echo salespeople can browse and work with Retail and Restaurant accounts across states, subject to their existing permissions. Restaurant creation and Log Visit accept any valid U.S. state. Sales Analytics shows Echo products across markets and identifies where source coverage is unavailable. Addresses and geographic filters are still available. Scheduled restaurant research, Ohio reporting and other data integrations retain their existing market rules.

All 1,626 tests passed, including Echo session access, cross-state Restaurant creation, account validation and organization-scoped nearby visit history. Matched browser fixtures at 390 × 844 and 1440 × 900 verified the removed settings control, retained Ohio Vendor ID disclosure and feedback, and 51 address choices in both Restaurant creation forms with Ohio as the default. Both layouts fit without horizontal scrolling. The browser checks used synthetic data.

## OHLQ daily load fallback — November 23, 2026

Production keeps the Vercel morning load and one GitHub fallback at 9:47 a.m. Eastern. The automatic runs share a lock and check required sales, inventory and downstream data before installing the browser or importing. Complete saved data skips another full load. A confirmed gap permits recovery and the existing final verifier checks the result. An unavailable database check retries and never authorizes another import by itself. Manual imports remain available. TST's disabled schedules and both application versions are preserved.

## My Schedule dashboard panels — November 23, 2026

Explore opportunities and Team activity and performance are always expanded in My Schedule. Both headings are static, and their contents are available as soon as the dashboard loads.

## First-pass restaurant research location matching

The research prompt and shared location validator recognize a public street number inside an Ohio permit’s inclusive range or on its explicit house-number list. Ohio city abbreviations and verified alternate locality names can match within the same ZIP. Research still requires an exact venue verdict, cited location evidence, the same state and ZIP, and an equivalent full street with any unit required by the permit. Saved permit addresses and prior research history are preserved.

The read-only replay recognized 18 city-only declines, six licensed ranges, and one explicit number list. It flagged 81 previously approved responses for review because street, unit, number or ZIP details were incomplete or conflicted. The replay used saved results and did not submit new research.

## Retail Inventory restriction labels

Retail Intelligence, the retail account’s Product opportunities, and Current Inventory show **Restricted** when OHLQ reports restricted coverage for the store and product, including rows supplied with a numeric minimum of zero. On-hand counts stay visible. A reported zero for other coverage groups still displays as a minimum of zero.

## Automatic restaurant research recovery — November 23, 2026

Carry forward the production worker fix within **0.10.0-dev**. Each research step uses Echo Spirits’ configured account states. The worker can continue other jobs while an OpenAI response remains pending, retains response IDs for reconciliation, and stops after the selected pilot settles. TST research schedules and provider activation settings stay disabled.

## Retail Intelligence 90-day sales — November 23, 2026

Every Retail Intelligence recommendation filter and the Product opportunities table on retail account pages show **Sales · 7 / 30 / 90d**. The 90-day figure sums retained Echo counter and wholesale bottles, including returns, through the latest complete sales report on or before each recommendation’s inventory snapshot date. Each row labels partial or unavailable history, and a confirmed zero requires coverage for the full window. This is a read-only display change using existing sales and coverage records.

## Production Supplies email freshness — November 21, 2026

Each scheduled Supplies batch checks recent replies on watched orders before processing older mail. The six-hour schedule, two-mailbox batch limit, provider consent and saved catch-up cursors are preserved. Supplies shows an email coverage warning when a connected mailbox is overdue or has yet to complete its first recent check.

Authenticated supplier replies can match the same purchase across authorized mailboxes through stable message references. A verified payment receipt clears a payment hold and leaves an unshipped order **Awaiting shipment**. Supplier promises to send a bill of lading stay distinct from an actual shipment or arrival. Retained email evidence is refreshed through a bounded, audited path. TST automatic processing remains paused.

## Echo Item Sales reporting adapter — November 20, 2026 (TST preview verified; history pending)

Prepare a direct Neon source for the existing four bottle-sales dashboard pages. An additive Echo daily-evidence table and fixed-Echo reporting/status views preserve the ten Item Sales fields, signed monthly quantities, current dimension labels and verified A3A fallbacks. Daily row counts, signed totals and deterministic fingerprints must match explicit source receipts; missing/changed days block the monthly cutoff. The report emits no sales rows until contiguous certified history from January 2025 supports a matched current/prior-year comparison. The receipt table can retain earlier dates without extending the dashboard horizon.

The exact migration passes an isolated production-derived PostgreSQL **17.12** rehearsal, **15 SQL domain scenario groups**, and **15 invalid-receipt cases**. All fixture changes roll back; **635 existing Echo summary rows** remain unchanged, with **zero coverage receipts and zero fixture rows** retained. An actual restricted login reads the reporting/status views and is denied a raw sales-table read. The empty report and `AWAITING_CERTIFIED_HISTORY` status are expected. Prisma **6.19.3** schema validation passes. See the [validation record](echo-item-sales-reporting-validation.md), [integration contract](../engineering/echo-item-sales-reporting.md) and [SQL fixtures](../../tests/echo-item-sales-reporting-fixtures.sql).

The exact migration, matching Prisma ledger receipt and reporting grants are now applied atomically to verified shared TST on PostgreSQL **18.7**. Before/after checks retain **632 Echo rows, 866 retail bottles, 599 wholesale bottles and zero coverage receipts**. The actual existing TST reader successfully reads report/status, with zero report rows, `AWAITING_CERTIFIED_HISTORY` and `Comparison_Ready=false`; effective raw/evidence/private-coverage reads and report updates are denied, and an actual raw-table probe returns `42501`.

Fresh local gates pass on **Node 24.22.3**, not Node 22: Prisma **6.19.3** validation/generation, TypeScript **5.9.3** no-emit checking, and Next.js **16.3.8** optimized Webpack build with **17 static pages**. Source inputs and the shared Prisma client are unchanged. The reusable [Neon TST bottle-sales source](https://datastudio.google.com/u/1/datasources/c39e0d9b-fab7-45c1-bf80-81e468b562c5) authenticates over SSL with the existing restricted TST credentials; field types and all **23 fields** are verified, including the Product and five matched-YTD calculations with preserved field IDs. No certificate upload was needed.

Application **`29bc495975ecf80b4fb4524b6baa8f8f50222f6b`**, tree **`ddb4b0290eb6f72176cfc03a4c3296a5614faa9b`**, is published to `neat-tst/tst`. Exact Vercel deployment **`dpl_9KYYek2tKduJ588VoGjJNYtAveqX`** is READY at **2026-11-20T21:21:07.247Z**; the actual project runs **Node 24.x**, and its Next.js 16.3.8 Turbopack build passes in **59 seconds**. Exact-deployment and canonical TST health return HTTP 200 with the expected connected `neon-neat-tst` database and `test` environment. Version remains **0.10.0-dev**.

Saved inventory in the separate [Looker preview](https://datastudio.google.com/u/1/reporting/450b366c-ea69-4d8e-a6d9-f113d11ea513) confirms **four sales charts on Neon `ds58`**, **four status cards on Neon status `ds59`**, original Item Sales `ds28` on **zero charts**, and unchanged production Bailment `ds54` on **15 charts**; other sources are unchanged. All four pages show **History pending**, with valid empty Monthly/Product/Agency tables and Channel Vega output. Monthly/Channel raw-field formulas and the **Total bottles** label are corrected; the valid **Neon bottle exclusions** filter has exactly two explicit AND exclusions (`3150B`, `3750B`) on all four sales charts. Main/status sources contain **23/13 fields**. The [field manifest](../engineering/echo-item-sales-looker-fields.json) preserves the original six calculations and adds the separate status formula and saved wiring. Final full-report reload in View mode and screenshot-based visual QA pass on all four pages, with legible status and no overlap, System Error or missing-field errors. Agency display labels are **Agency** and **Agency ID**, preserving text identifiers, totals and filters.

History reconciliation and production reporting release remain pending. The preview reads TST, independently of the separately running production backfill. This adapter implements **no receipt writer** and changes no importer, workflow, schedule, dependency or package version; the external Codex task must integrate validated receipts for historical, zero-sale and future daily loads. Unrelated TST pilots remain intact. This reporting change leaves production application/database and the existing production dashboard unchanged.

## Permanent Echo bottle-sales retention — November 20, 2026 (TST)

The owner chose permanent retention for Echo Spirits sales while preserving the statewide 30-day operational window. Both existing daily raw sales tables now exempt only exact vendor `Z90399001` from age-based cleanup. All Echo products, signed returns and zero quantities are retained; same-date source correction still replaces that date atomically. The shared cutoff validates direct/environment inputs and dates before constructing either deletion, and both normal/post-import logs describe the separate policies.

The existing **0.10.0-dev** TST cycle, disabled schedules, source importers, statewide completeness checks, recent-sales windows, tenant/product scope, migrations and dependencies are preserved. No additional archive table, UI, provider download, historical backfill, dashboard cutover or production promotion is included. Older Echo-only dates remain incomplete for consumers requiring the full statewide source receipt.

Technical scope: `lib/ohlqAnnualSalesRetention.ts`, retention logging in `lib/ohlqAnnualSalesWorkflow.ts` and `scripts/backfill-ohlq-annual-sales.ts`, focused retention/import/recent-sales/wholesale-coverage tests, and the [retention guide](../engineering/echo-sales-retention.md).

Pre-publication validation on Node **22.23.5**: 13 focused retention/backfill/date tests and 32 affected import/recent-sales/coverage tests pass (overlapping scopes are not added to the full count). The full run passes **1,578 tests**; five unchanged browser fixtures cannot launch in the local environment. Their test and two directly tested modules are byte-identical to the previously passing [hosted run 44605137359](https://github.com/echospirits/neat-tst/actions/runs/44605137359); this is prior evidence, not a fresh full-suite pass. Strict typecheck, Prisma generation, optimized Webpack build and diff checks pass. The default local Turbopack build rejects the external dependency symlink; no build configuration is changed.

A separate synthetic database on an expiring TST child branch passes PostgreSQL **18.7** SQL predicate, exact-vendor, boundary, replay, next-day expiration and transaction-rollback assertions. The Prisma service is covered by the stateful tests; a direct live Prisma integration attempt could not reach the database over TCP and is not claimed as passed. No shared-TST or production data was pruned, and no provider load ran. Independent scope/correctness review passes; delivery is limited to TST under the existing release process.

## Bailment daily-load readiness — November 20, 2026 (TST)

The normal daily persisted-data verification now requires a complete current native Bailment reporting snapshot for the existing enrolled source-worker scope. It checks the dashboard view's latest request, configured history through the frozen observation date, native report/schema/all-selection provenance, organization timezone and persisted line count. Fresh forecasting data cannot hide missing, stale or incomplete dashboard data. Reporting verification remains independent of forecasting inputs and invoice policy; unchanged-content refreshes and downloads completing after midnight retain their original request-date semantics.

This read-only correction preserves last-good reporting, existing warning policy, disabled TST schedules, unrelated pilot work and version **0.10.0-dev**. No schema, dependency, provider, credential or UI change is included.

Validation: **30 focused readiness/verification tests** and strict TypeScript checking pass on Node 22. Regression coverage includes missing/stale reporting with fresh forecasts, full persisted rows, current-snapshot ordering, frozen-date midnight boundaries, independent forecast failures and excluded organizations. This validation does not claim another provider download or database write.

## Direct Bailment reporting — November 19, 2026 (TST)

The owner requested a direct Neon connection for the Board KPIs dashboard. Runtime **`00c6e9c5a99136147489838a0b724466ad8e3b7d`** is delivered within the existing **0.10.0-dev** TST cycle: the native Bailment PO and Invoice download publishes typed invoice lines before forecasting applies exclusions or date clipping. Reporting and forecasting retain their completed work independently, and reporting failures appear in the existing refresh result. The additive reporting tables preserve all 21 native fields and original cell values; an Echo-only view supplies the existing field names and source retrieval/range metadata for Looker Studio.

The canceled CSV archive runtime and download button remain retired. Its retained report is used only for the guarded one-time seed. The existing native download supplies both reporting and forecasting. No additional Neat control, dependency, scheduler activation or production promotion is included. Existing disabled TST schedules, package version, unrelated pilot work and the live dashboard remain unchanged.

Integrated validation against TST `005fb034` passes **1,567 tests / 78 suites**, strict typecheck, Prisma generation and the optimized build, preserving the subsequent OHLQ retry/notification work. The reviewed migration and guarded seed have committed on the isolated rehearsal and shared TST. All **6,202 rows**, **130,242 typed cells**, original values, 86 monthly totals and source metadata reconcile exactly with the retained November 18 acquisition. The dedicated reporting login authenticates and reads the Echo view, rejects a private-table query, and has no other public relation read or relation write privileges.

Exact-runtime [Actions run `44605137359`](https://github.com/echospirits/neat-tst/actions/runs/44605137359) passed fresh November 19 Bailment and Distribution Center download validation with **zero database writes**, plus five report-control tests. Vercel deployment `dpl_BPj76bSvJ5sD1qPoJh5t3kusjZWw` is READY for runtime `00c6e9c`; both the exact deployment and canonical TST health endpoints return HTTP 200 with the expected connected `neon-neat-tst` database and `test` environment. The fresh download-only validation did not replace the retained reporting snapshot.

The separate Looker test report passed acceptance on November 20 with a working SSL Neon source, one-hour freshness, all 11 original Bailment charts and two dynamic source-time cards. Month, invoice-date metrics, quarter and relative-period rules are preserved. Original Item Sales exclusions remain separate from the Neon filter: Core Revenue uses direct/group scope, Sales Stats uses explicit page scope with quarter inheritance, and there is no report-wide filter. Actual-role reconciliation passed all seven checked date windows, and all seven report pages rendered without invalid-filter or System Error messages.

The subsequent one-time native TST publisher test passed in [run #277 (`44748621091`)](https://github.com/echospirits/neat-tst/actions/runs/44748621091) on checkpoint `8f1792105606f4d0e6090033d348ce58d2d4ff72`, with unchanged runtime. It published a new complete **6,222-row** report acquired **November 20, 2026 at 8:57:57.372 a.m. Eastern**. Actual restricted-role reads verified the new snapshot, source ordinals, required/provenance fields and financial calculations. All four Core Revenue and seven Sales Stats financial cards then matched the new reconciliation; both source-time cards advanced to November 20, 8:57 a.m., without loading/error states. Native publication through dashboard display is accepted. The focused job completed successfully without enabling TST schedules or changing production, the original dashboard or other spreadsheet-backed sources. [Implementation guide](../engineering/bailment-reporting.md) and [current validation](bailment-direct-reporting-validation.md) distinguish the historical bootstrap/download-only checks from this real publisher acceptance.

## OHLQ notifications after recovery — November 19, 2026

Delivered to main **0.10.2** (`393ea583`) and TST **0.10.0-dev** (`6c64e4e9`) under the owner's hotfix authorization, with both versions retained. Group the daily report dates into one load, retry temporary setup/download/database transport failures within safe read or fixed-value status boundaries, and require a separate read-only persisted-data verification job. A failed attempt with independently verified current data is a warning; missing, incomplete or unverifiable required data still fails after bounded checks. Both deployments are READY/healthy; full suites, strict typechecks/builds, exact Node 22 CI, outcome fixtures and real loads pass. Production verification passed all 17 checks and TST all 21, with zero issues or warnings. Preserve typed optional lookup/stale-publication warnings, the paused TST daily schedules, and existing focused maintenance behavior. No schema/dependency/version, hosted secret, notification preference or UI changes. See [scope and validation](ohlq-outcome-notifications-2026-11-19.md).


## Native Bailment financial storage withdrawn — November 18, 2026

The owner canceled this feature as unnecessary. Restore the existing OHLQ forecasting download/import and job reporting to their pre-feature behavior; remove the financial capture service, Admin status/download control, CSV endpoint and feature-only tests/operator tooling. The prior capture, native-format compatibility change and associated Data Status layout change are backed out. Unrelated TST work, package version, dependencies, hosted settings and disabled automatic schedules remain unchanged; no production promotion is included.

Retain the already-applied additive migration, three dormant Prisma models and existing saved report as rollback-compatible history; no database or financial data is deleted, and the application no longer reads or writes those records. [Historical implementation and rollback receipt](bailment-financial-storage-validation.md).

Rollback validation passes **54 affected checks**, the complete **1,480 tests / 77 suites**, strict typecheck and optimized build. Application/UI/downloader/runner/test files match `44db99f0` exactly. Retained financial schema is TST-only history and is not authorization to promote the canceled tables or migration to production.

## Scheduled-job usage controls — November 17, 2026

Delivered TST application **`3227bed2`**, version **0.10.0-dev**, and selective production **0.10.2** application **`7437cb7d`** are READY/healthy. Full suites (TST 1,551/main 1,376), both typechecks/builds and required exact-candidate CI pass. TST daily OHLQ/Supplies/research cron triggers are removed; Supplies and retail/manual wholesale research flags read back false, and the automatic wholesale research disablement update succeeded. Supplies automatic timing is six hours in both repositories. Exhausted Vercel Workflow quota returns `ThrottleError`: the new production timer remains STARTING, old TST cancellation was rejected, and completed handoff/executed six-hour cadence/provider freshness are unverified. The local production tag is not remotely published. Versions and unrelated TST work are retained. [Exact scope, identities, timing and limitations](scheduled-job-usage-2026-11-17.md).

## OHLQ runner compatibility recovery — November 15, 2026

Pin the five Playwright ingestion/verification workflows to Ubuntu 24.04 after Ubuntu 26.04 browser installation failures. Existing branch versions, job/environment guards, dependencies and application behavior remain unchanged. Verify TST before selective main promotion and recover missing report dates. [Scope and validation](ohlq-runner-compatibility-2026-11-15.md).

## Social Publishing retirement — November 17, 2026

Owner canceled the pilot and requested complete removal from neat-tst and its dedicated support systems. Removed Social routes/UI, provider/token/media runtime, scheduling and cron, feature/navigation controls, Worklist special handling, dedicated tests/scripts and active setup guides. Applied migration history stays preserved; a guarded inverse migration retires only the Social schema/data and tenant feature/settings. Shared Supplies/Workflow/Blob/Calendar infrastructure, later OHLQ work, version and production/main remain unchanged. Implementation validation, TST delivery and external cleanup status are tracked in the [retirement receipt](social-publishing-retirement.md); completion is not inferred from source removal.

Application `9c557165` is READY/healthy on TST after **1,480 tests / 77 suites**, typecheck/build, rehearsed and applied exact-target retirement, protected-record/schema readbacks and signed-in desktop/mobile checks. Social tables/connections/settings, all 16 Social Vercel variables, the empty dedicated Blob store, dedicated QA branch/snapshots and old local pilot artifacts are removed. Social page/OAuth/cron routes return 404. No Social Workflow run exists to cancel; shared infrastructure and unrelated current job controls remain intact. On **2026-11-17**, the owner explicitly approved dedicated Meta app removal and completed password confirmation. Meta returned to All Apps with only the two preserved Live Events apps; Neat app `1934786264572681` is absent. Meta reports user-token invalidation and contact-email restoration availability; no permanent hard purge or independent token API test is claimed. The owner-requested retirement and dedicated support-system cleanup are complete, with no remaining owner action. This closeout is documentation only.

## Production Supplies — 0.10.0-dev (TST only)

Owner revision November 12: Supplies becomes a single status dashboard for Dx5-alerted materials, with one card per material/location and replenishment cycle. Repeated usage alerts update that card; dismissal persists for the cycle, and completed relevant delivery removes it. Only Dismiss remains in the operational UI. Tabs, history, manual entries, catalog and record editors are retired from the user flow. Automatic matching/tracking is restricted to watched materials; unrelated retained records and evidence remain intact. Dx5/Ollie retain inventory planning and lead-time responsibility. No schema change, receipt, inventory-ledger or accounting write is included.

Owner-authorized November 11, 2026. Verified starting TST `0d9a17dd`; production remains the separately released 0.9.2 state. [Plan](0.10.0-plan.md), [validation](production-supplies-validation.md), [guide](../production-supplies.md). Historical entries and unrelated TST pilots below remain preserved.

Final application [`f425e365`](https://github.com/echospirits/neat-tst/commit/f425e365c8c54f6539b1ac8017a7bfd2bd6eb7d8) is TST **READY** at exact tested tree `8c6e15a2`. The owner-approved migration, Echo pilot, Joe’s Production membership and supply-only scheduler are active. One-time authorized business evidence populated three order candidates, two needs, five shipment references and two review sources. The approved replacement Google client is installed; Joe's own read-only Gmail consent and initial live source extraction pass, with historical import continuing. Karl/Nikhil need actual accounts and their own consent. Continuous carrier API tracking still requires separately approved credentials/fees. [Current evidence](production-supplies-validation.md).

- Follow-up acceptance corrections: owner-reviewed invoices reconcile every validated line without changing raw SKUs or manual corrections; warning stock/thresholds are visible; original Gmail links remain owner-only; a dedicated canonical-host OAuth callback preserves the signed-in session without changing Calendar settings.
- Navigation groups **Supplies** and **Forecasting** under **Production** in the sidebar and mobile More menu, retaining existing routes, feature gates and role access.
- Shared incoming/ordering/attention/review/history workspace; manual orders and needs, line-level classification and narrowly scoped remembered rules, catalog, owner/notes, linked replenishment, partial receipts and explicit need resolution.
- Existing organization teams identify Production membership independently of role, operational permissions and mailbox consent. Tenant entitlement `PRODUCTION_SUPPLIES` defaults disabled and is excluded from broad TST auto-enablement.
- Dedicated read-only Gmail OAuth and durable historical/incremental ingestion, PDF/image/text extraction through the existing AI provider, normalized source/audit evidence, per-mailbox status and retries. Communications remains retired.
- EasyPost parcel tracking adapter, initial/due polling and authenticated webhooks; source/precision/history-aware arrivals, stale-result retention, source-time ordering, return warnings and deduplicated in-app notifications. Freight and supplier references are retained with explicit unsupported-automation status.
- Additive migration `20261112010000_production_supplies`; guarded setup script requires explicit nonproduction identity and reviewed checksum. No existing data deletion, dependency upgrades, inventory ledger or accounting mutations.
- New `/api/cron/production-supplies` daily Vercel fallback and gated 15-minute GitHub Actions trigger plus server-only supply mail/tracking configuration. Feature activation is separate from provider readiness. Live mail/tracking acceptance remains dependent on owner mailbox consent and a tracking account with approved fees. No new subscription or tracking registration was purchased.


Scoped **0.9.2** is released to TST and production. Every authorized manual forecast refresh downloads current warehouse inventory and appends timestamped history. Actual native 2802B is 37 GPT | 18 GRN in both environments; all prior facts, sales/shared-inventory boundaries and 3150B sales exclusion are preserved. The exact index migration passed isolated rehearsals and live readbacks; the owner specifically approved production application. Both apps are READY/healthy, with passing suites/typechecks/builds and exact Node 22/npm 10 CI. Published [v0.9.2](https://github.com/echospirits/ohlq-field-crm/releases/tag/v0.9.2) points to exact production application 0f890cc0063bfa94cec16874c2135a9767a8e37e. See [notes](0.9.2.md), [validation](0.9.2-validation.md), [checklist](0.9.2-checklist.md) and [plan](0.9.2-plan.md). Development remains frozen; unrelated TST pilot work remains unreleased and excluded from main. Earlier closeout entries below remain historical.

Scoped **0.9.1** is released to TST and main under the owner's automatic-refresh authorization. Production application `8213292340562cd27781f21afe5988cb17e10221` and TST application `c7bdd30baee4f6dcc6f7826a0a6019c61a2a3bb3` are READY and healthy; real refresh requests in both environments complete `SUCCEEDED`. The dedicated runner now uses the daily job's empty-only optional-key wrapper and accurately includes delivery in its aggregate partial-result label. No new migration, dependency graph, model, entitlement or broad import. [Plan](0.9.1-plan.md), [validation](0.9.1-validation.md), [checklist](0.9.1-checklist.md). Published [v0.9.1](https://github.com/echospirits/ohlq-field-crm/releases/tag/v0.9.1) is verified Latest at 20:11 UTC and points to the exact production application. Development remains frozen; unrelated TST work remains excluded from main.

Historical 0.9.0 closeout: automatic Production Forecasting refresh was released to production as application `13110b06c942ae57faf24fdc8da1b2383f1cacfd` / [v0.9.0](https://github.com/echospirits/ohlq-field-crm/releases/tag/v0.9.0). At that acceptance, stable TST `fead667b928b664d90691ef47eec4bccd3b507ad` was healthy but its button was disabled pending owner-assisted runner-credential setup, so TST live-provider acceptance was not claimed. That activation gap is resolved by the verified 0.9.1 TST run above. The [0.9.0 plan](0.9.0-plan.md), [validation](0.9.0-validation.md) and [checklist](0.9.0-checklist.md) retain the earlier evidence. No broader development cycle is opened. Unrelated TST entries below remain preserved and excluded from production. The following 0.8.0 closeout statements are historical.

**0.8.0** Production Forecasting warehouse balances are owner accepted and released to both TST and production. Exact production application `3a21899c523c52c226b8ee3d905abbbe057504d5` is READY with verified production/database health. [Release notes](0.8.0.md), [completed checklist](0.8.0-checklist.md) and [validation](0.8.0-validation.md) record the selective scope and completed gates; verified release [v0.8.0](https://github.com/echospirits/ohlq-field-crm/releases/tag/v0.8.0) points to the exact production application; documentation-only TST closeout delivery follows. Stable **0.8.0** is retained and no new development cycle is opened. Existing TST-only Tasting Management features, migrations and unrelated maintenance below remain unreleased and excluded from production.

- Verified starting TST: `9b30b2bdee2d2175fbf5b4235729c8297907ffb9`; production: `a1156b57ac7c902117fe2aa82717e63760234793` (application `f7188859837c9ae93fcef47547e7eb657cb40456`, tag `v0.7.3`). Actual comparison contains 115 pre-existing TST-only file differences, preserved rather than proposed for production.
- [0.8.0 plan](0.8.0-plan.md), [completed release checklist](0.8.0-checklist.md), [validation](0.8.0-validation.md).

- Prior production 0.7.3 application: `f7188859837c9ae93fcef47547e7eb657cb40456`.
- [0.7.3 release notes](0.7.3.md), [checklist](0.7.3-checklist.md) and [validation](0.7.3-validation.md) record exact-candidate validation, deployments and live forecasting/sales-exclusion acceptance.
- Historical [0.7.2 release notes](0.7.2.md), [checklist](0.7.2-checklist.md), [validation](0.7.2-validation.md) and [OpenDock recovery receipt](0.7.2-opendock-reliability.md) remain preserved.
- Unrelated TST tasting features, migrations and maintenance below remain unreleased and excluded from main. Their earlier version and delivery statements are retained as historical evidence.

## Changes

### Forecast refresh runner hotfix — November 10, 2026 (0.9.1 released to TST and production)

- Empty optional operational-key values now use the canonical tenant-key fallback; nonempty malformed dedicated keys still fail closed. The partial-result label includes delivery checks. Package/lockfile changes contain only version metadata.
- TST request `cmwb3fyum0001ic07g08ilidh` / [workflow 42887415686](https://github.com/echospirits/neat-tst/actions/runs/42887415686) completed `SUCCEEDED` at 19:41:29 UTC with fresh successful GPT/GRN delivery checks. Production request `cmwb3vzro0001i3071svimlv8` / [workflow 42889488757](https://github.com/echospirits/ohlq-field-crm/actions/runs/42889488757) completed `SUCCEEDED` at 20:01:49 UTC using retained successful daily OpenDock observations; no fresh production OpenDock retrieval is claimed.
- The owner approved and saved only the TST Vercel–Neon **Create Database Branch For Deployment → Production** setting as disabled, preserving explicit TST `DATABASE_URL` and other configuration. TST deployment `dpl_5snAthnQ1vwqcS2b2XkfnkkQZphW` is READY. No Neon branch deletion, new encryption key, credential repair, migration, model change or broad sales/shared-inventory import is included. See [0.9.1 validation](0.9.1-validation.md).

### Automatic Production Forecasting refresh — November 10, 2026 (released to TST and production; 0.9.1 closes TST activation)

- Replace the normal source-upload section with an Admin refresh button that downloads forecast reports and saves new forecasts in the background. Search/horizon stay in place; queued/running/complete/partial/error/timeout and retry states are explicit. Sales remains read-only.
- Dedicated forecast-only dispatch reuses existing credentials and provider serialization. It coalesces requests and preserves tenant scope, requester authority, daily operational snapshot dates, statistical model and 3150B sales exclusion. No annual sales/shared-inventory workflow runs.
- Additive request-tracking migration and compatible User tenant identity index; no unrelated schema, dependency, entitlement or provider-account change. See [plan](0.9.0-plan.md), [validation](0.9.0-validation.md) and [checklist](0.9.0-checklist.md).

### Production Forecasting warehouse balance — November 10, 2026 (released to TST and production)

- Immediate demand is split **GPT | GRN** using existing agency allocation (1/3/5 → GPT; 2/4 → GRN). New DC inventory and inventory-minus-demand columns use the same pair order. Positive excess includes a plus sign; negative shortfalls remain signed and red. Statistical forecasts/planning targets are unchanged.
- Daily inventory comes from the dated Power BI **Inventory Management / DC Inventory** native export. Each warehouse includes **Quantity + Picked**; GPTR/GRNR are excluded. Actual source date, retrieval time, provenance and independent warehouse failures are retained. Missing/stale data is unknown, never zero or an actionable shortfall.
- My Schedule shows every current product/warehouse shortfall for Echo Admins and Sales under the existing forecasting entitlement. Product links preserve schedule day/week return context. No transfer is created or recommended automatically. TASTER and other tenants cannot read the widget.
- Additive migration `20261110010000_production_warehouse_inventory` introduces tenant-scoped daily inventory observations/checks. No sales-product selection, sales/shared inventory data, dependency, provider credential, hosted configuration or entitlement change. 3150B remains sales-excluded.
- TST application **`4575e40950881e8882e176abe748df442ba9700e`**, tree `c6ebc59ade4e4c525c777e38b2944e75db2139c4`, is READY and healthy at test/neon-neat-tst. Full suite 1,218/76 plus final affected checks, strict typecheck/build, migration rehearsal/readback, Node22/npm10 clean-install CI and signed-in 390px/1440px affected-flow acceptance pass. Live scoped provider acceptance verifies 18 products/36 current warehouse balances and five GPT shortfalls, zero GRN. 3150B remains sales-excluded with no shared inventory rows. [Validation and limits](0.8.0-validation.md). The owner accepted TST review and authorized selective production release. Production application `3a21899c523c52c226b8ee3d905abbbe057504d5` is READY with correct production/database health; exact-candidate CI, 1,125 tests/77 suites, typecheck/build, additive migration and live provider/Admin mobile/desktop acceptance pass. This feature is released as stable 0.8.0 to both environments. Verified release [v0.8.0](https://github.com/echospirits/ohlq-field-crm/releases/tag/v0.8.0) points to the exact production application; documentation-only TST closeout delivery follows. TST-only tasting work and unrelated maintenance remain excluded.

### Production Forecasting vendor bailment scope — November 9, 2026 (released)

- Released to both `neat-tst/tst` and production/main as **0.7.3**: use all active organization-vendor A3A BAIL items in Ohio Forecasting, including sales-excluded 3150B, without changing sales-product decisions or shared inventory/sales filters.
- Source imports, immutable forecasts, detail and Current Demand share the scope. Missing identities remain EXCLUDED/inactive; no existing identity is promoted. No schema/migration, dependency, entitlement, provider or hosted-configuration change.
- [Release notes](0.7.3.md), [validation](0.7.3-validation.md), [checklist](0.7.3-checklist.md). Live TST and production readback confirms 3150B remains EXCLUDED with zero shared inventory rows. All unrelated TST-only entries below remain unreleased and excluded from main.

### OpenDock lookup recovery — November 9, 2026

- Owner-authorized TST and main reliability correction, retaining version 0.7.2. Temporary OpenDock lookup failures produce visible warnings after safe persistence, preserve prior observations and permit independent imports to complete. Authentication, malformed-response and persistence failures remain errors.
- Bounded retries honor Retry-After; CI retains safe diagnostic codes for recurring interruptions. No schema, dependency, hosted/provider configuration or UI change. Unrelated TST work remains excluded from production.
- [Scope, validation and delivery](0.7.2-opendock-reliability.md).

### Inline assigned taster — November 6, 2026

- **User-visible:** administrators and Sales users can search/select the assigned taster directly in main Workflow / Upcoming, History and Calendar; selection saves in place. TASTER keeps a read-only name and receives no eligible-user list. Sales uses the existing `USER` role; full proposal/settings authority and the twelve-status policy are unchanged.
- **Guards:** the narrow action accepts only ID/version/assigned-user ID and reloads the stored schedule, notes, Agency and contact. Tenant/feature/active-user and eligible-target checks, optimistic lock/version, overlap/spacing, approval/manual-status resets and history reuse the canonical service. Terminal labels require authorized reopening; nonassigned Sales is directed to ask an administrator. Real Visit-backed completion remains assignment-locked. No migration, dependency, configuration, version, main or tag change; TST only, 0.7.2 retained, base `098eac18`.
- **Validation:** 51 domain and 24 initial UI/page/action checks, standalone strict typecheck and the full suite (**1,164 tests / 76 suites**, zero failures/skips, 55,398.9335 ms) passed before a bounded client focus/copy correction. Initial and final optimized builds pass, including final strict TypeScript validation. Final affected checks pass **27/27**, zero failures/skips (1,953.7148 ms), including three new handoff cases beyond the earlier full-suite total; counts are not summed. Eight retained initial browser groups and two final settled-focus/actual-Sales-copy confirmations pass, with zero errors and restored business states. Independent final source review is CLEAR. Five retained after layouts have no horizontal overflow. Assignment controls cost one complete first-viewport mobile record (two→one, +102px page height); desktop retains three (+10px). Facts remain visible/scrollable, including 200% text. See [assignment evidence](../design/tasting-inline-assignment-2026-11-06.md).
- **TST delivery:** application `ed9937de9985b6bd15a9ac0795e3909a07c7ed73` published to `neat-tst/tst`; tree `8998b47f8ca8cf65cd0f346ad89243f1bf33a293` equals tested local `d4a92db6e55452e6691ec030e55a504ef5fc2e05`. All 18 changed files used connected GitHub exact-tree publication leased to parent `098eac18` after local credential-helper authentication failed; QA/output/environment files were excluded. Deployment `dpl_9gMGLcuD1t1d1kNotnRfYfSbXPgr` is READY with successful GitHub Vercel status and verified canonical alias. [Canonical health](https://neat-tst.vercel.app/api/health) returned HTTP 200, `ok: true`, `database: connected`, `databaseTarget: neon-neat-tst`, `environment: test`. Main remains `0f027ae7d90b5eb8444ad5cfbdc93ca7c90648e9`; version 0.7.2 retained, no tag. Documentation-only receipts follow. Isolated browser/health evidence does not establish signed-in shared-TST, human or live provider acceptance.

### Tastings main-page UI/UX refinement — November 6, 2026

- **User-visible:** compact main browse with shared When/Agency/Taster/Status/Actions headers, full static status-group count bands in Upcoming and static status pill/Change status in History, plus a right-aligned retail-bottle column. Mobile retains Agency identity, date/time, taster, inline status and execution exceptions without opening a disclosure. Embedded My Schedule/Agency summaries remain unchanged.
- **Scope and actions:** visible date order, honest shown counts, Clear search and capped-result continuation; server sorting applies before paging. View tabs, calendar navigation, paging and record return links retain query/order/calendar scope. Rare Import/Settings move to Manage; Open Agency and other-day Directions move to More, adding one menu opening. Assigned same-day Log Tasting Visit/Directions remain direct; ordinary inline status and detail/back remain two activations.
- **Validation:** final strict typecheck, optimized build and **1,143 tests / 76 suites**, zero failures/skips (40,081.7407 ms), pass. Final affected checks pass 24, including four new shared-filter checks; overlapping focused counts are not summed. All seven browser groups pass across their actual runs; dirty Clear search, current/default order, newer typing, Back/return scope, Visit prefill and pending/error/reason handling are verified. The Tastings-only URL-value reconciliation opt-in preserves other callers' defaults. Final independent review is CLEAR. Desktop Upcoming fits three complete records instead of two; 390px mobile fits two instead of one. At 320px the first row moves down 21px for readable order wrapping while total page height shrinks. Seven fresh confirmation views and three retained first-inspection views have explicit provenance; both 200% text cases render all four records/controls without horizontal overflow and require vertical scrolling. See [scoped review and evidence](../design/tasting-page-ui-review-2026-11-06.md).
- **TST delivery:** application `f4831a92ca0f672fbf3a42eff06bd20ad9f53c08` published to `neat-tst/tst`; verified tree `44396e58b67b242c01e2d34facd9add51c1c98b6` equals tested local `e39db4acef0f8602ee8b74cf4470354412769f06`. Connected GitHub delivery followed local credential-helper authentication failure; private QA/env/output were not staged. Deployment `dpl_4tfoaADVNT2KParUrEotqnxifTTM` is READY with successful Vercel status and verified canonical alias. [Canonical health](https://neat-tst.vercel.app/api/health) returned HTTP 200, `ok: true`, `database: connected`, `databaseTarget: neon-neat-tst`, `environment: test`. Main remains `0f027ae7d90b5eb8444ad5cfbdc93ca7c90648e9`; version 0.7.2 retained, no tag. Documentation-only receipts follow. Signed-in shared-TST, human and live photo-provider acceptance remain outside the isolated browser/health evidence.
- Existing twelve-status authorization/evidence semantics and Neat design system are preserved; no database migration, dependency, hosted configuration, version, tag or main change. Version 0.7.2 retained, TST only, base `d674f9b8`.

### Unrestricted tasting workflow status selection — November 6, 2026

- **User-visible:** administrators may select any of twelve workflow values for a tenant tasting, and assigned tasters may do the same for their own assignments, at any time and in either direction. Calendar, Workflow / Upcoming, History and detail permit reopening Cancelled, denied or Completed labels. Draft retains the assignment. Taster Needs Edit/Cancelled require reasons; denial reasons remain optional. This supersedes the restrictive dropdown policy in the earlier November 6 entry below; its validation receipts remain historical.
- **Evidence and authorization:** explicit `workflowStatusOverride` is separate from actual taster/Agency/State milestones, import provenance and Visit/photo completion. Selecting later stages creates no earlier approvals; selecting Completed creates no Visit or completion timestamp and shows **Visit not logged** without proof. Real completion evidence remains immutable even when its label changes. Canonical Visit completion clears the override with history; material assignment/date/time/Agency changes reset manual status for the revised proposal with history. If retained cancellation or reassignment-only denial evidence would make a reopened proposal terminal again, the reset uses Needs Taster Response instead of clearing the override. Import Needs Review remains factual and is not a selectable workflow status. Central `SET_STATUS` authorization preserves tenant/feature/active-user checks, assigned-user boundaries, optimistic versions and audited changes.
- **Migration:** additive `20261106030000_tasting_status_override`; nullable text column with a CHECK permitting exactly the twelve workflow values. Isolated rehearsal preserved 19 existing tastings; shared-TST application preserved both existing tastings, backfilled zero overrides and independently verified the validated CHECK and checksum `7c68b05a9705a9e8a12515daa27556fa8250e017850aa4bb15841ac7e69ad2d8`. No dependency, hosted configuration, provider, entitlement, version, main or tag change; 0.7.2 retained, TST only.
- **Validation/delivery:** 22 initial focused checks, 35 workflow checks and 26 query/integration/event/execution checks passed; these overlapping scopes are not added together. The completed full suite passed **1,133 tests / 76 suites**, zero failures/skips (52,885 ms); standalone strict typecheck, final optimized build and Prisma schema validation passed. Seven persisted browser groups passed at mobile/desktop sizes; the shared detail-control stylesheet fix passed a final rebuild and 19 affected checks. Independent final source/visual review cleared TST. Application `1be94b2bfacd175a417cb3f6677852d11ae9c5c8` is published to `neat-tst/tst` with its exact tested tree; deployment `dpl_HevgKHg9Eq6dHaNcUUPWZoXr5UTG` is READY and canonical health returned HTTP 200, `test / neon-neat-tst / connected`. Base `f6a6b3b2`, version 0.7.2 retained; production/main unchanged and no tag. Documentation-only receipts follow; [current validation](tasting-unrestricted-status-validation.md) records evidence and limits.

### Tasting status dropdowns — November 6, 2026 (historical; policy superseded)

The unrestricted status-selection entry above replaces this entry's prerequisite and terminal-state restrictions. The following behavior and delivery receipts describe the earlier implementation.

- **User-visible:** change permitted workflow statuses from Calendar, Workflow / Upcoming and unresolved History records without opening tasting detail. Ordinary transitions save immediately; required edit/cancellation comments and optional denial reasons appear inline. Persistent confirmation survives regrouping; errors retain saved state and entered reasons.
- **Guards:** existing server action, tenant/feature/role checks, optimistic versions, prerequisites and milestone history remain authoritative. Assigned-taster responses cannot be recorded by another user; completed/cancelled/denied records remain read-only and no manual Completed choice is offered. Other shared schedule summaries retain their existing presentation.
- No migration, dependency, version, entitlement, environment or provider change. Version 0.7.2 retained; TST only.
- Validation and delivery: [inline status validation](tasting-inline-status-validation.md).

### Tasting Management Phase 1 — TST pilot, November 5, 2026

- **User-visible:** yes. Dedicated Calendar (month/week), Workflow / Upcoming and History; searchable Agency identity, taster approval/required-comment Needs Edit, Agency request/decision and State submission/decision, independent cancellation and retained history. Coordinator notes remain administrator-only; tasters read/respond only to their assignments.
- **Scheduling/execution:** canonical Agency/user/contact IDs; exact approved assignment; deliberate reset of affected approvals on reassignment, reschedule or Agency change. Default 10-day same-store spacing excludes terminal records; audited administrator override requires a reason. Same-taster active overlaps, including existing generic events, are blocked. Admin spacing settings are tenant-scoped and audited.
- **Existing workflow integration:** upcoming/recent Agency summaries and Activity history, assigned My Day/My Week entries and Directions/Open Agency actions. Log Tasting Visit prefills the existing Visit forms; required persisted photo and qualifying same-day linked Visit set completion evidence. No manual Completed selector or duplicate Worklist task. A passed proposal without proof remains Visit Not Logged / Needs Review.
- **Automatic outcome:** exact Agency/date retail bottles for tenant owned/represented Ohio products, per-product breakdown and source/calculation freshness. Completed/retained daily source coverage is required; missing is unknown. Import correction/replay updates one observation safely. This is store/date association, not taster-attributed or causally proven sales.
- **Import:** administrator preview/add-only CSV supports existing visible statuses and current sheet aliases, including Coverage, Approved By, Joe Notes, Event_Key, Emails Gathered and retail bottle-sales evidence. Stable source/Row Keys make replay skip existing records. Unmatched names and uncertain historical data remain review metadata; no user/contact/approver/time is guessed. Current source sheet was reviewed read-only; **real spreadsheet rows are not imported**. ISO dates, explicit Eastern HH:mm, month-row removal and reviewed user ID/email mappings remain operator preparation.
- **Feature flag/configuration:** `TASTING_MANAGEMENT`, default **disabled**; explicit Echo enrollment uses `org_echo_spirits`, not an organization name. Existing feature dependencies are retained. `Organization.settings.tastingMinimumDays` defaults to 10; no new environment variable, credential, dependency upgrade or provider account is introduced. Photo handling uses the existing storage setup.
- **Migration:** additive `20261105020000_tasting_management`; new tasting/history tables and milestone enums, nullable `LoggedVisit.tastingEventId`, composite tenant relationships, indexes/invariants and explicit Echo pilot entitlement. No existing records are deleted. Guarded migration driver verifies explicit nonproduction target and reviewed checksum, and does not reconcile unrelated drift.
- **Validation and limits:** schema validation, final strict typecheck/optimized build and **1,105 tests / 76 suites** pass with zero failures/skips; affected response and final mobile-target checks passed 21 and 23 tests. Nine persisted database groups and 15 browser checks passed; final mobile target recheck passed three checks, zero browser errors. Independent review's one material fix is resolved and design preservation is checked. Shared-TST migration/checksum/entitlement readback passes: Echo enabled, other enabled tenants zero, real tastings zero. Deployment `dpl_A5pd42M76258USv6QoMyVZVsqU1b` is **READY** for application `c01d9ba9`; deployment and canonical TST health return `test / neon-neat-tst / connected`. Full [validation](tasting-management-validation.md). Live object-storage upload and signed-in shared-TST UI remain **unverified**; authenticated browser acceptance used isolated synthetic fixtures, and rehearsal photo proof is synthetic metadata. Existing GitHub Actions path filters triggered no run; no Actions pass is claimed.
- **Relevant TST commit:** `c01d9ba90318a7c6bba32c79881537418bb7d4f0`, published to `neat-tst/tst`. The connected GitHub path was used after the local credential helper could not authenticate; its exact tree `322a5157428a9c62e520e6b4d087a313b45d4f02` matches locally tested `4f3906f1e7449c359ffec2f93bbe24f65af40141`. Version remains 0.7.2. Deployment receipt is tracked in [validation](tasting-management-validation.md).
- **Scope/recovery:** existing generic events remain separate. Inventory readiness, predictive/AI scheduling, route optimization, detailed availability and State PDF/automatic submission are excluded. Disable the tenant entitlement to hide the pilot while retaining evidence; do not delete records as rollback. No push/merge to main or release tag.

See the [operator and import guide](../tasting-management.md), [checkpoint](../../tasting-management-checkpoint.md) and [validation/delivery receipts](tasting-management-validation.md).

## Entry template

- Description and user-visible behavior:
- Relevant TST commit(s):
- Validation and known limits:
- Migration, backfill, environment/configuration and feature flags:
- Release/recovery notes:

## Retained TST history

- [Complete historical TST development manifest](0.7.0-tst-development-manifest.md), including TST-only maintenance. This is preserved provenance, not new production scope or a new development cycle.

## Production Supplies reliability hotfix — TST integration

Owner-authorized November 12, 2026. This integrates the isolated Supplies hotfix into the existing 0.10.0-dev TST application while preserving concurrent Social Publishing, Tasting Management and the test-only GitHub scheduler guard.

- Current-message and independent-document extraction suppress quoted history and decorative images, retain real invoice evidence, preserve verified bootstrap/manual decisions, and quarantine only unsupported automatic legacy purchases with audited recovery.
- Stable MIME part identities survive rotating attachment download handles, preserve original source keys and first-observed handles, and allow bounded imports to finish without repeatedly extracting the same document. Failed extraction retains identity metadata without inventing operational facts.
- Exact trusted Dx5 warning labels unify repeated full-label and parenthetical-split extraction variants while preserving reviewed catalog mappings, shared-use authority, genuine provider-ID conflicts, physical locations, raw evidence and dismissal history.
- Cards also admit authenticated Production-team replenishment requests with supplier confirmation. Exact supplier/order/material boundaries, unknown locations, raw units, payment holds and source-labeled promises remain explicit; unrelated mixed-invoice lines cannot become Production watches.
- A tenant-owned durable Workflow supplies the 15-minute cadence and bounded catch-up. Authenticated native cron and GitHub Actions ensure/recover its persisted owner; they are watchdogs rather than the primary timer. Persisted future mailbox due times survive regular ticks with no due work, while active leases and provider backoff remain authoritative. Existing consent, entitlement and disable controls remain authoritative.
- Final combined TST validation passes: 1,544 tests across 79 suites, affected lifecycle/security checks, strict typecheck and production build. Published TST `1809246b4db943a6db833e77474c33b91232a512` is READY/healthy on `neon-neat-tst` in `test`; automatic deployment handoff and subsequent same-run durable sleep/resume pass. The unchanged corrected scheduler passed its live zero-check regular-boundary case while retaining the future mailbox wake and regular 15-minute anchor. Backfill remains incomplete. Synthetic SQL/browser evidence and production acceptance remain separate from those hosted observations; local checks use the existing isolated development database environment.

The separate production hotfix is released and archived as [v0.10.1](https://github.com/echospirits/ohlq-field-crm/releases/tag/v0.10.1) at exact application `b75da7a2987d6bb95c71fde16b77cad5ae01d068`, with final production card/runtime acceptance recorded in the shared release records. This docs-only closeout preserves all concurrent Social/Tasting entries, 0.10.0-dev version, credentials, entitlements and test-only scheduler guards; it starts no jobs or settings changes. Historical backfill and other mailbox owners' consent remain incomplete.

Shared hotfix records: [0.10.1 notes](0.10.1.md), [checklist](0.10.1-checklist.md) and [validation](0.10.1-validation.md). TST retains 0.10.0-dev and its separate integration/deployment receipts; the production release records do not substitute for TST acceptance.
