import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const origin = "https://shashankshindeportfolio.vercel.app";
const built = join(process.env.PORTFOLIO_DIST_DIR || ".next", "server", "app");
const read = (path) => readFileSync(path, "utf8");
const robots = read("public/robots.txt");
assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
for (const agent of ["*", "Googlebot", "Bingbot", "OAI-SearchBot"]) {
  const group = robots.split(/\r?\n\s*\r?\n/).find((group) => group.split(/\r?\n/).includes(`User-agent: ${agent}`));
  assert.ok(group?.includes("Allow: /") && group.includes("Disallow: /admin") && group.includes("Disallow: /api/"), agent);
}

const sitemap = read(join(built, "sitemap.xml.body"));
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.ok(urls.includes(origin + "/") && urls.includes(origin + "/contact") && urls.includes(origin + "/projects"));
assert.equal(new Set(urls).size, urls.length, "Duplicate sitemap URLs");
assert.doesNotMatch(sitemap, /shashankportfolio-jet\.vercel\.app/);
const titles = new Set();
const descriptions = new Set();
for (const address of urls) {
  const url = new URL(address);
  assert.equal(url.origin, origin);
  assert.doesNotMatch(url.pathname, /^\/(?:admin|api|work)(?:\/|$)/);
  const file = (url.pathname.slice(1) || "index") + ".html";
  const html = read(join(built, file));
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, address);
  assert.equal(new URL(html.match(/rel="canonical" href="([^"]+)"/)?.[1]).href, address);
  assert.equal(new URL(html.match(/property="og:url" content="([^"]+)"/)?.[1]).href, address);
  assert.ok(html.includes(`property="og:image" content="${origin}/`), address);
  assert.ok(html.includes('name="twitter:card" content="summary_large_image"'), address);
  assert.doesNotMatch(html, /name="robots" content="[^"]*noindex/i);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), `Missing or repeated title on ${address}`);
  assert.ok(description && !descriptions.has(description), `Missing or repeated description on ${address}`);
  titles.add(title);
  descriptions.add(description);
  const schema = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]));
  assert.ok(schema.length, `Missing structured data on ${address}`);
  if (url.pathname === "/") {
    assert.ok(schema.some((item) => item["@graph"]?.some((entity) => entity["@type"] === "Person")));
    assert.ok(schema.some((item) => item["@type"] === "FAQPage"));
    assert.ok(html.includes('href="/qa-lab"') && html.includes('href="/projects"'));
  }
  if (url.pathname === "/projects") {
    const listing = schema.find((item) => item["@type"] === "CollectionPage");
    assert.equal(listing?.mainEntity?.["@type"], "ItemList");
    assert.deepEqual(
      listing.mainEntity.itemListElement.map((item) => item.url).sort(),
      urls.filter((entry) => new URL(entry).pathname.startsWith("/projects/")).sort(),
    );
  }
  if (url.pathname.startsWith("/projects/")) {
    assert.ok(schema.some((item) => item["@type"] === "Article" && item.url === address), address);
    assert.ok(schema.some((item) => item["@type"] === "BreadcrumbList"), address);
  }
}
console.log(`Verified metadata, headings and structured data for ${urls.length} sitemap pages.`);
