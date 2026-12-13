# AI search and answer-engine optimization

| Platform | Discovery and publisher controls | Verification |
| --- | --- | --- |
| Google AI Overviews and AI Mode | Google Search indexing and snippet eligibility. Review Search generative AI settings in the canonical Search Console property. Googlebot remains allowed. | OpenSEO’s Google reports returned no finalized generative-AI page rows for 12 November–9 December 2026. A sampled SERP AI Overview marker confirms a feature was present, with citations unavailable in the capture. [Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) |
| ChatGPT Search | OAI-SearchBot governs search discovery. GPTBot and user-triggered fetchers are separate. | OAI-SearchBot can reach public routes and rendered HTML. A consumer ChatGPT Search citation sample is pending. [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots) |
| Claude web search | Claude-SearchBot supports search. ClaudeBot and Claude-User have different purposes. | Public routes and images respond to a Claude-SearchBot test user agent. Consumer citations pending. [Anthropic crawler guidance](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) |
| Bing and Copilot | Bingbot, Bing indexing, sitemap, IndexNow, and Bing's snippet/index directives. | Bingbot can fetch public pages. Copilot citations and Bing Webmaster verification require platform access. [Bing webmaster guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a) |
| Perplexity | PerplexityBot supports discovery. Perplexity-User is the separate user-triggered fetcher. | Search crawler rules allow the public site. Live product citations pending. [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) |
| Brave Search | Brave documents its search crawler. Standard crawler rules apply to published routes. | Ordinary public requests pass. Search and AI citations pending. [Brave Search](https://safe.search.brave.com/help/brave-search-crawler) |
| DuckDuckGo | DuckDuckBot and third-party search sources including Bing. | The wildcard group allows discovery. Product citations pending. [DuckDuckGo sources](https://duckduckgo.com/duckduckgo-help-pages/results/sources) |
| Grok | Grok documents web search and source citations. The reviewed product documentation gives no dedicated publisher submission workflow. | Standard public discoverability checked. Product citations pending. [Grok web search](https://docs.grok.com/developers/tools/web-search) |

Crawl policy for training agents is inherited from the existing wildcard group. The public QA Lab case-study links, FAQs, profile, and project details are available in initial HTML. The existing FAQ schema describes the same visible answers, including user-expandable answers. This portfolio does not qualify for Google's government and health FAQ rich results. The optional llms.txt now uses Markdown links to canonical evidence. Its presence does not establish crawler adoption or citation. [Google FAQ guidelines](https://developers.google.com/search/docs/appearance/structured-data/faqpage)

## Citation sampling

Use English, India where supported, a new chat with search enabled, and the same exact text across products. Check the cited destination and whether it uses the current hostname. Record the full date, product, market, account mode, exact prompt, whether an answer appeared, name mention, clickable citation URL, competing citations, and an evidence file. Use “no answer”, “answer with no citation”, and “access unavailable” as distinct outcomes.

| Prompt | Intended evidence | 13 December 2026 observation |
| --- | --- | --- |
| Who is Shashank Shinde, the QA automation engineer from Pune? Include sources. | /about and / | General web index test surfaced the matching LinkedIn profile and unrelated same-name profiles. This capture has no consumer AI answer or citation. |
| What projects are in Shashank Shinde’s software testing portfolio? Include sources. | /projects | A branded Google mobile search showed the old hostname organically. The result feed included an AI Overview marker, with answer and citations unavailable. |
| How did Shashank Shinde test stale cart pricing in Grosido? Include sources. | /projects/grosido-qa-case-study | No live engine answer captured. |
| Show practical software testing portfolios with evidence of regression testing. Include sources. | /projects and /projects/grosido-qa-case-study | Google organic sample for “software testing portfolio” showed GitHub, Ministry of Testing and Clickworks. This does not establish their presence in AI citations. |
| What is an example of testing concurrent bookings with Apache JMeter? Include sources. | /projects/driwe-qa-case-study | No live engine answer captured. |
| Where can I see hands-on QA test reports and defect examples? Include sources. | /qa-lab | No live engine answer captured. |

OpenSEO's AI tracker has no saved runs. No recurring collection or paid AI tracker run was enabled. Repeat the prompt sample after indexing progresses and new public test evidence is available.
