# Aerion — current implementation and operating plan

Updated 12 November 2026. This replaces the initial brainstorming plan with the founder’s chosen direction, the implemented product and the first research pilot.

## Founder decisions

- Operate independently. A partnership or co-broker arrangement is not a prerequisite for this product.
- Build an internal aircraft sourcing and brokerage workspace, with AI agents handling research and preparation.
- Keep commercial aircraft and business aviation available until actual demand supports a focus.
- Develop locally first. Use PostgreSQL, NVIDIA Nemotron 3 Ultra and Brave Search with credentials kept server-side.
- Run on this computer initially. Finish and test the mailbox adapters now; configure the actual business mailbox later.
- Do not initialize a Git repository or create commits; the founder will do that.

## Product outcome

Sale and lease sourcing now retain distinct purchase and rent fields, with explicit lease currency and monthly/hourly basis. Unknown or incompatible terms remain in review. Source intake, matching, draft claims and transaction scope preserve those units; fees continue to use the actual signed engagement terms. This closes the earlier purchase-only sourcing gap while preserving existing workspace records.

A retained public signal can become a saved research lead, a reviewed business contact, a qualification enquiry, a source-backed Draft buyer brief, a founder-confirmed requirement, an eligible aircraft match and a connected opportunity with a reviewed offer draft. Replies support reviewed association, clarification and corrected assignments. The transaction workspace coordinates offers, milestone evidence, findings, closing and completion. Revenue records actual signed engagements, evidence-backed earning events, immutable invoices, incoming transfer allocations, paid expenses and reversals.

Seller discovery shares the contact and enquiry tools. Retained seller listings can enter the existing extraction/review pipeline and become approved inventory before matching.

## Implemented operating loop

1. Search buyer or seller sources through Brave, or inspect selected public URLs. Buyer modes distinguish explicit demand, fleet activity and company profiles.
2. Retain original publisher bytes and exact extracted passages. Search snippets stay separate from evidence.
3. Review proposed leads. Acceptance creates an immutable research lead and a working qualification record.
4. Research published contact details scoped to that lead. Review the evidence, then record or connect the CRM contact.
5. Prepare an initial qualification enquiry, review the recipient/content, then download it or explicitly approve its delivery through configured SMTP.
6. Import the response or use authorized read-only IMAP intake. Review the reply association, select the retained evidence and analyze it. Extracted requirements remain Draft and need founder review. Revised replies create a new Draft; wrong assignments have an audited correction path.
7. Record the contact, date and basis of a current requirement confirmation. Unknown constraints require more information.
8. Evaluate approved aircraft against the confirmed brief. The shortlist, recipient link, evidence-backed offer and Sourcing opportunity can be prepared atomically from an eligible match.
9. Review the exact offer and its source claims. Download it or separately approve its delivery. A context change blocks stale drafts.
10. Activate an engagement only with the actual signed source, client, fee payer, scope and fee/earning/payment terms. A Draft engagement can be prepared earlier.
11. Maintain follow-ups and progress through Sourcing, Offer, LOI, Agreement, Inspection and Closing using the required offer decisions, reviewed milestone evidence and named verifications. Resolve blocking findings before progressing.
12. Record completion with its retained closing source. A reopened cycle or obsolete buyer context cannot establish a new closing fee.
13. Record the agreed earning event, issue the invoice with actual issuer/payer details, and allocate only payments actually received. Partial receipts, shared transfers, expenses and reversals remain auditable.
14. Use Operations to monitor worker health, usage limits, failed jobs, ambiguous mail, acceptance history and restore-tested backups.

## Agent architecture

All twelve roles run through a durable scoped tool runtime: aircraft discovery, aircraft intelligence, buyer discovery, buyer requirements, matching, outreach, communication, CRM, negotiation, document intelligence, due diligence and deal coordination. Logical roles share a bounded worker; they do not require twelve separate model processes.

NVIDIA runs have at most six model requests, thirty tool calls and a three-minute execution budget. The sixth NVIDIA request is reserved for a final report. Invalid final citations can receive correction feedback within that budget. Proposals are persisted only after successful report validation and current-context checks.

Discovery model tools now expose continuous retained passages with run-scoped citation references. References resolve to normal exact source/page/quote citations before the existing factual, source and intent checks run. Unknown/cross-run references are rejected. Lead/contact proposals remain restricted to one inspected primary source; other-page findings stay separately attributed. Tool-schema errors are retained with field-level diagnostics. Lead failures identify unsupported primary-source fields and other already-inspected source options so the model can correct the proposal without mixing citations or repeating an unchanged rejected call.

