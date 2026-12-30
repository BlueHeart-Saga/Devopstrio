"use client";

import React from "react";
import { Reveal } from "@/components/ui/Reveal";
import { AlertCircle } from "lucide-react";
import { getChallengePoints } from "@/data/services/challenge-points";

interface CapabilityProblemProps {
  serviceSlug: string;
  capabilityTitle: string;
  overrideTitle?: string;
  overrideFullTitle?: React.ReactNode;
  overrideSubtitle?: string;
  overridePoints?: string[];
}

const problemData: Record<string, { title: string; subtitle: string; image: string }> = {
  "ai-data-innovation": {
    title: "The AI Production Gap",
    subtitle: "Why 85% of enterprise AI initiatives fail to scale beyond localized sandbox environments.",
    image: "/webp/assets/Services-Page/capability/banner/aidatainnovation.webp"
  },
  "cloud-services": {
    title: "Escalating Cloud Waste & Outages",
    subtitle: "How over-provisioned architectures and monolithic configurations drain enterprise profits.",
    image: "/webp/assets/Services-Page/capability/banner/cloudservices.webp"
  },
  "devops-automation": {
    title: "Manual Delivery & Release Chaos",
    subtitle: "Tangled deployment pipelines resulting in sluggish release cycles and regression bugs.",
    image: "/webp/assets/Services-Page/capability/banner/devopsautomation.webp"
  },
  "cybersecurity": {
    title: "Vulnerable Assets & Compliance Risks",
    subtitle: "Securing corporate assets and consumer databases against modern zero-day attacks.",
    image: "/webp/assets/Services-Page/capability/banner/Cybersecurity.webp"
  },
  "software-development": {
    title: "Monolithic Software Sprawl & Tech Debt",
    subtitle: "How legacy structures and tightly coupled modules block business innovation.",
    image: "/webp/assets/Services-Page/capability/banner/Softwaredevelopment.webp"
  },
  "digital-transformation": {
    title: "Operational Friction & Legacy Lag",
    subtitle: "Bridging the gap between legacy paper workflows and automated cloud systems.",
    image: "/webp/assets/Services-Page/capability/banner/Digital_trasfrormation.webp"
  },
  "data-engineering": {
    title: "Siloed Data Clusters & High Latency",
    subtitle: "Transforming raw corporate databases into actionable, real-time analytics.",
    image: "/webp/assets/Services-Page/capability/banner/Data_Engineering.webp"
  },
  "managed-services": {
    title: "Operational Blindspots & Slow Incidents",
    subtitle: "Managing platform complexity without 24/7 dedicated support teams.",
    image: "/webp/assets/Services-Page/capability/banner/Managed_Services.webp"
  },
  "qa-testing": {
    title: "Post-Release Regressions & Bugs",
    subtitle: "Protecting overall user experience with automated, end-to-end quality validation.",
    image: "/webp/assets/Services-Page/capability/banner/QAandTesting.webp"
  },
  "it-consulting": {
    title: "Architecture Bloat & Stack Overlap",
    subtitle: "Aligning software deployment roadmaps with clear corporate strategies.",
    image: "/webp/assets/Services-Page/capability/banner/IT_Consulting.webp"
  }
};

export function CapabilityProblem({ 
  serviceSlug, 
  capabilityTitle,
  overrideTitle,
  overrideFullTitle,
  overrideSubtitle,
  overridePoints
}: CapabilityProblemProps) {
  const data = problemData[serviceSlug] || problemData["ai-data-innovation"];
  const displayTitle = overrideTitle || data.title;
  const displaySubtitle = overrideSubtitle || data.subtitle;
  const displayPoints = overridePoints || getChallengePoints(serviceSlug);

  return (
    <section id="business-problem" className="w-full bg-[#030303] text-white relative overflow-hidden py-16 border-b border-zinc-900/60">
      
      {/* Background glow */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[40%] aspect-square bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.02),transparent_70%)] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 xl:px-8 relative z-10 flex flex-col items-center">
        
        {/* 1. Centered Heading Block */}
        <div className="max-w-3xl text-center mb-10">
          <Reveal delay={0.05}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white font-sans text-center">
              {overrideFullTitle || <>Solving <span className="text-rose-500 font-semibold">{displayTitle}</span></>}
            </h2>
          </Reveal>
        </div>

        {/* 2. Responsive Poster Card with 4-Directional Black Edge Fades */}
        {/* <Reveal delay={0.15} className="w-full mb-10 max-w-5xl mx-auto relative">
          
          <div className="relative w-full overflow-hidden z-10 flex justify-center items-center">
            <img src={data.image}
              alt={displayTitle}
              className="w-full h-auto object-contain brightness-[0.95] contrast-[1.02]"
            loading="lazy" />

            <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#030303] to-transparent pointer-events-none z-20" />
            <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#030303] to-transparent pointer-events-none z-20" />
            <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#030303] to-transparent pointer-events-none z-20" />
            <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#030303] to-transparent pointer-events-none z-20" />
          </div>
        </Reveal> */}

        {/* 3. Problem points: equal-size cards, whatever the length of the text */}
        <div className="grid w-full auto-rows-fr grid-cols-1 gap-5 border-t border-zinc-900/40 pt-10 md:grid-cols-3 md:gap-6">
          {displayPoints.map((point, idx) => (
            <Reveal key={idx} delay={0.1 + idx * 0.05} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6 text-left transition-colors duration-300 hover:border-rose-500/40 lg:p-7">
                <span className="mb-5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-rose-500/20 bg-rose-950/20 text-rose-500">
                  <AlertCircle size={21} aria-hidden="true" />
                </span>
                <p className="text-[17px] font-medium leading-relaxed text-zinc-100 lg:text-lg lg:leading-relaxed">
                  {point}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
