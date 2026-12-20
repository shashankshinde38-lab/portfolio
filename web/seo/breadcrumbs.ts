import { siteUrl } from "./identity";

export function breadcrumbStructuredData(pageUrl: string, breadcrumbs: { label: string; href?: string }[]) {
  const trail = breadcrumbs.filter((crumb) => !crumb.href?.includes("#"));
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumbs`,
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: index === trail.length - 1 ? pageUrl : new URL(crumb.href ?? "/", siteUrl).href,
    })),
  };
}
