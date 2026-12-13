# SEO implementation

See [baseline](SEO_AUDIT.md), [keywords and competitors](KEYWORD_STRATEGY.md), [AI discovery](AI_SEARCH_OPTIMIZATION.md), [marketing plan](CONTENT_MARKETING_PLAN.md), [monitoring and account actions](SEO_MONITORING.md), and [release checks](DEPLOYMENT_CHECKLIST.md).

| Files | Implemented change |
| --- | --- |
| app/projects/page.tsx, app/contact/page.tsx, web/seo/site.ts | Branded homepage title, refreshed page descriptions, a clearer case-study guide, and a freelance brief with links to existing evidence. |
| next.config.mjs | Six direct 308 redirects from legacy paths on either hostname. Other routes on the old host continue to redirect to the matching new path with the existing WhatsApp retry exception. |
| public/llms.txt | Canonical Markdown links to existing profile, projects, QA Lab, expertise and contact evidence. |
| web/seo/site.ts, web/components/MultiStepContact/MultiStepContactOverlay.tsx | Select existing 32px monogram for the 20px header slot and load confetti after server-confirmed contact success. |
| web/components/ExperienceTimeline/ExperienceTimeline.css, web/styles/reference-fidelity.css, web/components/SiteFooter/SiteFooter.css, web/components/LiquidReveal/LiquidReveal.tsx, web/components/laptopshowcase/ProjectLaptopShowcase.css and .tsx | Improve colour contrast and timeline controls, and align accessible names with visible text. |
| web/components/PortfolioAnalytics/PortfolioAnalytics.tsx, web/utils/analytics.ts, web/sections/Hero/HeroSection.tsx, web/components/MultiStepContact/MultiStepContactOverlay.tsx | Add consent-gated contact CTA, email and official profile link measurement. Classify successful multistep enquiries using fixed category IDs. |
| package.json, package-lock.json, server/api/services/mailer.ts, vercel.json | Apply the audit remediation to the active Next.js application and have Vercel install the npm lock with npm ci. Use Nodemailer’s supplied SMTP types. Route, mail settings, and notification policy remain as configured. |
| scripts/crawl_routes.mjs, .github/workflows/search-quality.yml | Crawl all canonical sitemap routes, their internal URLs and social assets. Assert actual status and initial HTML metadata. Review GitHub Actions for scheduled production availability and mobile Lighthouse budgets. |
| docs/seo | Keep the dated audit, evidence, mapping, marketing work, and external actions together. |

## Redirect map

Both the production and previous hostname accept these legacy paths. Their destination is on https://shashankshindeportfolio.vercel.app.

| Legacy path | Final path |
| --- | --- |
| /home | / |
| /web-developer | /automation-testing |
| /app-developer | /mobile-testing |
| /ui-ux-designer | /manual-testing |
| /graphic-designer | /api-testing |
| /photographer | /performance-testing |

The redirect list comes from the repo and existing aliases. The previous site’s old-host inspection remains available. Historical access logs were unavailable, so unknown historical URLs remain outside the verified map. Retired and unknown pages return an appropriate 404 when there is no replacement.

## Structured data

The homepage links WebSite, WebPage and Person. About uses ProfilePage with the existing person, location, links and skills. No optional date fields are emitted in ProfilePage. The projects retain Article schema with their visible project artwork and an author matching the portfolio. Relevant breadcrumbs reflect visible landmarks. The QA Lab and contact retain CollectionPage and ContactPage. FAQ answers and structured values come from the same text sources.

Validation parses JSON-LD every time the sitemap is crawled or the build is checked. It checks one H1 and canonical metadata on all 24 routes, and checks Article and BreadcrumbList for the five case studies. Google indexed-state inspection returned a passing rich-result verdict for About. A current third-party rich-result preview and Google display are separate from these checks.

## Cold mobile performance

Three cold live runs per route on 13 December 2026 IST. Profile: Microsoft Edge 159.0.4402.55 on Windows with Playwright Pixel 7 emulation, 412 ? 839 CSS-pixel viewport, 1.6 Mbps down, 750 kbps up, 150 ms added latency, 4? CPU slowdown, disabled HTTP cache, and blocked service workers. Full load is navigation loadEventEnd. LCP and CLS also include a 2.5-second observation after load. Values are medians.

| Route | LCP before ? after | Full load before ? after | Lab CLS after |
| --- | ---: | ---: | ---: |
| Homepage | 2.244 ? 1.508 s | 3.588 ? 3.503 s | 0.00007 |
| DRIWE case study | 1.924 ? 1.644 s | 3.428 ? 2.763 s | 0 |
| QA Lab | 1.700 ? 1.524 s | 2.677 ? 2.820 s | 0 |
| Contact | 1.212 ? 1.524 s | 2.608 ? 2.706 s | 0 |

Three of four routes met the 3-second full-load target. The homepage's LCP is under 2.5 seconds, while its median full load is 0.503 seconds above target. Median homepage transfer fell from approximately 584 KB to 527 KB, including 208 KB of JavaScript after release. Shared JS, four WOFF2 font files, and variable delivery latency remain contributors to full-load time. The lab did not measure field INP.

CrUX Vis reported HTTP 404 for both the canonical origin and homepage data queries, so there are no public p75 field results in this sample. The public PageSpeed API also returned HTTP 429. The performance table is independent of field data.

### Lighthouse homepage

Lighthouse 13.8.0 on the same Edge build used its standard mobile settings and desktop preset. These are single-run scores. The cold-device medians above use a separate repeated profile.

| Preset | Performance before ? after | Accessibility before ? after | SEO before ? after |
| --- | ---: | ---: | ---: |
| Mobile | 94 ? 94 | 97 ? 100 | 100 ? 100 |
| Desktop | 100 ? 100 | 93 ? 100 | 100 ? 100 |

The sampled low contrast, visible-label mismatch, and timeline touch-target failures cleared. The run also read the revised llms.txt link syntax. Lighthouse scores cover automated checks and do not establish WCAG conformance. Public crawl, mobile, Lighthouse, and CrUX captures are in the local ignored artifacts/seo-launch/dec13 directory.
