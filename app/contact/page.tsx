import Link from "next/link";
import SiteHeader from "@/web/components/SiteHeader/SiteHeader";
import SiteFooter from "@/web/components/SiteFooter/SiteFooter";
import MultiStepContactOverlay from "@/web/components/MultiStepContact/MultiStepContactOverlay";
import JsonLd from "@/web/seo/JsonLd";
import { pageMetadata, pageStructuredData } from "@/web/seo/site";
import "./contact.css";

export const metadata = pageMetadata("/contact");

export default function ContactPage() {
  return (
    <>
      <JsonLd data={pageStructuredData("/contact", "ContactPage")} />
      <SiteHeader />
      <main id="main-content" className="portfolio-contact">
        <h1>Contact Shashank Shinde</h1>
        <p>Get in touch about QA or SDET roles, freelance software testing, or test automation projects.</p>
        <p>
          For a freelance QA enquiry, include the application type, the workflows you need tested,
          and your target release date. You can browse the{" "}
          <Link href="/projects" className="underline underline-offset-4">software testing case studies</Link>{" "}
          for examples of checkout regression, API testing, and Android QA.
        </p>
        <ul className="portfolio-contact-links">
          <li><a href="mailto:shashankshinde38@gmail.com">Email Shashank</a></li>
          <li><a href="/files/Shashank_Shinde_Resume.pdf" download>Download résumé (PDF)</a></li>
          <li><Link href="/">Back to the portfolio</Link></li>
        </ul>
        <MultiStepContactOverlay isOpen inline />
      </main>
      <SiteFooter />
    </>
  );
}
