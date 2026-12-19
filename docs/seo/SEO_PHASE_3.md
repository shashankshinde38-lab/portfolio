# Phase 3 Organic Search, QA and Monitoring

## Search audit

The canonical production property is https://shashankshindeportfolio.vercel.app/. On December 19, OpenSEO's connected Search Console property reported the homepage as indexed, with a selected canonical on that same host and a last crawl of December 10. The finalized November 19 to December 16 query-by-page extract returned one row for "shashank shinde" with 14 impressions, no clicks and an average position of 9.6. The separate query sample requiring at least 50 impressions and positions 5-20 returned no qualifying rows. Search Console omits some queries, so these extracts establish neither total demand nor zero visibility elsewhere.

The seven priority URLs already serve useful public content. Keep URLs and existing metadata stable while Google processes them. The live crawl passed all 24 sitemap pages and 29 additional page and asset URLs after the Phase 3 Vercel release. One earlier attempt timed out fetching Experience and succeeded on retry. Each priority page returned HTTP 200, used a self-canonical, had no indexing restriction, was listed in the sitemap and was reachable by one link from the homepage in initial HTML. Distinct inbound pages for Projects, Contact, Experience, My Story, DRIWE, Grosido and Ride Sharing were 22, 23, 3, 23, 10, 9 and 9 respectively. The table records the indexed-state read separately from the HTTP and HTML crawl.

