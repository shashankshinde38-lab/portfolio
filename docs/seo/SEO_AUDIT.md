# SEO audit

**13 December 2026 IST.** Production is [Shashank Shinde Portfolio](https://shashankshindeportfolio.vercel.app/). The previous hostname redirects to it. The suggested custom .com domain and www variant had no public DNS answer during the check. The repo uses the Next.js App Router, npm lockfile and Vercel. The baseline was Git commit 6e217a6 with Next.js 16.3.4.

| Area | Baseline evidence | Work arising from the audit |
| --- | --- | --- |
| Crawl and indexability | 24 sitemap pages returned 200 and exposed unique titles and descriptions, one initial H1 per page, social images and structured data. The homepage head serialized its origin without the final root slash, equivalent to the canonical root URL. | Use the sitemap as the source of truth for regression checks and normalize URLs for comparison. |
| Redirects | Old hostname /home redirected to the current hostname /home before reaching the homepage. Five old specialty URLs had the same chain. | Send both hosts directly to the canonical replacement for these paths. |
| Search Console | 16 of 24 canonical sitemap pages indexed, six discovered, two unknown. The sitemap is associated with the indexed homepage. | Monitor the discovered projects/contact routes and use URL Inspection with account access. |
| Google appearance | Old hostname still appeared first in the India/mobile branded sample. None of the four sampled non-branded top-ten result sets included either portfolio hostname. Images and favicon are unavailable in the result feed. | Keep a dated appearance tracker and reinforce the current canonical with direct redirects and links. |
| AEO, semantic SEO and architecture | SSR answers, FAQs, five case studies, subject pages and their tool guides already existed. /projects and /contact had only limited explanatory copy for recruiter and freelance decisions. | Clarify what the projects demonstrate and what an enquiry should include. |
| GEO and LLMO | Search crawler rules, initial HTML and a public llms.txt already existed. Lighthouse found no Markdown hyperlinks in llms.txt. | Make the canonical evidence links readable with normal Markdown syntax. |
| Brand and media | Existing SS monogram, 192px declared favicon, Apple icon, and fallback sizes. The 20px website logo fetched a 512px PNG. Hero and project artwork already used WebP and the case studies had 1200 × 630 social JPEGs. | Use the same artwork at 32px in the header and retain the 192px favicon. Retest all image URLs. |
| Performance | Median cold full loads exceeded 3 seconds on home and DRIWE despite passing the LCP target. Large shared JavaScript and WOFF2 fonts account for much of the payload. | Reduce critical branding image bytes and defer contact success animation code until needed. |
| Accessibility | Lighthouse flagged dark-theme contrast, visible labels absent from accessible names, and small timeline controls. | Fix the affected elements using the existing visual palette and increase the interactive target around each dot. |
| Analytics and CRO | Opt-in integration exists. The connected GA4 stream describes a different site. Email, social and hero actions had no tracking, and successful freelance and job enquiries could not be separated by service. | Add privacy-safe action events and a fixed category on successful multistep enquiries. |
| Local and international | The public profile identifies Pune and the English India audience. Evidence supports the author’s professional location. | Keep en-IN, verified profiles and local context. Leave business listing verification to the owner if eligibility is established. |
| Off-page and social | The OpenSEO canonical-host backlink snapshot returned null totals. The branded web sample found the owner’s LinkedIn profile alongside unrelated same-name profiles. | Prepare evidence-led content and profile link updates for owner review. |
| Security | The private API and admin paths correctly reject or redirect anonymous access. The initial root production dependency scan found 8 advisories including one critical. | Install patched versions through the root lockfile, type-check the integration, and repeat private-route and contact tests. |

The OpenSEO 4 December audit of 25 crawled pages reported one informational API title-length item already handled by the baseline commit. The priority this release is the verified crawl, access, payload and UX work above. The supplied metadata title intentionally includes the portfolio phrase and the professional role. Google may shorten it on narrow results.

## Google indexed-state inventory

| Observed state | URLs |
| --- | --- |
| Submitted and indexed · 16 | /, /about, /skills, /qa-lab, /legal, /automation-testing, /manual-testing, /api-testing, /mobile-testing, /performance-testing, /skills/selenium-automation, /skills/playwright-automation, /skills/api-testing, /skills/mobile-testing, /projects/ecommerce-testing-case-study, /projects/urban-build-testing-case-study |
| Discovered and currently not indexed · 6 | /experience, /projects, /contact, /skills/performance-testing, /projects/driwe-qa-case-study, /projects/grosido-qa-case-study |
| Unknown to Google · 2 | /my-story, /projects/ride-sharing-testing-case-study |

Source is authenticated indexed-state inspection via OpenSEO. The portfolio-gsc identity separately listed only https://shashankportfolio-jet.vercel.app/ as siteFullUser. Neither result is an indexing request or live Googlebot crawl. [Canonical Search Console property](https://search.google.com/search-console?resource_id=https%3A%2F%2Fshashankshindeportfolio.vercel.app%2F)
