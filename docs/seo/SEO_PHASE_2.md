# Phase 2 SEO and homepage performance

[Phase 1 review](SEO_REVIEW_2026-12-19.md) · [Keyword strategy](KEYWORD_STRATEGY.md) · [Search and analytics monitoring](SEO_MONITORING.md)

## Homepage diagnosis and changes

The previous Lighthouse 75 mobile and 90 desktop scores were single samples. In the new baseline, the three mobile scores were 79, 94 and 99, and the three desktop scores were 100, 99 and 100. That spread does not establish a sustained regression. Each mobile waterfall showed 11 speculative React Server Component requests for five visible link destinations. The first mobile trace attributed much of the JavaScript work to the document and shared chunks. The portrait was already responsive WebP with high fetch priority and known dimensions. The 3D Ability Card was already loaded on demand.

- Disabled speculative viewport loading on the hero links. Next links still route normally and are present in the initial HTML.
- Composed the static homepage project section on the server and retained interactive monitor and stack components. That avoids shipping the entire project catalog as homepage rendering code. The stack only measures card geometry as it approaches the viewport.
- Deferred desktop portrait canvas allocation and decoding of the color layer until pointer movement. The initial portrait, primary H1, professional text and accessible Ability Card button remain available in server HTML.
- Scoped contrast changes to foreground tokens and existing accent roles. Related surfaces, themes, animations and route metadata retain their existing design.

## Repeated production Lighthouse

December 19, 2026. Each row is the median of three cold runs against the canonical homepage, before and after performance release 9d2237f. The later 8fc599b visual follow-up passed the live crawl. An initial follow-up browser batch encountered connection timeouts. An independent OpenSEO fetch confirmed the production homepage and Projects HTML and canonicals. The subsequent live Lighthouse retry completed all six samples. Lighthouse 13.8.0 used headless Edge 159 with storage reset enabled, navigation mode, simulated throttling, and the same category selection (Performance, Accessibility, SEO). Mobile used 412 x 823, 150 ms RTT, 1,638 kb/s and a 4x CPU slowdown. Desktop used the desktop preset at 1350 x 940, 40 ms RTT, 10,240 kb/s and a 1x CPU multiplier. JavaScript is the Lighthouse network transfer size, including resources reported as scripts in that navigation.

| Metric | Mobile before | Mobile after | Desktop before | Desktop after |
| --- | ---: | ---: | ---: | ---: |
| Performance score | 94 | 93 | 100 | 100 |
| LCP | 1.55 s | 1.56 s | 0.52 s | 0.43 s |
| FCP | 1.55 s | 1.56 s | 0.49 s | 0.43 s |
| Speed Index | 1.97 s | 2.36 s | 0.78 s | 0.84 s |
| Total Blocking Time | 255 ms | 282 ms | 0 ms | 0 ms |
| CLS | 0 | 0 | 0.001 | 0.001 |
| Script bytes transferred | 227,656 | 173,448 | 241,392 | 173,442 |
| Script requests | 15 | 9 | 17 | 9 |
| Speculative route requests | 11 | 0 | 21 | 0 |
| Script evaluation in the browser trace | 854 ms | 479 ms | 371 ms | 153 ms |
| Style and layout in the browser trace | 1,692 ms | 1,469 ms | 539 ms | 385 ms |

Mobile performance samples were 79/94/99 before and 84/93/98 after. Desktop samples were 100/99/100 before and 100/100/100 after. The maximum mobile LCP improved from 1.95 s to 1.68 s. All mobile samples met the 2.5 s lab LCP target, while the mobile median score, LCP and blocking time did not improve. The network and trace data show that initial script transfer fell 24% on mobile and 28% on desktop, route prefetch disappeared from the measured initial load, and mobile script evaluation fell 44%. Style and layout remain the largest identified main-thread category. Fonts were already local and subsetted, and the portrait was already responsive and marked high priority. The waterfall still shows four font faces requested off the shared stylesheet, so a future change should profile which visible elements use those fonts before changing load priority. All runs scored 100 in Lighthouse Accessibility and SEO.

