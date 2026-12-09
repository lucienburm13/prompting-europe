# Prompting Europe editorial CMS — batch 0

Status: technical prototype, not deployed. The repository is public; draft content, Drive IDs, credentials and preview archives must remain in the private PE Drive. This branch contains only reusable code and synthetic tests. Never push draft documents to GitHub. Do not merge this branch or launch the website just to test the CMS.

## Sources of truth

- **Content map**: canonical ID, title, family, priority, original topic relationships and historical research.
- **CMS**: Doc URL, stable slug, verified First documented / Latest contribution dates, verified public evidence links, related canonical IDs, author/credit, rights review, and editorial state. Titles, families and priorities are formulas linked to Content map. Date strings use YYYY, YYYY-MM, YYYY-MM-DD or YYYY–YYYY. The first verified date controls chronology. Never backdate the actual publication.
- **Google Docs**: first paragraph has the native Subtitle style (one-sentence thesis, <=260 characters); then body paragraphs, native headings, flat lists, tables, bold/italic/link formatting and inline images. The website supplies the H1 from Sheets. Use one tab per document. Add alt text and visible image credits; clear all public links and rights before marking Ready. Floating drawings, nested lists, footnotes, internal doc links and unsupported elements fail closed instead of silently disappearing.
- **Drive backups**: private standalone HTML preview and ZIP of generated website files, including extracted images. The original Docs remain editable and retain Google's revision history.
- **GitHub**: only owner-reviewed release output on main; no private Doc IDs, credentials, or previews in the release manifest. Content-addressed images are stored once under ideas/media/. Current homepage, Objectives, Capital, Community, Work with us, News and Events are not overwritten. The existing Ideas page shell and brand are reused. Existing legacy public cards remain until replaced by released canonical pages.

## One-time setup (owner authorisation required)

1. Open the existing PE Ideas Masterlist, then Extensions → Apps Script. In its bound project create/paste the contents of [Code.gs](Code.gs) into Code.gs. If the project already contains unrelated scripts, retain them and merge any existing onOpen menu handler rather than overwriting them.
2. In Apps Script Project Settings enable Show "appsscript.json" manifest. Copy [appsscript.json](appsscript.json) into the manifest (or, on an otherwise empty default project, enable the Docs API v1 advanced service via Services + and use V8). Save.
3. Refresh the spreadsheet. The **Prompting Europe** menu appears. Choose **Install hourly private preview**, authorise the scopes under the PE account, and let the initial preview succeed. The code creates a time-driven hourly trigger only after the first private preview succeeds. Apps Script uses Sheets read/write for its status columns, Docs read-only, Drive for private backups, URL fetch for Google image bytes and public GitHub source, and trigger management. The code reads only the linked article documents and configured backup folder; no account-wide searching.
4. In CMS setup, confirm Runtime and Private preview. Download/open the HTML preview locally; the ZIP is a website-file backup. Edit the pilot Google Doc, choose Generate private preview now, and confirm the changed sentence appears in the new preview. The hourly trigger updates the private preview when content changes. No GitHub token is needed for previews.

## Production

1. Copy the native Drive template to the appropriate private folder and fill in the subtitle and body. Link the Doc to the existing canonical CMS row (no duplicate titles/metadata in the Doc).
2. Fill verified metadata and related IDs in CMS. Existing date candidates in Masterlist are not automatically treated as verified dates. Draft/In review/Ready articles appear only in the private preview. Review the rendered content, original sources, images, attribution and mobile layout. Unsupported document features are reported; fix them before release. A missing Doc, missing verified date, missing author/credit or unchecked rights/sources prevents release.
3. **Ready** means eligible for a candidate, not approved for public publication. Select Prepare release candidate (private). The candidate includes Ready plus unchanged previously Published pages, exact SHA-256 digest and base commit; it will refuse to silently republish a changed Published doc. If a previously published doc changes, review it and mark Ready explicitly. Review the release candidate HTML and ZIP. A changed document, metadata, or main HEAD invalidates the candidate and requires re-preparation. Existing published articles cannot be removed or renamed by this tool; that requires an explicit migration.

## Publication — separate from setup and draft production

Do not perform these steps until the owner has explicitly authorised the public launch or release batch. Create a GitHub fine-grained personal access token restricted to lucienburm13/prompting-europe, Contents read/write; set it via the Prompting Europe menu (user properties). Never paste it into Sheets, a Doc, chat, source code, or a commit. Do not authorise other repositories. Set the **Public release** setting to exactly `ENABLED BY OWNER`, then choose **Release reviewed candidate** and confirm the reviewed digest. The code recalculates the entire package, verifies the exact digest and current main ref, creates binary image blobs and a single Git tree/commit, and updates main without force. The lock resets after a successful commit. A commit is not proof of deployment: verify the actual Deploybase revision/rendering separately. Scheduled preview never publishes.

## Testing

Run `node editorial-cms/tests.cjs` from the repository root with Node 18+. Tests exercise the exact pure renderer in Code.gs with synthetic document structures (no credential or network access), including the gate, change detection, image assets, related links, historical grouping and HTML escaping. The actual Google Sheet and pilot Doc were also read through the authorised Google connector in the build session: a real text edit changed the generated detail HTML and fingerprint. Apps Script installation/authorisation, hourly trigger, actual image download and GitHub release/deployment have not been live-tested. Owner setup is required to complete acceptance. Never claim the timer or deployment is active until it has actually run.

Recovery: keep the previous Drive backup and Git commit; inspect CMS setup and Apps Script Executions. Correct the underlying Doc/metadata, regenerate a candidate, and approve again. Do not force-update main or delete old files.
