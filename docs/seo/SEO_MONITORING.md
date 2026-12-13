# Search and analytics monitoring

| Cadence | Signal | Source and action |
| --- | --- | --- |
| Each release | Status, sitemap coverage, robots, noindex, canonicals, metadata, social images, links and valid JSON | Run node scripts/crawl_routes.mjs against production. Run node scripts/verify_built_html.js after the build. Save crawl evidence using SEO_CRAWL_REPORT. |
| Weekly | Index status and selected canonical | Search Console Pages, Sitemaps and URL Inspection. Watch /projects, /contact, the homepage, and new case studies separately. |
| Weekly | Search clicks, impressions, organic CTR, average position, landing page and device | Read finalized Search Console data. Compare 28-day periods and use query × page before diagnosing overlapping pages. |
| Monthly | Cold lab LCP, full load, CLS, and field LCP/INP/CLS | Use a fixed browser/device/network profile for lab tests. Use CrUX/Search Console for field p75; record missing field data explicitly. |
| Monthly | AI answer mentions, clickable citations, destination and referrals | Repeat the prompts in [AI search](AI_SEARCH_OPTIMIZATION.md). Review GA referrals by source/medium when the correct stream is collecting. |
| Monthly | Qualified enquiries, case-study and résumé engagement, conversions | Owner classifies enquiry quality privately. Measure successful enquiry events / sessions after GA4 opt-in, with the consent limitation recorded. |
| Monthly | Referring domains and link quality | Search Console Links and a backlink provider if available. The December OpenSEO canonical-host snapshot returned null backlink totals and no domain rows; this is an unavailable baseline. |

## Analytics controls

Configuration remains opt-in under Privacy and Open Source Credits. The public measurement ID comes from NEXT_PUBLIC_GA_MEASUREMENT_ID and must be present at build time. The route tracker emits page_view with canonical route path without query, one per navigation, and strips external referrers to origin. Custom events cover project directory and individual cases, résumé view/download, email, LinkedIn, GitHub, hero contact CTA, and contact start/success. A successful multistep enquiry carries the fixed service category ID for job, freelance QA, freelance automation, or website work. Name, email, phone number, text, and attachments stay out of analytics event parameters. The website records the enquiry success separately from notification delivery.

**Pending External Access.** The connected OpenSEO GA4 property named DEADSHOT has a web stream labelled sipnaengg.ac.in with default URI https://www.google.com. Use Analytics → Admin → Data streams to select or create a web stream for https://shashankshindeportfolio.vercel.app/. Confirm the stream belongs to the portfolio. Set its ID in Vercel → shashankportfolio → Settings → Environment Variables → Production → NEXT_PUBLIC_GA_MEASUREMENT_ID and redeploy. In GA4 Web Stream Settings, disable duplicate enhanced history page changes, form interactions, file downloads, and outbound clicks if custom events are the measurement source. Mark contact_submit_success as a key event. Verify initial load, client routing, résumé download, and an authorized test enquiry in DebugView or Realtime. Avoid recording contact fields during debugging.

## Search submission and owner screens

- Google Search Console → choose the [canonical property](https://search.google.com/search-console?resource_id=https%3A%2F%2Fshashankshindeportfolio.vercel.app%2F) → Sitemaps. Google’s indexed-state inspection already names the production sitemap. If the Sitemaps screen needs a fresh submission, enter sitemap.xml. From URL Inspection, run Test Live URL for the homepage and /projects and /contact, then use Request Indexing. Record the request date and recheck the indexed verdict separately. Settings → Search generative AI features is the owner control for Google’s generative Search eligibility where offered.
- Bing Webmaster Tools → My Sites → select or add https://shashankshindeportfolio.vercel.app/ → import the same verified Search Console property if available → Sitemaps → submit the canonical sitemap. Use URL Inspection and record the result. IndexNow acceptance is separate from the Bing Sitemaps screen and indexing.
- Google Business Profile eligibility requires in-person customer contact in normal operation, with exceptions only as described in the policy. The supplied evidence establishes an online portfolio and the public search check did not confirm a matching Maps listing or qualifying in-person service. Leave Business Profile unconfigured unless the owner confirms eligibility. [Google eligibility rules](https://support.google.com/business/answer/13763036)
- Use marketing tags or heatmap recordings only when a concrete measurement gap and appropriate consent justify them. Existing tools cover the current portfolio metrics.

## Search appearance tracker

Sample from OpenSEO, 13 December 2026, English / India / mobile. Google determines the served result and image based on its crawl and result context. Social metadata and favicon requests verify only what the site supplies.

| Priority route | Intended metadata and assets | Google observation |
| --- | --- | --- |
| / | Shashank Shinde \| QA Automation Engineer & Software Testing Portfolio. Preferred image /images/hero-figure-cream.webp. OG /images/portfolio-social.jpg. | “Shashank Shinde Portfolio” showed the old alias at organic #1 with title “Shashank Shinde Portfolio \| Software Test Engineer” and a snippet describing software testing, QA automation, and Pune. Favicon and thumbnail unavailable in this result feed. |
| /projects | Software Testing Case Studies \| Shashank Shinde. Description mentions checkout, seat reservations, Android lead forms, APIs and JMeter. OG /images/portfolio-social.jpg. | Tested portfolio terms appear in [Keyword strategy](KEYWORD_STRATEGY.md). Canonical host absent from top 10 in the four sampled non-branded terms. |
| /projects/driwe-qa-case-study | DRIWE QA Case Study \| Shashank Shinde. Preferred /images/projects/driwe-case-study.webp. OG /images/projects/driwe-social.jpg. | ?Shashank Shinde DRIWE QA case study? showed the canonical homepage at #1 and the previous hostname?s DRIWE route at #3. The project snippet described JMeter and Razorpay payment testing. Icon and thumbnail unavailable. |
| /qa-lab | Interactive QA Lab \| Shashank Shinde. Description links the lab to automation, API, mobile and performance evidence. OG /images/portfolio-social.jpg. | Indexed-state confirmed. The ?Shashank Shinde QA Lab? result capture stayed pending at the provider. Actual snippet, icon and thumbnail unobserved. |
| /contact | Contact Shashank Shinde. Description mentions QA roles, freelance testing and résumé. OG /images/portfolio-social.jpg. | ?contact Shashank Shinde QA engineer? showed the canonical homepage at #2 and previous hostname?s contact page at #5, with a QA, SDET and testing-project snippet. Icon and thumbnail unavailable. The canonical contact route is discovered. |

The query ?Shashank Shinde Grosido QA case study? showed the previous hostname?s Grosido result at #3 and the current homepage at #8. The Grosido snippet mentioned checkout pricing, inventory and Selenium. The result feed omitted favicon and thumbnail.

The shared site favicon is /android-chrome-192x192.png with an Apple icon and compatible favicon assets. Confirm exact deployed titles and descriptions for all pages using the crawl JSON. The project intent table records preferred page artwork separately from the reported Google thumbnail.