| URL | December 19 indexed-state read |
| --- | --- |
| [/projects](https://shashankshindeportfolio.vercel.app/projects) | Discovered, currently unindexed |
| [/contact](https://shashankshindeportfolio.vercel.app/contact) | Unknown |
| [/experience](https://shashankshindeportfolio.vercel.app/experience) | Unknown |
| [/my-story](https://shashankshindeportfolio.vercel.app/my-story) | Unknown |
| [DRIWE](https://shashankshindeportfolio.vercel.app/projects/driwe-qa-case-study) | Discovered, currently unindexed |
| [Grosido](https://shashankshindeportfolio.vercel.app/projects/grosido-qa-case-study) | Discovered, currently unindexed |
| [Ride Sharing](https://shashankshindeportfolio.vercel.app/projects/ride-sharing-testing-case-study) | Unknown |

Coverage wording changed for several URLs since the Phase 2 snapshot. Google returned no last-crawl date or selected canonical on these seven. Treat this as an index-state snapshot. The dedicated portfolio-gsc identity previously listed only the legacy property. OpenSEO's connected canonical property supplied this read. See the [Phase 2 report](SEO_PHASE_2.md) and [Google's recrawl guidance](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).

## Organic content plan

Phase 3 reuses the December India/English keyword research and result samples. Broad automation queries primarily lead to tool documentation and tutorials. Portfolio searches favor concrete examples. Freelance and broad testing-service queries often surface marketplaces and agencies. The portfolio has the strongest basis for specific, demonstrable QA problems and professional intent. Reported metrics below are the provider's estimates from earlier research. Long-tail sketch terms have unknown demand and position.

| Priority | Search intent and keyword | Target and supporting evidence | Next piece of evidence |
| --- | --- | --- | --- |
| 1 | Portfolio discovery and recruiter evaluation. "software testing portfolio" (30 estimated monthly searches), "QA engineer portfolio" (10) | /projects owns the portfolio topic. Link the QA Lab and individual cases for proof. | Add a small, runnable example that supports a case and demonstrates assertions, expected results, and limitations. |
| 1 | Freelance QA engineer, freelance automation testing, API and mobile QA enquiries | /contact owns vendor and engagement intent. /manual-testing, /api-testing and /mobile-testing show methods and link back to contact. | Use the existing enquiry categories to learn what qualified enquiries ask for. Add only a confirmed deliverable or FAQ with a genuine example. |
| 2 | Checkout regression when a discount or inventory changes | Grosido case study supports the implementation story. /skills/selenium-automation remains the home for general Selenium expertise. | Publish a synthetic price recalculation fixture, test states, expected output, and an example failing assertion. |
| 2 | Concurrent seat reservations, REST API conflict validation and retry behavior | Ride Sharing case study explains the workflow. /api-testing owns the broader service and methodology. | Publish a small mock REST contract with two competing requests and assertions for accepted and rejected actions. |
| 2 | Software tester Pune (70 estimated monthly searches, KD 5), QA automation engineer India | /about owns the professional identity and Pune relevance. /experience covers work history and evidence. Recruiters can use /contact and the published PDF. | Check consistency with the resume and public LinkedIn profile once owner access is available. |
| 3 | JMeter burst versus sustained load, Android network interruption testing | DRIWE and Urban Build cases provide relevant subject matter. /performance-testing and /mobile-testing handle discipline-wide intent. | Produce sanitized synthetic load profiles or an offline/reconnect state matrix. Label all simulations and distinguish them from client outcomes. |

Start with reproducible material that can be hosted within the existing portfolio or a verified public GitHub repository. Publish only evidence that can be reproduced and shared. Exclude real customer records, internal identifiers, private endpoints, and unpublished client screenshots. Avoid commitments, outcomes, or benchmark figures that are absent from the evidence. Review the result set and query-page data after each publishing cycle. See [keyword strategy](KEYWORD_STRATEGY.md).

### Editorial architecture when evidence is ready

Use a small Field Notes section after at least two reviewed, substantive articles exist. The new section should serve repeatable technical examples and link to the case and discipline that provide context. Keep the initial exercises in the existing cases if they cannot support standalone pieces yet. This phase adds no new public content routes while publication-ready artifacts are unavailable.

If the threshold is met, keep notes as typed local content for the App Router. Reserve stable slugs in a single registry with author identity, original publication date, actual revision date, excerpt, social image and related case/notes. Render the reading view on the server. Derive static params, metadata, canonical URLs, BreadcrumbList and Article JSON-LD, and sitemap entries with the existing SEO helpers. Generate RSS from the same released records only once real articles are live. Use the editorial layout and typography already present on the case pages. Leave unapproved drafts outside public routing and make unknown slugs return 404.

## Production analytics and indexing

### Owner workflow

1. In the verified canonical Google Search Console property, open Sitemaps and confirm it reads /sitemap.xml. In URL Inspection, use Test live URL for each priority URL, starting with Projects and Contact. Request indexing once where the option is available. Log request date, screenshots of the live verdict, and the later indexed-state verdict separately. If additional read access is needed, share the canonical property with the intended Search Console connector. [Google recrawl requests](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
2. In Bing Webmaster Tools, import the canonical property from Google Search Console or choose Meta tag authentication. Place the verification value in BING_SITE_VERIFICATION for Vercel Production, redeploy, confirm the public msvalidate.01 tag, and finish verification in Bing. Submit the canonical sitemap and run Bing URL Inspection. Record ownership, sitemap acceptance and actual URL index status separately. [Bing verification](https://www2.bing.com/webmasters/help/add-and-verify-site-12184f8b) [Bing sitemaps](https://www2.bing.com/webmasters/help/sitemaps-3b5cf6ed)
3. In GA4 Admin > Data streams, select or create a web stream whose URL is the canonical portfolio. Configure NEXT_PUBLIC_GA_MEASUREMENT_ID in Vercel Production and redeploy. The previously visible OpenSEO stream belonged to another site. Use an accepted on-site analytics preference to test page_view for one initial load and each client navigation. Verify project_view, case_study_view, resume_download, email_click, github_click, linkedin_click, contact_start and contact_submit_success. Use DebugView or Realtime and disable overlapping enhanced history, file, form, and outbound measurement where these custom events already cover the action. Mark contact_submit_success as a key event. Use reasonCategory for freelance QA and automation, with a fixed category only. Verify no name, email, phone, free text, or query parameters appear in the analytics requests.
4. For genuine notification delivery, the owner must approve a production fixture and recipient details. Observe the success response, the corresponding private admin record, and receipt on the configured notification channels separately. Keep notification contents and personal data out of the report. Phase 3 uses intercepted browser requests and creates no live test enquiries.

Use a supported debug session when checking [GA4 DebugView](https://support.google.com/analytics/answer/7201382). Configuration uses the existing GA4 consent control and Bing setting. A pre-consent browser must emit no Google tag or analytics requests. Denial must keep measurement disabled. A configurable stream and locally observed browser events do not establish data collection by the owner's GA4 property. See [SEO monitoring](SEO_MONITORING.md).

## Regression maintenance

| Area | Finding and resolution |
| --- | --- |
| Ability Card | The fixture waited on retired artwork and relied on an animation progress threshold. It now holds the current portrait request, verifies progress is still incomplete, checks that the stage is inert, verifies close during loading, and waits for semantic readiness before testing interaction. The expected skill labels, ratings and dimensions match the current approved card. The accessibility sweep exposed a label mismatch when the full card content was nested inside a custom button. The card now has a separate native flip control and exposes its portrait, heading, and text independently while keeping the stage's existing pointer gestures and visuals. |
| Project stack | The preview screens scroll under visitor control independently of sticky cards. Replaced the old page-driven scrubbing and data-scrub expectations with separate checks for overlap, manual keyboard and button scrolling, clamping, responsive layouts and reduced-motion layout. |
| QA Lab and contact | Replaced historical classes and labels with accessible controls and current semantics. The Lab test checks map pan/zoom/reset, list filtering, inspector focus and return. The contact test intercepts submissions, checks validation, back-step retention and the failure state. The responsive success test checks a single event with the fixed freelance category and no form fields. The public PDF test checks the payload signature and completes a browser download. |
| Door navigation | Recording frames in the page could lose them during cross-document navigation. The fixture now waits for the live site header before interacting, records through a Playwright binding into Node, and checks movement order and position independently of document lifetime. |
| QA Lab stacking | At some desktop widths the fixed theme switch intercepted clicks on the Lab's view button. The Lab header now reserves space for the theme switch at those widths. The pointer switch from canvas to list and back to canvas passed on the production site at 1440 px. |
| Crawl and CI | The crawler reports incoming links and initial HTML depth from the homepage, rejects orphaned sitemap pages, and checks social image response types. The GitHub workflow adds a production-build browser gate on pull requests and main pushes. It runs the read-only browser suite serially, including the 320 px WCAG-tagged axe sweep in both themes, and still runs the three-sample production Lighthouse budget on its scheduled or manual path. Only the axe test dependency was added. The direct Ability Card route is scanned after its ready state so the label and contrast checks exercise the interactive card. |

Use npm run build and npm run start locally, then run npm run test:browser, with TEST_BASE_URL set if the server is not on port 3000. The suite defaults to installed Edge on Windows and bundled Chromium elsewhere. The checks exercise real rendering and browser interactions with intercepted write requests.

The credentialed admin test requires ADMIN_TEST_PIN and a suitable backend. The older live/API/Python regression scripts can create or remove a real enquiry or trigger notifications. Run them only against an authorized environment with controlled test records, recipients, and the appropriate credentials. The automated axe scan does not establish complete WCAG conformance. Search Console, Bing, GA4, physical-device field measurements and actual notification receipt are separate evidence sources.

## Real-user performance and future hero

The Phase 3 public CrUX Vis query received HTTP 404 for both the canonical origin and homepage history requests. Field LCP, INP and CLS remain unavailable. The Phase 3 local before-and-after production builds each emitted 10 distinct homepage script references totaling 664,324 uncompressed bytes. These are build output measurements. The Phase 2 live lab comparison is the reference baseline: median mobile performance 98, LCP 1.55 seconds, TBT 110 ms and CLS 0; desktop performance 100, LCP 0.48 seconds and CLS 0.001. Use CrUX and Search Console Core Web Vitals first. Record the origin/page, 28-day window, device form factor, p75 LCP/INP/CLS, and coverage. Segment phone and desktop. Field data and lab Lighthouse answer different questions. Avoid a new telemetry client while field data is sparse. If an owner-approved measurement gap persists, evaluate a sampled, consent-gated approach with narrow route/metric values and explicit retention. Keep full URLs, contact details, and device fingerprinting out of telemetry. The existing three-run Lighthouse median gate stays in place.

Future interactive hero work should keep the same H1, professional text, navigation, metadata and canonical in server HTML. Preserve Ability Card keyboard and touch behavior. Reserve fallback dimensions, load WebGL or game logic only after user intent, respect reduced motion, and retain a static experience. Before approval, rerun the same mobile and desktop profiles and keyboard, touch, contrast and layout checks. See [Chrome UX Report guidance](https://developer.chrome.com/docs/crux/guides/crux-api) and the [Phase 2 homepage baseline](SEO_PHASE_2.md).

### Live homepage lab comparison

Lighthouse 13.8.0 on Edge ran three cold navigations per preset against production on December 20 IST, using the same mobile/desktop simulation as Phase 2. Mobile scores were 98, 95 and 98. Desktop scores were 98, 100 and 100.

| Median | Phase 2 mobile | Phase 3 mobile | Phase 2 desktop | Phase 3 desktop |
| --- | ---: | ---: | ---: | ---: |
| Performance | 98 | 98 | 100 | 100 |
| LCP | 1.55 s | 1.66 s | 0.48 s | 0.45 s |
| Total Blocking Time | 110 ms | 128 ms | 0 ms | 29 ms |
| CLS | 0 | 0 | 0.001 | 0.001 |
| JavaScript bytes transferred | 173,599 | 173,593 | 173,648 | 173,595 |
| Speculative route requests | 0 | 0 | 0 | 0 |

The slowest mobile LCP was 1.84 seconds. Initial script transfer was effectively unchanged, and all six runs scored 100 in accessibility. SEO scored 100 in five runs. The other desktop run scored 92 after Lighthouse timed out on robots.txt, which passed the live crawl. Mobile median LCP and blocking time were slightly higher than the last Phase 2 sample. This repeat supplies lab evidence and does not establish a field trend.

## Release validation

- Production build, TypeScript, lint and generated HTML validation passed. The local production crawl and final [Vercel release](https://github.com/shashankshinde38-lab/portfolio/commit/b17360e) each passed the 24 sitemap pages and 29 additional checks. Production also passed the live 1440 px QA Lab view switch and the native Ability Card keyboard flip and readable heading checks.
- Ability Card loader, desktop drag, double-click flip, touch, and reduced motion passed locally. The axe sweep passed 26 routes in both themes at 320 px after the accessible control fix. The contact suite passed six responsive review layouts and verified only the approved event properties on an intercepted success. Tests generated no live enquiries. The Chromium production-build gate also passed for the deployed application commit. [GitHub Actions run](https://github.com/shashankshinde38-lab/portfolio/actions/runs/50523961856)
- The final local door suite passed seven cases, including saved recording across navigation, Escape, reduced motion, Back, and the camera handoff. The project stack suite passed 30 checks. The reference UI script covers 24 routes and 171 layout samples and checks the public resume download. The read-only Node/security suite passed 20 checks with the credentialed admin case skipped.
- Legacy ad hoc scripts that expect the former simulator are superseded by the active QA Lab coverage. Live or credentialed tests that write enquiry records remain separate.

## Weekly and monthly maintenance

- Weekly, verify HTTP status, self-canonicals, initial HTML links, robots and sitemap. Record Google and Bing inspection changes against the deployed commit and dates of any owner requests.
- Weekly, review finalized Search Console clicks, impressions, CTR and position by query and landing page. Compare like-for-like periods and measure non-branded discovery separately from name searches.
- Monthly, compare the same Lighthouse presets and CrUX device groups. Check attributable reasons for changes in traffic, coverage or results before editing titles or copy.
- Monthly, validate GA4 consent and key event capture if the owner has connected the correct stream. Review genuinely qualified enquiries, case views and resume interactions.
- Monthly, review the next content draft for reproducibility, publication approval, links, author identity, form usability, rights, and claims. Check Bing and Google separately. Retain a change log and distinguish search appearance, citations, indexed states, and lab results.