The scheduled mobile Lighthouse workflow now checks the median of three cold runs against the existing quality thresholds and a 2.5 s LCP budget. Its evaluator was checked against real reports and a simulated over-budget median; the scheduled job itself has not yet run with this change.

### Live repeat after the visual follow-up

| Metric | Mobile median | Desktop median |
| --- | ---: | ---: |
| Performance score | 98 | 100 |
| LCP | 1.55 s | 0.48 s |
| Total Blocking Time | 110 ms | 0 ms |
| CLS | 0 | 0.001 |
| Script bytes transferred | 173,599 | 173,648 |
| Speculative route requests | 0 | 0 |

Mobile scores were 98/96/100. Desktop scores were 100/100/100. The slowest mobile LCP was 1.83 s. The repeated improvement is in the request count and client work. Mobile LCP was about 1.55 s both before and after, and the two post-change Lighthouse batches had different mobile medians (93 and 98). All accessibility scores in this repeat were 100. SEO scored 100 in five runs. The remaining desktop run scored 92 because Lighthouse timed out fetching robots.txt. The live crawler and a subsequent HTTP request validated that endpoint.

The final local production build was also measured three times per preset with the same Lighthouse settings on localhost. Mobile scores were 99/97/78 (median 97) and LCP was 1.70 s median. Desktop scores were 100/100/100 and LCP was 0.46 s median. These localhost measurements do not include delivery from Vercel and are not compared with the live baseline.

Field LCP, INP and CLS were unavailable from the preceding CrUX check. The lab results cannot establish real-user CWV or INP. For repeated measurements, run npx lighthouse@13.8.0 against the canonical homepage with the same category selection and headless browser, adding --preset=desktop for desktop. Store one JSON file per run and use --save-assets to retain the devtools log and trace for diagnosis.

## Indexing and content

All seven priority URLs returned HTTP 200 in the baseline crawl and were in the sitemap with a self-canonical and initial HTML. The shortest crawlable path from the homepage was one link for each, including /experience. The baseline found two other pages linking to /experience, compared with 9 to 24 for the other six. Added contextual career and case-study links, explained freelance deliverables on /contact, and used the existing DRIWE, Grosido and Ride Sharing evidence to add reproducible validation criteria. The three cases cover different failures and test inputs. A five-word shingle comparison across the 24 baseline pages found a maximum Jaccard similarity of 0.241, between the API and mobile discipline pages. No priority pair was substantially similar in that comparison. The content changes do not establish Google recrawling or selection.

| URL | Latest Search Console indexed-state read |
| --- | --- |
| /projects | Unknown |
| /contact | Discovered, currently unindexed |
| /experience | Unknown |
| /my-story | Discovered, currently unindexed |
| /projects/driwe-qa-case-study | Discovered, currently unindexed |
| /projects/grosido-qa-case-study | Unknown |
| /projects/ride-sharing-testing-case-study | Unknown |

The post-deployment Search Console read through OpenSEO confirmed the homepage was indexed with the canonical host and a December 10 last crawl. All seven priority URLs remained unindexed. Three coverage labels differed on the repeat read and no selected canonicals or crawl timestamps were returned for these seven. The separate portfolio-gsc connector lists only the legacy URL-prefix property and received HTTP 403 for the canonical property. Open the canonical URL-prefix property in Search Console. Paste each full URL (canonical origin plus the path in the table) into **URL Inspection**. Start with /projects and /contact. Run **Test live URL** and confirm Google reports that the page is available. Use **Request indexing** when offered, record the date separately from the indexed verdict, and check both again in the next weekly review. The sitemap is already referenced by robots.txt and was verified live. [Google recrawl guidance](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)

## Keyword opportunities

OpenSEO India English monthly estimates. The current finalized Search Console query-page sample returned one branded row, with 14 impressions for “shashank shinde.” Other terms below are opportunities, with no observed Search Console position in that returned sample.