Initial live-model discovery proposals now seed only organization/aircraft identity and research basis. Contact name, email, phone and geography must be null; the existing separately scoped contact-enrichment workflow fills those fields after lead review. Published contact routes can still be described in separately cited report findings. Existing saved leads and deterministic discovery records are not rewritten.

Research, contact enrichment, Draft requirements and task preparation can be proposed by agents. Founder review controls business-record changes, current-requirement confirmation, aircraft publication, recipient/content review and external sending. The model does not establish source truth, transaction authority or completed communication by itself.

Diligence, coordination and negotiation now receive authoritative transaction and linked revenue context, with actual current-cycle offers, milestone states, findings, invoice dates and balances. They distinguish terminal outcomes from the legacy opportunity summary. Related source access is bounded to the selected requirement/aircraft; all related revisions, including records beyond visible limits, protect pending follow-ups against changed context. Coordination separates completion from fee earning, invoicing and receipts.

The expanded NVIDIA diligence and coordination checks each passed in four requests on fictional completed/active transactions with a partially paid invoice. Earlier failed reports and schema/citation diagnostics remain retained. The latest tests exercise actual tool runs, cross-case source denial, stale follow-up rejection, ended-agreement date consistency and one-serial offer scope. Matching supports literal bare or manufacturer-prefixed families at explicit token/variant boundaries; it does not infer ceo/neo aliases.

All twelve roles now have role-specific live-model capability acceptance records. Nine use isolated fictional retained-document workflows; discovery and document intelligence use the saved operational runs. Stored provider/model, report/trace hashes, citations, bounded usage and required proposed/applied actions are independently checked before a pass is recorded. Successful observed runs remain separate from explicit acceptance. The failed negotiation acceptance is preserved alongside the successful retry. This validates the bounded execution paths, not general aviation judgment or revenue outcomes.

## Local product components

| Area | Current capability |
| --- | --- |
| Source library | Original bytes, hashes, PDFs/text/CSV/EML, local English OCR, extraction queue and source review |
| Lead discovery | Bounded Brave queries, public URL inspection, buyer intent modes, retained evidence and cross-run deduplication |
| Qualification workspace | Contact research, CRM connection, immutable enquiry versions, reply attachments, scoped brief analysis and readiness tracking |
| Requirements and matches | Draft briefs, founder confirmation, deterministic eligibility checks and reviewed shortlist decisions |
| Execution and opportunities | Atomic opportunity/offer preparation, evidence claims, tasks, readiness records and Deal room links |
| Email | Read-only IMAP intake and explicitly approved SMTP delivery, with immutable snapshots and ambiguous-outcome reconciliation |
| Reply workflow | Exact EML retention, reviewed thread association, source-backed Draft analysis, separate revised briefs, corrected assignments and suppression guards |
| Transactions | Immutable offers/counteroffers and decisions, nine milestone groups, named verification records, blocking findings/resolutions, guarded progression and new cycles on reopen |
| Engagements and revenue | Signed fee snapshots, evidence-backed earning, immutable printable invoices, original incoming payments with bounded allocations, partial receipts, paid expenses and reversals |
| Agent Center | Saved runs, exact citations, proposal review, usage and tool history, optional schedules |
| Operations | Real worker heartbeat, queue/failure alerts, local daily caps, pause/resume, provenance-checked twelve-role acceptance and backup verification |
| Persistence | PostgreSQL migrations, owner-scoped forced RLS, immutable evidence, case revisions and append-only audit history |

## Validation and live evidence

The integrated release passes **369 tests across 40 files**, lint, TypeScript and a production build. All **15 migrations** match their saved checksums. Engineering acceptance uses a dedicated `_test` PostgreSQL database and clearly fictional records. It covers the buyer workflow through reviewed enquiry and matched-offer delivery with SMTP mocks, replies and corrected assignments, sale and lease sourcing, transaction completion, earned fees, invoices, receipts and expenses. It checks frozen source selection, context staleness, duplicate prevention, shared-payment allocation capacity, owner isolation, immutable evidence and concurrent revisions.

