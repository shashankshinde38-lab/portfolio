# Phase 2 SEO and homepage performance

[Phase 1 review](SEO_REVIEW_2026-12-19.md) · [Keyword strategy](KEYWORD_STRATEGY.md) · [Search and analytics monitoring](SEO_MONITORING.md)

## Homepage diagnosis and changes

The previous Lighthouse 75 mobile and 90 desktop scores were single samples. In the new baseline, the three mobile scores were 79, 94 and 99, and the three desktop scores were 100, 99 and 100. That spread does not establish a sustained regression. Each mobile waterfall showed 11 speculative React Server Component requests for five visible link destinations. The first mobile trace attributed much of the JavaScript work to the document and shared chunks. The portrait was already responsive WebP with high fetch priority and known dimensions. The 3D Ability Card was already loaded on demand.

- Disabled speculative viewport loading on the hero links. Next links still route normally and are present in the initial HTML.
- Composed the static homepage project section on the server and retained interactive monitor and stack components. That avoids shipping the entire project catalog as homepage rendering code. The stack only measures card geometry as it approaches the viewport.
- Deferred desktop portrait canvas allocation and decoding of the color layer until pointer movement. The initial portrait, primary H1, professional text and accessible Ability Card button remain available in server HTML.
- Scoped contrast changes to foreground tokens and existing accent roles. Related surfaces, themes, animations and route metadata retain their existing design.

## Indexing and content

All seven priority URLs returned HTTP 200 in the baseline crawl and were in the sitemap with a self-canonical and initial HTML. The shortest crawlable path from the homepage was one link for each, including /experience. The baseline found two other pages linking to /experience, compared with 9 to 24 for the other six. Added contextual career and case-study links, explained freelance deliverables on /contact, and used the existing DRIWE, Grosido and Ride Sharing evidence to add reproducible validation criteria. The three cases cover different failures and test inputs. The content changes do not establish Google recrawling or selection.

| URL | Search Console indexed-state read |
| --- | --- |
| /projects | Unknown |
| /contact | Discovered, currently unindexed |
| /experience | Discovered, currently unindexed |
| /my-story | Discovered, currently unindexed |
| /projects/driwe-qa-case-study | Discovered, currently unindexed |
| /projects/grosido-qa-case-study | Discovered, currently unindexed |
| /projects/ride-sharing-testing-case-study | Discovered, currently unindexed |

Google supplied neither selected canonicals nor crawl timestamps for these seven in the inspection. Use the canonical property, run **Test live URL** and request indexing first for /projects and /contact, then the remaining URLs where the live result is eligible and the request is available. Record the request and recheck index status separately. [Google recrawl guidance](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)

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

## Accounts and maintenance

- Use the correct portfolio GA4 web stream ID in Vercel after verifying the stream hostname. Use opt-in to test page views, case-study views, résumé downloads and confirmed contact events. The existing connected GA4 stream was verified to belong to another site.
- Bing Webmaster Tools ownership, submission confirmation, and Google's authenticated indexing requests remain owner actions. See [monitoring setup](SEO_MONITORING.md).
- Check priority index records and query-page performance weekly. Compare medians on a fixed mobile and desktop setup, update case examples with verified evidence, and reassess what appears for branded and non-branded queries. AI citations are unverified.

Sources: [OpenSEO project](https://app.openseo.so/p/873adf4c-2cec-412e-adfb-8d4cc2d18623) · [Canonical Search Console property](https://search.google.com/search-console?resource_id=https%3A%2F%2Fshashankshindeportfolio.vercel.app%2F) · [WCAG contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [LCP optimization](https://web.dev/articles/optimize-lcp)