| Keyword or cluster | Est. monthly searches | KD | Landing page and intent |
| --- | ---: | ---: | --- |
| Software testing portfolio / QA engineer portfolio | 30 / 10 | Unknown | /projects. Project evidence and portfolio examples. December research reused. |
| QA automation engineer India / software tester Pune | Unknown / 70 | Unknown / 5 | /about for professional identity and geographic relevance. |
| Freelance QA tester India / freelance automation testing engineer / hire freelance QA engineer | Unknown | Unknown | /contact for scoped independent QA work. Hiring marketplaces and remote role listings dominate the sampled hire query. |
| Manual testing services | 140 | 51 | /contact for enquiries, with /manual-testing showing methodology. Agency pages dominated the sampled SERP. |
| Selenium automation testing | 3,600 | 32 | /skills/selenium-automation for implementation patterns and the related Grosido example. |
| Playwright automation testing | 720 | 45 | /skills/playwright-automation for portfolio evidence. Playwright documentation and tutorials dominated the sampled SERP. |
| API testing services | 70 | 51 | /contact for enquiries, with /api-testing and the ride-sharing case as evidence. |
| Mobile app testing services | 170 | 20 | /contact for enquiries, with /mobile-testing and Android case evidence. |
| Performance testing services | 90 | 27 | /contact for enquiries, with /performance-testing and the DRIWE case for technical scope. |

QA engineer portfolio results included Paula Rybicka's GitHub portfolio and The Testing Academy. Concrete downloadable or reproducible examples are the best fit for that intent. Commercial searches often reach agencies and marketplaces. Use direct language about your actual scope and experience. New material should use cleared test logs or sanitized fixtures. An original article on checking concurrent reservations or verifying checkout prices after a promotion change can build on the existing cases once any example data and screenshots are approved. Avoid publishing client artifacts without permission.

## Future interactive hero contract

Keep the professional introduction, H1 and primary links in initial HTML. Reserve the portrait slot's dimensions for a static fallback. Load any game, inventory, skill tree or WebGL experience after interaction and preserve a usable keyboard path, touch support, reduced motion and the existing Ability Card entry point. Verify loading and interaction on a phone profile before replacing the current media resource.

## Release and accessibility verification

