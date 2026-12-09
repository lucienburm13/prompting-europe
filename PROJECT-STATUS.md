# Prompting Europe — Project status

**Baseline:** 9 December 2026  
**Purpose:** Maintain a durable, version-controlled record of the constellation's architecture, decisions, operational status and next steps. Update this document as material work is completed.

Status labels: **Verified in repository**, **Reported implemented**, **Live verified**, **Open / unverified**. A commit is not proof of a deployment, and a deployment is not proof of functional testing.

## 1. Vision and product architecture

Prompting Europe brings together ideas, initiatives and investments to enable Trillion Euro Companies in Europe.

Mission: **10 trillion-euro companies in 10 years**.

The constellation should feel like one coherent product family, using a common identity and navigation while preserving the distinct functionality of each application. Prefer European providers and open standards where practical.

| Product | Source | Branch / platform | Current working URL |
| --- | --- | --- | --- |
| Prompting Europe | [prompting-europe](https://github.com/lucienburm13/prompting-europe) | `main` | [Deploybase](https://prompting-europe.sites.deploybase.eu/) |
| European Startup Ecosystem Events | [european-startup-events](https://github.com/lucienburm13/european-startup-events) | `site-v0.1` for website; `main` for backend and scheduled snapshot workflow | [Deploybase](https://european-startup-events.sites.deploybase.eu/) |
| European Startup Ecosystem News / EuroSUNday | Lovable | Lovable project; no separate connected GitHub repository identified | [Current known URL](https://eurosunday.lovable.app/) |

The URLs above are known working-environment addresses from the project configuration; the exact deployed versions have not yet been independently verified in this audit.

## 2. Verified source-code baseline

| Repository / branch | Last verified application-code commit | Date (UTC) | Change |
| --- | --- | --- | --- |
| Prompting Europe / main | [b1365b0e17](https://github.com/lucienburm13/prompting-europe/commit/b1365b0e172355c192003787ca37d1023cb8dd1d) | 2026-12-09 14:08:18 | Replaced central hero logo with subtle bottom-right signature; added standalone signed skyline |
| Events / site-v0.1 | [dee869056a](https://github.com/lucienburm13/european-startup-events/commit/dee869056adb58919980432f34e3f78566afab54) | 2026-12-08 11:59:07 | Renamed shared Goals navigation to Objectives |
| Events / main | [113cd943d4](https://github.com/lucienburm13/european-startup-events/commit/113cd943d4144b4250d68650a0efa33aa34bbf5e) | 2026-09-29 20:25:01 | Restored main README before Tally webhook changes |

These are code baselines, not a claim that the corresponding revisions are deployed. Documentation-only commits do not change this application-code baseline.

## 3. Prompting Europe website

**Verified in repository.** Static HTML/CSS/JavaScript website.

- Homepage: original illustrated European skyline, headline, mission, product constellation, initiatives and team.
- Objectives: original objectives framework, European and US benchmarks, progression from unicorns to trillion-euro companies. Retain the distinction between private-company USD valuation tiers and public/private EUR trillion-company targets. Some original measures still need denominator/source confirmation; do not present unknown values as verified facts.
- News: European Startup Ecosystem News (EuroSUNday).
- Events: European Startup Ecosystem Events.
- Community: FundFest, Quarterly Startup Report, local European hubs and online community.
- Capital: The One Trillion Euro Fund concept; not an established fund or investment offering.
- Ideas: thought leadership and initiatives, including “Crippling our champions”.
- Work with us: consultancy, research, programs, venture development, workshops and partnerships.
- Team: Lucien Burm, Johan Schaap, Friso Schmid and Jasper Verbeek.

`/objectives/` is the canonical route. `/goals/` redirects to it, preserving query/hash.

### Editorial library — planned (9 December 2026)

- The internal **Prompting Europe — Ideas Masterlist** in the PE Drive is the editorial source of truth (91 retained source IDs consolidated into 38 canonical groups: P0 Signature 7, P1 Core 25, P2 Expansion 3, P3 Archive 3). The owner’s selection remains separate from AI priorities. Launch plan and editorial rules are recorded there; no editorial selection is yet approved for publication.
- Consolidated proposed pre-launch library: 32 canonical launch candidates (7 signature pages, 5 further ideas/principles, 7 solutions including OKRs, 1 mission, 5 initiative/case entries, 7 Work with us formats); #4 Power Law of Success remains signature-level as a dated chapter of #15 Sovereign Tech Tunnel Vision, connected to #1 and #42. #16 and #63 are frameworks within #15; #17 Applied Tech & AI Adoption is a separate connected core article. #30 includes #31 competitiveness and related perspectives; #35 Minimum Viable Policies links to #67 PanacEUm as case/offer. #39 is Startup Definition. #42/#43 are one evolving European Sovereign Wealth Fund concept including #40 and #44–46 savings/VC account, pooled capital and pension/SIU incentives; size and structure open, #47 tech stock market separate later concept. #52/#53 combine historical SSE advocacy and EU Inc evolution. #62 OKRs is both a solution and partial implementation via the existing Objectives page. #64 includes AI overlay and Hyperaccelerator; #72 is the wider PE cross-border community (physical and online events), FundFest flagship plus QSR and European expansion. #76/#77 concept stories link to existing products. #91 International Tech Talent (VisaFest / FissaFest, names/dates to verify) is explicitly included as repeated format and European rollout proposal. #85 SfE is a successful initiative per owner, contribution and partner credit to document. LETS is historical, Tour d'Europe is SfE track record. No assertion that all planned components are realised.
- Content map and Launch plan tabs now group all 91 original IDs under 38 canonical topics. Masterlist preserves original source titles/history (with updated canonical labels), all 91 checkboxes and source/date evidence; owner selection flows live to the consolidated views. 39 original boxes checked at verification; 28 launch groups selected, #91 explicitly included by owner, 3 AI-only proposals (#90, #69, #71). No implied approval to publish. Timeline links individual dated source IDs to canonical groups; related chapter dates do not automatically become the parent idea's first documented date.
- Owner requires consistent **FIRST DOCUMENTED · [date or period]** and, where a verified later substantive contribution exists, **LATEST CONTRIBUTION · [date or period]** labels on tiles and pages. First documented leads chronology; actual publication timestamp remains separate. Later own analyses, publications and applications can update Latest contribution; external facts alone and technical edits do not. No invented dates or backdating. Chronological library defaults to oldest-first with signature ideas featured separately and combines ideas/principles, solutions and realised initiatives/cases. Maintain one canonical page and dated contribution log per idea. Where an original dated source is genuinely publicly accessible, make the FIRST DOCUMENTED date itself link to it (and likewise LATEST CONTRIBUTION where applicable). Verify passage/date and access without authorisation; never expose private Drive links or change sharing permissions without explicit approval. The editorial masterlist records public source URL and accessibility check. Relative Acceleration (#2) signature tagline: “Moving forward is not the same as winning.” The ambition is to overtake competitors, not merely catch up. Verify dated original passages, attribution, facts, image permissions and links before release; source-file dates alone do not prove when a passage was written.
- Timeline tab now holds 25 candidate milestones spanning 2021–2026 plus open dates/ongoing contributions; early retrospectively reported events require original evidence before public dating. Launch gate: a substantial, evidence-backed historical line from earliest substantiated work to the present, including actual cases. Exact Relative Acceleration one-step/three-steps passage located in the June 2026 tax roundtable opening statement (#2); older expressions remain to locate. Decacorn versus trillion-company comparison is an illustrative hypothesis requiring comparable period, currency, domicile, valuation tier and company definitions; mixed tiers illustrate magnitude, not an arithmetic gap. Earliest explicit PE scaling-infrastructure end-goal located in the 27 May 2024 outline (#64); March 2024 messages are precursor. Verified dated later contributions logged for #35, #66 and #67. No application code or deployment change.
- 68 items have a working date or source period; many still need primary-source/revision verification (23 currently undated). Keep site hidden/unlaunched until the substantial library is ready and owner authorises publication. Existing brand/navigation retained. No website code, hosting or deployment changed in this editorial planning step.

### Editorial CMS — batch 0 (implementation, not activated)

**Implemented and committed on a separate technical branch; live private preview and successful installation status verified; first scheduled execution still to verify; not publicly released or deployed.** Branch [editorial-cms](https://github.com/lucienburm13/prompting-europe/tree/editorial-cms/editorial-cms), verified code commit [a651bc0831](https://github.com/lucienburm13/prompting-europe/commit/a651bc08312769ce6acdd93a4872e73d4402ae35); manifest, installation README and synthetic tests through [31292799aa](https://github.com/lucienburm13/prompting-europe/commit/31292799aa4a7da076b3c4ee0146052eecc6b275). Main website application code is unchanged.

- The PE Drive Content Library now has seven category/template/asset/backup folders, a native body-only Google Docs template, and a private Relative Acceleration pilot article. The existing masterlist has CMS and CMS setup tabs: 35 non-archived canonical slots, live title/family/priority formulas from Content map, editable verified dates, public evidence, related canonical IDs, Doc URL, workflow/review status, routes and sync fields. One pilot Doc linked; zero Ready/Published entries. All 91 original checkboxes and 39 selected IDs verified unchanged. No sharing rights changed; backup folder reported not shared.
- Source-of-truth split: Content map / CMS metadata and relationships in Sheets, thesis/body/visuals in Docs, generated site in GitHub; Docs revisions plus private HTML and ZIP backups in Drive. Renderer reuses the current Ideas shell, responsive cards, signature section, chronological grouping, filters, date labels/links and related pages; supports headings, paragraphs, flat lists, tables, links and inline images with content-addressed asset files. Unsupported features fail closed. Existing public legacy article/product cards retained until corresponding canonical pages are released.
- Verified tests: actual CMS rows and pilot Docs read; a real Docs text change produced changed detail HTML/fingerprint. Exact checked-in renderer syntax and re-run with live pilot succeeded. Synthetic checks covered escaping, links, tables, inline image metadata/extraction, unsafe URLs, rejected drafts/unreviewed Ready rows, and refusal to silently update or remove Published entries. Full Google Apps Script runtime, actual Google image download, hourly trigger, Drive-generated backup and visual browser rendering are not yet verified.
- Public repository is not a private preview environment. The technical branch has reusable code and synthetic tests only, without private Doc IDs/draft body/credentials. Scheduled preview is private-only; candidate must have reviewed rights/sources, verified date and attribution; explicit owner release gate plus exact digest and current main HEAD required before atomic non-force GitHub commit. No public release enabled, token stored, branch merged, website code committed to main, or deployment triggered by CMS. The current main documentation update is not a deployment claim.
- **Compatibility fix (9 Dec 2026):** owner reported Apps Script `ParseError: Unexpected token =` at line 29 of Code.gs. Replaced the unsupported nullish assignment `??=` with conventional conditional initialization in the year-grouping function on `editorial-cms` ([cae50d7bd4](https://github.com/lucienburm13/prompting-europe/commit/cae50d7bd41989c1dcad5116968b6395f67b3053)). Full JS syntax and year-grouping regression check passed; Apps Script save/runtime acceptance still pending owner's retry.
- **Private preview fix (9 Dec 2026):** owner reports Code.gs saved successfully and menu appeared after running `onOpen` and granting Google permissions. Initial install failed at unauthenticated GitHub `/git/ref/heads/main` (403; exact remote cause unverified). Code now bundles the current public Ideas shell (blob `91a1f08a0f506b705f7e082c3e11f5d6e853c94e`) and private preview calls no GitHub API; released candidates still require authenticated current-main access. Code commit [b2e11ab5e3](https://github.com/lucienburm13/prompting-europe/commit/b2e11ab5e3d47b2c4c2a4527dcc07d2c956633bc). Runtime-path test with GitHub throwing simulated 403 passed (zero GitHub calls for preview), plus syntax check. README now explicitly instructs initial onOpen run/authorization. Owner must replace Code.gs and retry Install hourly private preview; timer not yet confirmed. No new permissions, token, release or deployment required for preview.
- **Live private preview verified (9 Dec 2026):** owner reports successful Apps Script dialog after v0.2 installation. PE Drive backup folder contains the generated standalone HTML (20,461 bytes) and ZIP (11,308 bytes), both created 16:56 UTC and reported not shared. HTML content independently inspected: correct pilot article, changed text, June 2026 metadata, PRIVATE PREVIEW label and noindex, no private source document ID. CMS setup contains the matching private preview link and public release remains LOCKED. Runtime and pilot sync status still show pre-install values at readback; installation may be suspended at the modal dialog before the trigger setup finishes. Owner must dismiss the success dialog and confirm Runtime/trigger; hourly execution and a subsequent document-change preview still require verification. ZIP existence/size verified, archive contents and browser rendering not verified. No release or website deployment.
- **Installation verified (9 Dec 2026):** direct spreadsheet readback now shows `Installed — hourly private preview; publication separate` in CMS setup and `Private preview saved; not published` with timestamp `2026-12-09T16:56:25.403Z` on the pilot CMS row. Public release remains LOCKED. The installation routine returned its installed status after trigger creation; trigger inventory and first scheduled execution have not been independently inspected. No user action needed for the installation status check.
- **Next acceptance checks:** verify a subsequent document change through the scheduled runtime and review the private HTML rendering/ZIP contents. GitHub token restricted to this repository is only needed for a later explicitly approved public release; do not request credentials in chat. Verify actual Deploybase output separately after approval.

### Editorial production — batch 1 (9 December 2026)

- Seven substantive English article drafts saved in the private PE Drive and linked to existing CMS canonical IDs: #30 Crippling Our Champions, #52 A Single European Startup Entity, #64 Startup Infrastructure, #62 OKRs for Europe, #72 Cross-border Community / FundFest, #88 Mobility Convergence / Supermetropolis, #90 Die or Disrupt. All seven have native Subtitle, body paragraphs and headings; 4,699 words across the batch. With #2 Relative Acceleration pilot, eight linked Draft documents in total; no Ready/Published entries and no rights-review checkbox set. No source originals overwritten, permissions changed or public release authorised. #90 remains an AI recommendation rather than owner selection.
- Original sources read: 2024 PE outline (10X), 2025 OKR4.EU and QSR/FundFest documents (PE), December 2026 Dutch Mobility Convergence vision (10X), 2025 AFS DMA submission (PE copy); public MEGA article, Tech.eu EU Inc campaign report and Commission proposal announcement checked. The #90 indexed LinkedIn article/profile confirm 14 December 2023 and the original steel-site thought experiment, but direct anonymous open was blocked; #30 original LinkedIn post also inaccessible in the current check, so its text is explicitly an adaptation, not a verbatim republication. Keep source/access/attribution review open. #88 May 2026 historical concept prompt and Dec 2026 later industrial vision recorded at month precision; earliest exact passage remains to confirm.
- Exact branch renderer executed with current CMS rows and eight actual linked Google Docs; all eight detail pages, index, manifest and standalone private HTML generated in the test. Verified date labels, oldest-first years (2023 before 2024), verified MEGA source link, related pages, private preview label and no private Doc IDs in generated HTML. This was a connector-side test, not a new Apps Script backup or public deployment. The existing hourly runtime is installed; first automatically generated expanded preview remains to verify. Google Docs connector intermittently returned 429 on readback; successful writes reconciled against actual documents without duplication. All seven texts verified.
- Ideas headline changed in the technical renderer to "How Europe wins." (owner identified that "What should happen." made critical titles sound prescriptive; headline wording is an editorial draft choice). Commit [0171cd1498](https://github.com/lucienburm13/prompting-europe/commit/0171cd14984080631f37796c7e2d83b3a3dca63e); tested with full linked set. Installed Apps Script still uses its prior code until updated; consolidate subsequent improvements before another owner installation step. No application changes on main.
- Remaining before batch release: select/clear original visuals (especially Mobility Convergence cover and FundFest photos), actual image transfer/size/alt-text test, check original #30 text and open source links, verify scheduled preview/ZIP and visual desktop/mobile rendering. Then review batches 2–4 as planned. Public release stays LOCKED; no credential requested or stored.

### Ideas working edition — deployment policy and first content update (9 December 2026)

- **Owner instruction:** publish completed, checked website work incrementally to the existing Prompting Europe working website; do not hold finished articles until the entire editorial library is complete or request approval for each completed batch. This supersedes the earlier requirement to withhold all content until the whole library is ready. The owner explicitly approved making the initial eight current drafts publicly accessible, knowing the repository is public. Do not expose private sources, credentials, incomplete text or uncleared visuals. A formal launch, indexing and wider announcement remain separate.
- **Committed and verified on main:** [5d4e23b79e](https://github.com/lucienburm13/prompting-europe/commit/5d4e23b79e5ffa232c43a74094607ec8d0f3e630). The generated Ideas index plus eight canonical detail pages (#2, #30, #52, #62, #64, #72, #88, #90) were staged and checked, then promoted to main by a non-force ref update. Only nine paths under ideas/ were changed; the existing website and shared navigation were retained. All eight article links, the new "How Europe wins." heading and the owner's changed #30 subtitle ("Rules that curb competition prevent European companies from becoming globally competitive.") were checked in repository readback. Pages include a working-edition notice and noindex,nofollow; these are not access controls. No private Docs URLs or IDs are included. No formal release manifest was written, and the formal review states/automated publication lock remain unchanged: this is a manually authorised working-edition update, not approval of unreviewed sources or image rights.
- **Deployment verification outstanding:** [Ideas](https://prompting-europe.sites.deploybase.eu/ideas/) and [Crippling Our Champions](https://prompting-europe.sites.deploybase.eu/ideas/crippling-our-champions/) could not be retrieved by the available browser lookup. Main commit confirmed; actual Deploybase refresh and browser rendering not independently verified. Existing site is already running; this is an update to its Ideas section, not a new website.
- **Next:** continue editorial batches and publish completed, checked increments under this standing instruction. Keep the automatic draft preview private; do not automatically push every unfinished Docs edit to the public repository. Update the installed renderer and separate working-edition publishing workflow as needed; current script still has its older headline and formal release gate. Verify source/rights and scheduled preview separately.

### Editorial presentation revision (9 December 2026)

- **Owner editorial direction:** the public Ideas timeline runs newest to oldest by First documented, both between and within year groups. Signature ideas remain prominent and undated entries come last. Articles must stand on their own as substantive arguments, not narrate when or where Lucien first wrote something. Integrate refinements seamlessly; keep sources and references at the end and historical provenance in the Masterlist. No repeated original-work byline. Retain First documented and use Updated for verified later substantive contributions; do not fabricate historical dates from editing activity.
- **Committed and verified:** technical renderer commit [8a748fc4ca](https://github.com/lucienburm13/prompting-europe/commit/8a748fc4caad1a05f42d1b4720c74a2bae6f3319); seven source Google Docs revised (#30, #52, #64, #62, #72, #88, #90), #2 Relative Acceleration checked and retained as already standalone. Owner's revised #30 subtitle preserved. All eight linked Docs read back and rendered; all nine generated Ideas HTML pages verified, then promoted to main without force in [f03969911f](https://github.com/lucienburm13/prompting-europe/commit/f03969911f2752d4cb423db7d4c1ffcd6d91e56a). Years read back on main as 2026, 2025, 2024, 2023; all eight links, sources sections for seven revised articles, absence of repeated provenance byline and private Docs IDs checked. Existing editorial evidence and first-documented dates preserved. Editorial rules tab updated (13 rules). No formal release or sharing changes.
- **Outstanding:** Deploybase refresh/browser rendering remains independently unverified; the installed Apps Script still needs to be updated to the newer renderer for private previews. Continue checked incremental publication rather than holding all content for launch. Visual selection and unresolved original source access remain open.

### Earliest incorporated contribution dating (9 December 2026)

- **Superseding owner rule:** First documented = oldest verified substantive contribution actually incorporated in a canonical article, across all merged parent/child IDs and previous titles. It is not necessarily the first occurrence of the current article title or the precise later formulation. Link the date to original public evidence when accessible. Updated reflects a later substantive contribution, not technical changes. Distinguish an incorporated component's date from that of the complete product, programme or named idea; do not use merely related themes or third-party examples to backdate.
- All eight CMS entries reviewed. Five date pairs revised: #30 Crippling Our Champions 19 February 2024 / Updated 2 December 2026 (MEGA downward regulatory cycle); #64 scaling infrastructure 19 February 2024 / Updated 27 May 2024 (MEGA direct scaling infrastructure; expanded PE outline); #72 community 19 July 2021 / Updated December 2025 (first QSR component, not FundFest's inception); #2 Relative Acceleration 19 February 2024 / Updated June 2026 (comparative growth rate argument versus later one-step/three-steps formulation); #62 OKRs 19 February 2024 / Updated 2025 (incorporated relative benchmark section, not the inception of OKRs). #52 stays 19 February 2024; #90 stays 14 December 2023; #88 stays May 2026 / Updated December 2026. Preserve source-specific dates and refine where earlier substantiated passages emerge. Masterlist and Editorial rules updated.
- Date metadata in all nine existing website pages and all related tiles verified against the CMS (27 date blocks). Promoted to main in [eb3689df07](https://github.com/lucienburm13/prompting-europe/commit/eb3689df075d3cc743d7c73f481c46c84895fe26). No article-body changes.

### Unified Ideas library (9 December 2026)

- **Owner direction:** "Think Europe. Win the World." is the Ideas heading. No separate Signature ideas section. P0 articles appear only once in the normal newest-first library, labelled with a subtle "· Signature" addition to the category kicker. Related cards use the same label. The owner supplied the working host `https://prompting-europe.on.deploybase.dev/`; exact hosting/deployment configuration remains unverified.
- **Committed:** technical renderer [ac542faffe](https://github.com/lucienburm13/prompting-europe/commit/ac542faffe4992ee6521c8cdeafd5d20d3de4959), Ideas index [d6d0458544](https://github.com/lucienburm13/prompting-europe/commit/d6d0458544b380c53d85dddbafbc7f4c4aca19c8), related tile on OKRs page [b318831297](https://github.com/lucienburm13/prompting-europe/commit/b318831297d687075ab9b31cdf8439f0943916d7). Tested renderer with synthetic P0/P1 cards and checked main readback: eight unique article tiles, one signature marker, years 2026, 2024, 2023, 2021, correct heading and no Signature section. Editorial rules tab updated and read back.
- **Outstanding:** verify live refresh/browser rendering; installed Apps Script still uses its older copied code until updated. Continue incremental checked publication.

### Ideas chronology trial — latest contribution (9 December 2026)

- Owner requested to see a trial of sorting by the most recent substantive contribution rather than the origin date. Sort and group by verified Updated / latest contribution, falling back to First documented when no later contribution exists. Keep both metadata labels; undated entries last. For imprecise dates retain actual source precision; use stable ordering of the recorded date strings, with exact day before a month-only value in the same month and month before year-only in the same year, and the final year of an attested range. This is a presentation trial, not a decision to discard First documented.
- Editorial direction for future substantive revisions: develop the ideas with current knowledge and relevant new evidence, integrate it into a coherent standalone article, rather than a chronological dossier or a history of the author. A new external event or technical edit alone does not reset Updated; a substantive new contribution must be evidenced. No article text or source dates changed in this trial.
- Technical generator commit [3c89902f23](https://github.com/lucienburm13/prompting-europe/commit/3c89902f23b5e5178a197318a01447c82c5f05c4); working index on main [d757d71e4f](https://github.com/lucienburm13/prompting-europe/commit/d757d71e4fb84dbeb9bd6951c2d7600b8306d69e). Synthetic fallback/date-range/unknown-date test passed. Verified main readback: eight unique cards in expected order (2026, 2025, 2024, 2023); title, existing tiles and source date labels unchanged. Installed Apps Script still uses its older copied code until updated. Live refresh not independently verified. Earlier first-documented sorting rule is superseded for the duration of this trial.

### Living ideas — substantive revision (9 December 2026)

- **Owner instruction:** where needed, rewrite existing articles with current knowledge and push checked changes immediately. Keep one coherent article per idea, not a diary or dated dossier. First documented stays linked to the earliest incorporated evidence; Updated reflects the date of the substantive revision itself. Do not invent dates or move unchanged articles up. Chronological library still sorts by Updated, with First documented fallback.
- **Six articles revised in their canonical Google Docs and verified:** #2 Relative Acceleration (2026 Innovation Scoreboard, moving comparative benchmarks); #30 Crippling Our Champions (Commission Merger Guidelines adopted 7 December 2026, Innovation Shield, predictable exits; owner's subtitle unchanged); #52 A Single European Startup Entity (March Commission proposal, 23 October Council mandate, founder lifecycle and employee-equity interoperability); #62 OKRs for Europe (One Europe, One Market quarterly review, outcome measures and accountable owners); #64 Scaling Infrastructure (legal versus operational interoperability, trusted AI workflows and market-entry measures); #90 Die or Disrupt (Tata Steel 2025 letter of intent and September 2026 extension, comparison of strategic industrial pathways). Sources are linked at the end of each article. Public sources checked: European Commission, Council of the EU and Dutch government. The September 2026 Tata announcement was available as an indexed official search result, not a full opened page. No final binding agreement or adopted EU Inc regime asserted.
- #72 Community and #88 Mobility Convergence bodies and dates retained: no justified new substantive revision identified. All six revised entries have actual Updated date 9 December 2026, with historical evidence and previous contributions retained in internal notes. Same-date ties use canonical ID; month/year-only dates remain at original precision. The updated CMS and Editorial rules were read back, including working-edition sync status; formal automated release remains LOCKED.
- **Pushed and verified:** [7d3574886c](https://github.com/lucienburm13/prompting-europe/commit/7d3574886cd4d550f565fe6577c6f93d76f60be0). All nine Ideas HTML pages checked before non-force promotion to main; six substantive additions, eight unique index tiles and 26 date blocks verified; no private Google Docs URLs/IDs exposed. Other site sections untouched. The two unchanged article bodies have only related-card metadata changes.
- **Outstanding:** available web lookup could not open the owner-supplied Deploybase Ideas and Crippling Our Champions URLs. Main push succeeded; hosting refresh and browser rendering not independently verified. Existing bound Apps Script still uses its older copied renderer and automatic public release remains disabled. No sharing/hosting configuration changes.

### Brand assets

- `assets/brand/`: original logo, European skyline, ecosystem illustration and rocket-city artwork; `european-skyline-signed.svg` embeds the original skyline and logo for desktop display and standalone reuse. Original assets are unchanged.
- `assets/cities/`: eight reusable city/hub illustrations.
- `assets/shared/`: shared header components.

Preserve original illustrations, proportions and established typography. Reuse these assets rather than recreating the identity unnecessarily.

## 4. Shared navigation and cross-product integration

**Verified in repository:** canonical navigation order is Objectives, News, Events, Community, Capital, Ideas; Work with us is a separate CTA. The logo links to the Prompting Europe home page.

Shared source files:

- `assets/shared/header-template.html`
- `assets/shared/header.css`
- `assets/shared/header.js`
- `assets/shared/embed.js`
- `assets/shared/README.md`

The external application embed is documented at:
`https://prompting-europe.sites.deploybase.eu/assets/shared/embed.js?v=4`

The Events site uses matching local markup and styling. Keep it aligned with the canonical design without removing its product-specific controls.

**News — reported implemented by project owner on 9 December:** shared navigation integration and initiative attribution have been implemented in Lovable. The exact deployed revision was not independently inspected. One remaining link appears to point to a general URL rather than the intended temporary working URL; verify the exact link, its intended destination and the other navigation targets before changing anything. Use the same working-environment link behavior as Prompting Europe and Events. Do not guess or replace working links indiscriminately.

## 5. Events product and data infrastructure

**Verified in repository.** Google Sheets master is the single source of truth. Native Google Calendars provide public subscription feeds. GitHub ICS files remain fallback exports.

The four mutually exclusive editorial calendars are Main, Additional, Policy and Ecosystem. `Organised by` is a separate organiser-type field, not a sponsorship flag.

Publishing architecture:

1. Discovery and verified corrections update the master sheet.
2. Daily Google Apps Script reconciles master IDs into native calendars using managed event tags and safety guards.
3. Scheduled GitHub Actions on `main` fetch the read-only master feed, validate the snapshot, refresh the location cache, and commit changed generated data to `site-v0.1`.
4. The static website reads the generated snapshot.
5. The website is hosted separately on Deploybase; exact branch/deployment mapping still requires live verification.

**Snapshot at baseline:** `site/public/events.json`, generated 2026-12-01 11:47 UTC; 249 events (Main 59, Additional 144, Policy 29, Ecosystem 17). This is a repository snapshot, not an independently verified count in the live master or live website.

**CI evidence:** [Scheduled website snapshot sync on 9 December 2026](https://github.com/lucienburm13/european-startup-events/actions/runs/48237957397) succeeded. [Website validation on 8 December 2026](https://github.com/lucienburm13/european-startup-events/actions/runs/48055030617) succeeded. The sync is scheduled hourly, subject to GitHub Actions scheduling. Successful CI does not establish that the hosting service deployed the latest revision.

Preserve search, filters, hub and URL routing, list/calendar/map views, mobile interactions, calendar subscriptions, submissions and the European Stack Index. The frontend is deliberately dependency-light. MapLibre and OpenFreeMap provide mapping; Tally handles submission intake. The current stack configuration identifies Deploybase / Scaleway / Bunny.net for delivery. Plausible is marked planned, not confirmed active.

### Submission review

Tally writes to a separate Submissions queue. The `site-v0.1` branch contains an event-driven Tally webhook and deferred Apps Script review implementation using the OpenAI Responses API and web research. It prepares AI review and proposed fields. The live Tally/Apps Script deployment and configuration have not been independently verified in this audit. The `main` branch was restored to its earlier Apps Script version; do not assume the two branches contain identical backend code.

The human decision gate is mandatory. Automated enrichment must not set the human Decision, assign a Master ID, confirm a match without human approval, edit Events, or publish directly. Keep formulas, stable event IDs, duplicate checks and audit trails intact.

## 6. Open work and verification checklist

| Priority | Item | Status / next action |
| --- | --- | --- |
| 1 | Deployment reconciliation | Compare actual Deploybase project configuration, source branch, deployed revision and public rendering with the verified repositories. Deploybase account access was not available during this baseline audit. |
| 1 | News link alignment | Lovable navigation implemented per owner. Identify the general URL that needs the temporary working URL, verify its destination, then make the smallest authorised correction. |
| 2 | Cross-site navigation consistency | Check each navigation target, logo link, active state and mobile menu across all three products. Compare desktop and mobile layouts. |
| 2 | Homepage hero treatment | Implemented and committed; original artwork preserved. Desktop uses self-contained signed SVG; under 1000px, responsive CSS overlay (18px right, 14px bottom) avoids cropping. Source checks passed; live Deploybase and desktop/mobile visual checks remain open. |
| 2 | Events operational integrity | Confirm live source-of-truth feed, current website snapshot, calendar reconciliation and Tally review configuration when investigating related functionality. |
| 3 | Objectives content quality | Continue validating benchmark comparability, definitions, source dates and unresolved original measures. |

No deployment, redesign or data migration is authorised by this checklist alone.

## 7. Maintenance protocol

Update this file after each material change or verified operational milestone:

- Date and concise change description.
- Repository, branch, relevant files and code commit SHA.
- Deployment target and deployed revision, if verified.
- What was actually tested, including relevant desktop/mobile or workflow checks.
- Decisions, unresolved dependencies and next action.
- Explicit distinction between proposed, implemented, committed, deployed and tested.

Keep the current status concise and retain important decisions. Read this file and inspect the relevant current code before restarting work in a new session. Do not infer completion from an old conversation or from a successful commit alone. Do not record credentials, tokens, private correspondence or unnecessary private data here.

## 8. Status history

- **2026-12-09:** Initial status baseline reconstructed from both GitHub repositories, branch histories, shared component files, Events configuration, snapshot and Actions results. Owner confirmed the Lovable integration; temporary working URL alignment remains to be verified. No application code or hosting configuration changed as part of this documentation baseline.
- **2026-12-09:** Owner authorised the homepage hero signature. Implemented in `index.html` and `assets/brand/european-skyline-signed.svg` on `main` ([b1365b0e17](https://github.com/lucienburm13/prompting-europe/commit/b1365b0e172355c192003787ca37d1023cb8dd1d)). The desktop derivative embeds the exact original image and logo (200px wide at full 2048px asset size, 82% opacity); smaller screens use the same logo as an overlay so it is not lost when the illustration is cropped. Repository readback verified both changed paths, original asset hashes, embedded source bytes, removal of old central positioning and responsive source/overlay rules. Browser rendering was not completed; public Deploybase URL was unreachable from the available web/runtime tools. Deployment and visual desktop/mobile checks remain unverified. No other product or hosting configuration changed.
