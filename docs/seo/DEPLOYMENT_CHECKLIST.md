# Deployment and verification

## Release checklist

- [x] Start from the known main commit and work on a reversible branch.
- [x] Review the canonical hostname, sitemap, robots directives, metadata, structured data, and origin of intended brand assets.
- [x] Use npm ci, production build, lint, type checking, and the dependency audit.
- [x] Verify all sitemap pages and additional linked URLs against the local production build.
- [x] Check mobile and desktop navigation, reduced motion, keyboard access, résumé, and intercepted contact delivery.
- [x] Check analytics consent and first-party event payloads with a local test ID and network stubs.
- [ ] Confirm the GitHub main deployment serves this release at the canonical hostname.
- [ ] Rerun the crawl, redirects, mobile performance and Lighthouse on production.
- [ ] Verify the updated sitemap and submit the production URLs via IndexNow after release.
- [ ] Confirm administrative access, Google/Bing write operations and correct GA4 stream as account access permits.

## Reproduce

Run npm ci, npm run lint, npm run build, node scripts/verify_built_html.js, and node --test tests/security-contract.test.mjs tests/whatsapp-client.test.mjs tests/favicon-branding.test.mjs. Set SEO_TEST_ORIGIN to the test server to check a local build and set SEO_CRAWL_REPORT to a JSON output path. FAVICON_TEST_ORIGIN enables the browser and compatibility asset URL assertions. Set TEST_BASE_URL to the interactive test target for the Playwright door navigation regression. Run node scripts/submit_indexnow.js --dry-run before a production submission.

The GitHub workflow runs build checks for pull requests and checks the production crawl, favicon and mobile Lighthouse budgets weekly and on workflow dispatch. Service credentials are unnecessary for these public checks. If Actions marks the workflow disabled or lacks runner capacity, run the same commands manually. The rollback is a normal Git revert of the app release commit or an authorized Vercel rollback to the prior production deployment.

## Local validation

The release built successfully with Next.js 16.4.5. The updated npm lockfile reports zero advisories. The crawler checked 24 sitemap URLs and 29 additional URLs locally. The local favicon, WhatsApp client, and security suite passed all 19 assertions. The browser suite passed 15 journey checks across 20 route/viewport combinations with no page exceptions. The analytics check verified opt-in, one initial and one page_view on each tested route change, a successful enquiry category, résumé and profile events, and suppression after a failed submit or revocation. This uses the local test ID with mocked requests.

Private admin routes redirected unauthenticated visitors to login. The unauthenticated enquiry API returned 401. Invalid form input returned 400. An offline Nodemailer transport serialized a test message. The test did not create a real enquiry or contact a production notification provider.