Browser validation uses an isolated test database and actual forms. Alongside qualification, it verified reply assignment/analysis/confirmation and corrected assignments; a full fictional transaction through all stages with nine verified milestone records and a resolved blocking finding; and an activated engagement, earning, issued invoice, partial/full receipts and expense. The fictional USD1,000 invoice with USD100 paid expense produced USD900 net recorded cash. No actual funds or authority were represented. Desktop and mobile checks cover document/dialog fit. Real business records are not replaced by fixtures.

A private database archive was restored into a newly created temporary local database on 3 November 2026. All 52 table row counts matched the consistent source snapshot, and all 51 forced-RLS table settings matched. The temporary database was removed; the private archive remains under `.aerion/backups/`. Repeat `npm run db:backup -- --verify-local` after important business changes. Credentials require a separate secure backup.

Live Brave and NVIDIA checks have retained seller pages and public buyer wanted notices. Four earlier public proposals were reviewed by Codex under the founder's pilot instruction on 10 November and saved as Research, with attributed notes and next actions. A public acquisition notice is a sourcing lead; a current buyer requirement still needs direct confirmation. Failed and empty-result searches remain visible in history.

## Remaining operating setup

- Choose a business sender account and configure SMTP before approving any real email delivery. IMAP intake is optional; manual EML/text/PDF imports already work.
- Qualify the saved real buyer/seller research candidates, obtain actual current constraints and resolve missing contact information.
- Review source-backed seller specifications before publishing operational inventory.
- Retain an actual signed client engagement and agreed fee terms before recording entitlement. Record only events that occurred and funds actually received.
- Keep PostgreSQL and `npm run dev` running for this computer's local web/worker operation. Inspect Operations and create restore-tested backups. No automatic login-time service is installed.
- If hosting is requested later, configure authenticated access, a supervised worker and deployment settings. Local development authentication is refused in production. The current local release does not require cloud accounts.

## Optional product work after a real sourcing cycle

Use actual workflow evidence to prioritize licensed inventory feeds, contact-research quality, source refresh, calendar delivery, payment-provider reconciliation or cloud operation. These are optional integrations rather than substitutes for qualifying counterparties. Measure retained pages, review corrections, qualified requirements, eligible matches, accepted engagements, completed services, issued invoices and received cash. Actual commission still depends on counterparties agreeing the fee and completing/payment for the agreed work; software cannot guarantee it.

## Current real research evidence

The 4 November review of the operational workspace found four pending public proposals, zero saved real leads and zero client engagements. The existing approved aircraft, requirements, contact and deals are explicitly fictional engineering examples. None establishes a real mandate or fee.

