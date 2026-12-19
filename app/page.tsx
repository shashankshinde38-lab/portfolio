import HomePageContent from "@/web/pages/HomePageContent";
import JsonLd from "@/web/seo/JsonLd";
import { homeStructuredData, pageMetadata } from "@/web/seo/site";
import FAQ from "@/web/sections/FAQ/FAQ";
import ProjectPreviews from "@/web/components/ProjectLaptopShowcase/ProjectPreviews";

export const metadata = pageMetadata("/");

export default function PortfolioPage() {
  return (
    <>
      <JsonLd data={homeStructuredData} />
      <HomePageContent projects={<ProjectPreviews />} faq={<FAQ />} />
    </>
  );
}
