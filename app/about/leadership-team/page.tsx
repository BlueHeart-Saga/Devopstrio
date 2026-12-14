import React from "react";
import { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/seo/Schemas";
import { SectionNavbar } from "@/components/ui/SectionNavbar";

import { LeadershipHero } from "@/sections/about/leadership/LeadershipHero";
import { LeadershipDeliver } from "@/sections/about/leadership/LeadershipDeliver";
import { Leadership3Pillars } from "@/sections/about/leadership/Leadership3Pillars";
import { DirectorsSection } from "@/sections/about/leadership/DirectorsSection";
import { LeadershipTeamGrid } from "@/sections/about/leadership/LeadershipTeamGrid";
import { IndustryDomainLeadership } from "@/sections/about/leadership/IndustryDomainLeadership";
// import { ExecutiveLeadership } from "@/sections/about/leadership/ExecutiveLeadership";
import { GlobalDeliveryStrength } from "@/sections/about/leadership/GlobalDeliveryStrength";
import { GlobalEngineeringTeams } from "@/sections/about/leadership/GlobalEngineeringTeams";
import { LeadershipImpactDeliver } from "@/sections/about/leadership/LeadershipImpactDeliver";
import { LeadershipEnterpriseShowcase } from "@/sections/about/leadership/LeadershipEnterpriseShowcase";
import { LeadershipIndustryInsights } from "@/sections/about/leadership/LeadershipIndustryInsights";
import { LeadershipCareersCTA } from "@/sections/about/leadership/LeadershipCareersCTA";

const SEO_TITLE = "Leadership Team | Devopstrio — Cloud, AI & DevOps Engineering";
const SEO_DESCRIPTION =
  "Meet the Devopstrio leadership team: the executives and industry directors behind our cloud, AI, security and DevOps delivery for UK and global clients.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: "https://devopstrio.co.uk/about/leadership-team",
  },
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    type: "website",
  },
};

const leadershipSections = [
  { id: "hero", label: "Vision & Story" },
  { id: "principles", label: "Leadership Principles" },
  { id: "pillars", label: "Strategic Pillars" },
  { id: "executive-leadership", label: "Inspire: Executive Leaders" },
  { id: "global-teams", label: "Empower: Global Engineering" },
  { id: "leadership-deliver", label: "Deliver: Solutions & Impact" },
  { id: "awards", label: "Certifications & Awards" },
];

import { FAQ } from "@/components/services/FAQ";
import { FAQSchema, LeadershipPersonSchema } from "@/components/seo/Schemas";
import {
  executiveLeaders,
  industryLeaders,
  structuredDataOnlyLeaders,
  isPublishable,
  isReady,
  deliverySupportLocation,
} from "@/data/leadership";

const ceo = executiveLeaders.find((l) => l.id === "ceo");
const cto = executiveLeaders.find((l) => l.id === "cto");
const ceoReady = !!ceo && isPublishable(ceo);
const ctoReady = !!cto && isPublishable(cto);