The strongest retained model/year research overlap is [IntelliJet's G280 wanted notice](https://intellijet.com/jets-wanted/) against [Avpro's advertised 2014 G280, serial 2028](https://www.avbuyer.com/aircraft/private-jets/gulfstream/g280/374905). The wanted notice reports 2013–2016, low hours, programs and EASA preferences; the retained listing reports 3,524 hours and engines/APU on MSP. The published sources do not establish current availability, acceptable hours, EASA status, budget, delivery timing or engagement/fee authority. IntelliJet is an intermediary describing represented demand; no end buyer has been identified to Aerion. No partnership or commission split is assumed. Research review does not confirm a requirement or an engagement.

Public procurement pages also need deadline checks. [Air Astra's invitation](https://airastra.com/business-proposal) closed 31 May 2025, and [Maldivian's A220 invitation](https://maldivian.aero/media/2026/10/11/invitation-for-the-submission-of-proposals-for-operating-lease-of-two-airbus-a220-300-aircraft.html) closed 28 October 2026. Both remain readable online but were excluded from current opportunities on 3 November 2026. Recently indexed text is not proof of an open requirement. Buyer discovery instructions now require checking explicit deadlines against the workspace date; direct current confirmation remains necessary.

## First mandate pilot - 10 November 2026

The local app and worker are running. PostgreSQL, NVIDIA and Brave are configured; actual SMTP/IMAP credentials remain deferred. The pilot reviewed all four earlier proposals into Research, leaving zero pending proposals and four saved research leads. Review notes identify Codex as the reviewer under the founder's pilot instruction and preserve missing current confirmation and authority. No fictional engineering record was converted into a real business record.

- SPARFELL G280: deprioritized until reconfirmed. The older AvBuyer advertisement remains retained, but the current official wanted list does not show G280. This does not prove expiry.
- Air India A319: dated seller business profile. Skytech's 6 July announcement concerns six airframes without engines; remaining availability and serials need confirmation.
- IntelliJet Falcon 2000: reserve public seller research, with no exact buyer identified. It must not be matched to a Falcon 2000LXS requirement.
- IntelliJet G650/G650ER: represented-demand research only, without a disclosed principal or matching seller.

Three new bounded NVIDIA discovery runs inspected seven public pages. The G280 buyer report completed but its proposal attempt failed validation, so no lead was staged. The Avpro G280 seller and Skytech A321neo buyer runs failed final evidence/schema validation within their budgets. The reports, tool traces and retained originals remain available; no missing proposal or successful capability was invented.

Manual review retained Avpro's original linked PDF brochure in the source library (`f12e9cea-566f-493c-b1a1-655a39a023b9`). The 17 September brochure gives 1,914 landings and 1,923 engine-two cycles, whereas the public web page displays 19,147 and 19,232. These are unresolved publisher discrepancies, not corrected approved facts.

The commercial track is Skytech-AIC's public A321neo/PW1133G wanted notice for lease or purchase. Its March Magnifica Air announcement is dated evidence of a sourcing appointment, not an Aerion mandate. Air India engine-out A319 airframes cannot satisfy that request.

A private four-page founder review pack, three editable unsent enquiries, an engagement terms worksheet, a qualification/reply log and a source/run/hash audit are saved under `.aerion/pilots/2026-11-10/`. The PDF is `output/pdf/aerion-first-mandate-pilot.pdf` within that directory. Private pilot material remains outside the tracked source tree. No external message, confirmed requirement, approved aircraft, signed engagement, fee earning, invoice or receipt was created by this pilot. The first qualified mandate milestone remains open; the next concrete action is founder review of the exact enquiries and selection/configuration of a real sending route.

The post-pilot database backup was restored into a temporary local database on 10 November. All 52 table row counts matched (429 rows total), and all 51 forced-RLS settings matched. The readable private archive is `.aerion/backups/aerion-2026-11-10T05-01-30-954Z-edf3ee4c.dump`; its SHA-256 is `873948483761f188c2e5c25a1f1a4691356cd4c1d410ccdd47d14bff6915766d`.

## Discovery validation follow-up - 12 November 2026

Six bounded live NVIDIA runs exercised the discovery fixes in successive phases. Three runs completed without staging a lead while preserving the rejected evidence and explaining their limits. The observed successful cases each staged one pending proposal with validated source citations:

| Case | Run | Model requests | Outcome |
| --- | --- | --- | --- |
| IntelliJet G280 represented demand | `dbeaab04-4369-496e-be64-60830d5a6249` | 5 | One pending research proposal |
| Skytech-AIC A321neo represented demand | `964ec0dc-9752-4b8e-9d29-8611a1dc6f83` | 6 | One pending research proposal after source correction |
| Avpro G280 SN 2028 public seller listing | `3f7a43b2-358e-4da1-a6ac-5f5ffc287510` | 5 | One pending research proposal after switching to the inspected AvBuyer sale listing |

The buyer successes preceded the final identity-only model schema change; the last seller run used that schema. Existing canonical proposal schemas remain unchanged. The seller run rejected the official page's pricing/offer buttons as insufficient sale wording, then recovered using the inspected listing with explicit sale language. None of the guard checks was disabled.

An independent read-back verified all 20 citations across those proposals and report findings against the retained source text, and checked single-source proposal citations and literal identity/contact fields. The workspace has four saved research leads and three pending proposals. No proposal was accepted during this validation, no business message was sent, and no client engagement or revenue event was recorded. These are specific public-source execution checks, not a broad reliability estimate or identified direct buyer mandates.

The private proof, six original requests and retained run snapshots are under `.aerion/validation/2026-11-12/discovery/`; `validation-summary.json` records the phases, actual outcomes, code/test hashes and verification limits. The final release passes 369 tests across 40 files, lint, TypeScript and a production build. Contact enrichment is tested separately through the existing buyer qualification integration.

The post-validation archive `.aerion/backups/aerion-2026-11-12T05-25-10-072Z-808f6d46.dump` was restored successfully into a temporary local database: all 52 table row counts matched (553 rows) and all 51 forced-RLS settings matched. SHA-256: `900bed8a34180ee027b31cb8358e0dbd7166ad842339bfc2252a6d7ce66ca677`.
