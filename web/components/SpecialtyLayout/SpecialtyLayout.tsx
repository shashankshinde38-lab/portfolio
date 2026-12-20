"use client";

import { useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import SiteHeader from "@/web/components/SiteHeader/SiteHeader";
import SiteFooter from "@/web/components/SiteFooter/SiteFooter";
import SpecialtyProjectShowcase from "./SpecialtyProjectShowcase";
import JsonLd from "@/web/seo/JsonLd";
import { breadcrumbStructuredData } from "@/web/seo/breadcrumbs";
import { siteUrl } from "@/web/seo/identity";
import type { PortfolioPath } from "@/web/seo/site";
import "./SpecialtyLayout.css";

const AbilityCard3D = dynamic(() => import("@/web/components/AbilityCard3D/AbilityCard3D"));
const MultiStepContactOverlay = dynamic(() => import("@/web/components/MultiStepContact/MultiStepContactOverlay"));

interface SpecialtyLayoutProps {
  disciplineNumber: string;
  tag: string;
  title: string;
  path: PortfolioPath;
  subtitle: string;
  description: ReactNode;
  breadcrumbs: { label: string; href?: string }[];
  children: ReactNode;
}

export default function SpecialtyLayout({
  disciplineNumber,
  tag,
  title,
  path,
  subtitle,
  description,
  breadcrumbs,
  children,
}: SpecialtyLayoutProps) {
  // Mount each dialog on its first open so reopening retains the existing state.
  const [isCardOpen, setIsCardOpen] = useState<boolean | null>(null);
  const [isContactOpen, setIsContactOpen] = useState<boolean | null>(null);

  return (
    <div className="specialty-page-root">
      <JsonLd data={breadcrumbStructuredData(new URL(path, siteUrl).href, breadcrumbs)} />
      {/* Fixed Site Header */}
      <SiteHeader
        onOpenCard={() => setIsCardOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* Main Content */}
      <main id="main-content" className="specialty-main">
        {/* Breadcrumb & Navigation Bar */}
        <div className="specialty-nav-bar">
          <div className="specialty-container specialty-nav-inner">
            <Link href="/#doors" className="specialty-back-btn">
              <ArrowLeft size={15} />
              <span>Back to the doors</span>
            </Link>

            <nav className="specialty-breadcrumbs" aria-label="Breadcrumb">
              {breadcrumbs.map((crumb, idx) => (
                <span key={idx} className="breadcrumb-segment">
                  {crumb.href ? (
                    <Link href={crumb.href}>{crumb.label}</Link>
                  ) : (
                    <span className="breadcrumb-current">{crumb.label}</span>
                  )}
                  {idx < breadcrumbs.length - 1 && <span className="breadcrumb-sep">/</span>}
                </span>
              ))}
            </nav>
          </div>
        </div>

        {/* Hero Banner */}
        <section className="specialty-hero-section">
          <div className="specialty-container">
            <div className="specialty-hero-top">
              <span className="specialty-discipline-num font-serif">{disciplineNumber}</span>
              <span className="specialty-tag-badge">{tag}</span>
            </div>

            <h1 className="specialty-hero-title">{title}</h1>
            <p className="specialty-hero-subtitle font-serif italic">{subtitle}</p>
            <p className="specialty-hero-desc">{description}</p>

            <div className="specialty-hero-actions">
              <button
                type="button"
                className="specialty-cta-primary"
                onClick={() => setIsContactOpen(true)}
              >
                <span>ENGAGE THIS CAPABILITY</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </section>

        <div className="specialty-container">
          <SpecialtyProjectShowcase />
        </div>

        {/* Dynamic Page Content: all original engineering detail retained */}
        <div className="specialty-body-wrap">
          <div className="specialty-container">{children}</div>
        </div>
      </main>

      {/* 3D Ability Card Modal */}
      {isCardOpen !== null && (
        <AbilityCard3D isOpen={isCardOpen} onClose={() => setIsCardOpen(false)} />
      )}

      {/* 5-Step Contact Overlay */}
      {isContactOpen !== null && (
        <MultiStepContactOverlay isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      )}

      {/* Site Footer */}
      <SiteFooter onOpenContact={() => setIsContactOpen(true)} />
    </div>
  );
}