const leadershipFaqs = [
  {
    q: "Who leads Devopstrio's technical and executive organisation?",
    a:
      ceoReady && ctoReady
        ? `Devopstrio is led by ${ceo!.name}, Founder & CEO, and ${cto!.name}, CTO, with an executive team covering operations, finance, commercial, people and delivery.`
        : `Devopstrio's executive team${ctoReady ? `, including CTO ${cto!.name},` : ""} covers technology, operations, finance, commercial, people and delivery.`,
  },
  // "What certifications are held by Devopstrio's technical leadership?" is held back until it
  // lists only certifications people actually hold (and company certificates with numbers on request).
  {
    q: "How does Devopstrio's leadership structure support global enterprise clients?",
    a: `Every client engagement has an executive sponsor from the leadership team, an industry director who knows the sector, and a named delivery lead. UK clients are managed from London${
      isReady(deliverySupportLocation) ? `, with delivery support from ${deliverySupportLocation} for 24×7 coverage` : ""
    }.`,
  },
  {
    q: "What engineering philosophy guides Devopstrio's leadership?",
    a: "Automate by default, design for operability from day one, and measure success by client outcomes rather than effort. Every architecture decision is reviewed against security, cost and reliability.",
  },
  {
    q: "How is Devopstrio's industry and domain leadership organised?",
    a: "Industry Directors lead our work in each sector: financial services and banking, healthcare and life sciences, manufacturing and energy, telecom and media, public sector and higher education, and retail, e-commerce and logistics. Practice Directors lead technical domains such as cloud infrastructure and zero-trust security.",
  },
  {
    q: "Who leads cloud, security and AI at Devopstrio?",
    a: "Each area has its own Executive Director: Cloud & SRE Platforms, Cybersecurity & Enterprise Risk, and AI & Digital Engineering. Practice Directors for Cloud Infrastructure and Zero-Trust Security work alongside them, so platform, security and AI decisions each have a clear owner.",
  },
  {
    q: "How does Devopstrio's leadership oversee quality and governance?",
    a: "Quality and governance sit with a dedicated Executive Director for Quality & Enterprise Governance, while an Executive Director for Enterprise Agile & Product Operations owns how programmes and products are run day to day.",
  },
  {
    q: "Where are Devopstrio's leaders based?",
    a: "Our leadership team works with clients across the UK, Europe and India. UK clients are managed from London.",
  },
  {
    q: "What does Devopstrio's global delivery team do?",
    a: "The delivery team brings together engineers, designers and analysts who work on client programmes and Devopstrio products every day, alongside the executive and industry leaders on this page.",
  },
  {
    q: "How can I join Devopstrio's team?",
    a: "Current openings are listed on our Careers page, and early-career engineers can apply to our Global Internship Programme for hands-on experience in AI, cloud and DevOps.",
  },
];

export default function LeadershipTeamPage() {
  return (
    <main className="min-h-screen bg-black text-white font-sans">
      <BreadcrumbSchema
        items={[
          { name: "Home", item: "/" },
          { name: "About Us", item: "/about/company-overview" },
          { name: "Leadership & Team", item: "/about/leadership-team" },
        ]}
      />
      <FAQSchema faqs={leadershipFaqs} />
      <LeadershipPersonSchema leaders={[...executiveLeaders, ...industryLeaders, ...structuredDataOnlyLeaders]} />

      {/* 1. Vision & Story Hero */}
      <LeadershipHero />

      {/* <LeadershipDeliver /> */}

      {/* 2. 8 Timeless Leadership Principles */}
      {/*
      <LeadershipPrinciples />
      */}

      {/* 3. 3 Strategic Pillars */}
      {/*
      <Leadership3Pillars />
      */}

      {/* 4. 01 — Board of Directors (Executive Board) */}
      {/*
      <DirectorsSection />
      */}

      {/* 5. 02 — Executive Leadership (12 Members — 3 Rows of 4) */}
      <LeadershipTeamGrid />

      {/* 6. 03 — Industry & Domain Leadership (8 Members) */}
      <IndustryDomainLeadership />

      {/* 7. 04 — A Global Delivery Model Built on Local Strength */}
      <GlobalDeliveryStrength />

      {/* Principal Architects & Specialists */}
      {/*
      <PrincipalArchitects />
      */}

      {/* 5. PILLAR 02: EMPOWER — Global Engineering Teams */}
      <GlobalEngineeringTeams />

      {/* 6. PILLAR 03: DELIVER — Leaders Who Deliver */}
      <LeadershipImpactDeliver />

      {/* Enterprise AI Engineering Showcase Carousel */}
      <LeadershipEnterpriseShowcase />

      {/* Global Presence */}
      {/*
      <GlobalPresence />
      */}

      {/* 7. Industry Insights */}
      <LeadershipIndustryInsights />

      {/* 8. Leadership FAQs */}
      <FAQ faqs={leadershipFaqs} title="Leadership & Team" highlight="FAQs" />

      {/* 9. Our Culture & People + Careers CTA */}
      <LeadershipCareersCTA />
    </main>
  );
}


