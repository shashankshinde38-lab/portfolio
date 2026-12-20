import { readFile } from "node:fs/promises";
import Link from "next/link";
import { notFound } from "next/navigation";
import SubpageLayout from "@/web/components/SubpageLayout/SubpageLayout";
import JsonLd from "@/web/seo/JsonLd";
import { authorName, pageMetadata, siteOrigin, siteUrl } from "@/web/seo/site";
import { fieldNotes, notePath, noteSlugs, type FieldNoteSlug } from "@/web/seo/fieldNotes";

export const dynamicParams = false;
export function generateStaticParams() { return noteSlugs.map(slug => ({ slug })); }

type Props = { params: Promise<{ slug: string }> };
async function entry(params: Props["params"]) {
  const { slug } = await params;
  if (!noteSlugs.includes(slug as FieldNoteSlug)) notFound();
  const key = slug as FieldNoteSlug;
  return { key, note: fieldNotes[key], path: notePath(key) };
}

export async function generateMetadata({ params }: Props) {
  const { path } = await entry(params);
  const metadata = pageMetadata(path);
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article" as const } };
}

export default async function FieldNotePage({ params }: Props) {
  const { key, note, path } = await entry(params);
  const url = siteOrigin + path;
  const sample = await readFile("docs/seo/field-notes/demonstrations.test.mjs", "utf8");
  const code = sample.slice(sample.indexOf(note.first), note.last ? sample.indexOf(note.last) : undefined).trim();
  return (
    <SubpageLayout title={note.title} subtitle={note.description} badge="FIELD NOTES / SYNTHETIC DEMONSTRATION"
      pageUrl={url} description={note.description}
      breadcrumbs={[{label:"Home", href:"/"},{label:"Projects",href:"/projects"},{label:note.title}]}>
      <JsonLd data={{"@context":"https://schema.org","@type":"Article",headline:note.title,
        description:note.description,mainEntityOfPage:url,datePublished:note.date,
        author:{"@type":"Person","@id":siteUrl+"#person",name:authorName,url:siteUrl}}} />
      <article className="space-y-6">
        <p>Published <time dateTime={note.date}>{note.date}</time>. Fictional fixtures for testing practice.</p>
        <h2>Scenario and expected outcome</h2>
        <p>{note.setup}</p>
        <h2>Runnable Node.js example</h2>
        <p>Save the example as a .test.mjs file and run it with node --test.</p>
        <pre className="max-w-full overflow-x-auto" tabIndex={0} aria-label="Runnable test example"><code>{'import test from "node:test";\nimport assert from "node:assert/strict";\n\n' + code}</code></pre>
        <h2>Where to extend the test</h2>
        <p>{note.lesson}</p>
        <p><Link className="underline" href={note.project}>{note.projectLabel}</Link></p>
        <h2>Related Field Note</h2>
        {noteSlugs.filter(slug => slug !== key).map(slug => <Link className="underline" key={slug} href={notePath(slug)}>{fieldNotes[slug].title}</Link>)}
      </article>
    </SubpageLayout>
  );
}