Vercel deployed [9d2237f](https://github.com/shashankshinde38-lab/portfolio/commit/9d2237f) and the visual follow-up [8fc599b](https://github.com/shashankshinde38-lab/portfolio/commit/8fc599b). The live production crawl passed all 24 sitemap routes and 29 additional URLs. It checked initial HTML, unique titles and descriptions, single H1, canonicals, robots directives, JSON-LD syntax and types, social metadata, internal links and assets. Both favicon checks passed, including the live compatibility URLs. Fifteen redirect probes across both hosts went directly to successful canonical pages. Six social images decoded at 1200 x 630, and six crawler user-agent probes returned HTTP 200, including Googlebot-Image on the favicon and OAI-SearchBot and Claude-SearchBot on Projects. Google controls the icon, title and text it shows for a particular query.

The production-build axe sweep at 320 px covered 24 sitemap routes, /work and a deliberate 404. Baseline contrast findings fell from 484 matched elements across 22 routes to zero in the light theme, and from 157 across 21 routes to zero in the dark theme. The checked WCAG A/AA rules reported no other violations, and no page overflowed horizontally. Automated coverage does not represent a full WCAG conformance assessment. GitHub and Trailblazer profile links resolved. LinkedIn returned HTTP 999 to the automation client, so the profile itself could not be reverified with that probe.

The production build, TypeScript, lint and built-HTML checks passed. The automated Node suite recorded 20 passes and one skip for the credentialed admin scenario. All 15 production-build browser journeys and 20 layout captures passed on Edge with 320 px, Pixel 7, 820 px tablet and 1440 px desktop emulation. These covered keyboard navigation and focus return, QA Lab filtering and canvas interaction, optional intro and reduced motion, the project and Back journey, contact, PDF download and privacy-safe contact analytics payloads. All six contact form review layouts passed, including landscape. A separate check verified canvas initialization on pointer movement, keyboard opening and closing of the Ability Card, focus return and the homepage H1, portrait and project link with JavaScript disabled. Enquiry responses were intercepted to verify failed retry and confirmed success. Physical devices, real notification delivery and GA4 receipt require separate verification. The credentialed tests that create or delete real enquiry records were outside this release verification.

Additional regression scripts exposed pre-existing test drift. The old Ability Card fixture has a load-progress timing threshold and expects rating values that differ from the pre-change release. The project stack suite reproduced the same two failures on both builds: it expects vertical page motion to scrub a preview screen and expects an obsolete data-scrub attribute. The current previews have explicit scroll controls. The old reference suites also use historical selectors for the lab and contact; the focused browser journeys exercise those flows through their current controls. The full legacy suite is not green. The separate door regression now passes all seven checks on the final local production build. The follow-up prevents incidental horizontal scrolling of the desktop door wall and aligns the overlay with the selected arch at the animation handoff. A direct check measured zero difference in its x, y, width and height. The same follow-up removed the invisible decorative box that expanded the page body by 8 px at 640 px on all five discipline pages. All five 640 px layouts and the exact homepage-to-Manual QA transition passed again on production. The broader live door fixture lost its trace across navigation, so full door suite coverage is local. A keyboard check on the local production build confirmed the project preview scroll control works.

## Files modified

| Area | Files |
| --- | --- |
| Homepage and hero | app/page.tsx, web/pages/HomePageContent.tsx, web/sections/Hero/HeroSection.tsx, web/components/LiquidReveal/LiquidReveal.tsx |
| Homepage project presentation | web/components/ProjectLaptopShowcase/ProjectPreviews.tsx, web/components/laptopshowcase/ProjectLaptopShowcase.tsx, web/components/ProjectStack/ProjectStack.tsx |
| Content and links | app/contact/page.tsx, app/experience/page.tsx, app/my-story/page.tsx, app/projects/page.tsx, app/projects/driwe-qa-case-study/page.tsx, app/projects/grosido-qa-case-study/page.tsx, app/projects/ride-sharing-testing-case-study/page.tsx |
| Contrast and case-study keyboard access | web/styles/tokens.css, web/components/SubpageLayout/SubpageLayout.css, web/components/SpecialtyLayout/SpecialtyLayout.css, web/components/ProjectHoverPreviewList/ProjectHoverPreviewList.css, web/components/ProjectLaptopShowcase/ProjectPreviews.css, app/my-story/my-story.css, app/not-found.css, app/skills/page.tsx, and the three case-study files above |
| Follow-up visual regressions | web/components/QADoorsFrame/QADoorsFrame.tsx, web/styles/reference-fidelity.css |
| Monitoring and reporting | .github/workflows/search-quality.yml, docs/seo/SEO_PHASE_2.md |

## Accounts and maintenance

- In GA4, open Admin > Data streams and verify or create the web stream for the canonical portfolio host. Set NEXT_PUBLIC_GA_MEASUREMENT_ID in Vercel Production and redeploy. With on-site analytics consent enabled, verify one page view per navigation, case-study views, résumé downloads, LinkedIn and GitHub clicks, and freelance/contact success events in DebugView or Realtime. The available connected stream belonged to another site.
- In Bing Webmaster Tools, select or import the canonical property from Search Console. Open Sitemaps to submit or verify the canonical sitemap, then use URL Inspection for the homepage and priority URLs. Bing and Google owner actions remain pending. See [monitoring setup](SEO_MONITORING.md).
- Check priority index records and query-page performance weekly. Compare medians on a fixed mobile and desktop setup, update case examples with verified evidence, and reassess what appears for branded and non-branded queries. AI citations, Google's displayed favicon/snippet and new search positions are unverified in this phase. Crawler access rules and public discovery files remain covered by the release crawl. Compare observed snippets and domain selection by query, country and device after recrawl. Track eligible non-branded impressions by landing page, then measure qualified enquiries and interactions after the portfolio stream has data.

Sources: [OpenSEO project](https://app.openseo.so/p/873adf4c-2cec-412e-adfb-8d4cc2d18623) · [Canonical Search Console property](https://search.google.com/search-console?resource_id=https%3A%2F%2Fshashankshindeportfolio.vercel.app%2F) · [WCAG contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [LCP optimization](https://web.dev/articles/optimize-lcp)
