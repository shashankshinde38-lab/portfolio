import { fieldNotes, notePath, noteSlugs } from "@/web/seo/fieldNotes";
import { siteName, siteOrigin } from "@/web/seo/site";

export const dynamic = "force-static";
const xml = (text: string) => text.replace(/[&<>]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[char]!);

export function GET() {
  const items = noteSlugs.map(slug => {
    const note = fieldNotes[slug];
    const url = siteOrigin + notePath(slug);
    return `<item><title>${xml(note.title)}</title><link>${url}</link><guid>${url}</guid><description>${xml(note.description)}</description><pubDate>${new Date(note.date).toUTCString()}</pubDate></item>`;
  }).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${xml(siteName)} Field Notes</title><link>${siteOrigin}/projects</link><description>Synthetic QA testing demonstrations.</description>${items}</channel></rss>`,
    { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
