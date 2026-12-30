"use client";

import React from "react";
import { Reveal } from "@/components/ui/Reveal";

interface OverviewPillar {
  id: string;
  title: string;
  quote: string;
}

const overviewPillars: OverviewPillar[] = [
  {
    id: "vision",
    title: "Our Vision",
    quote: "To be a global leader in Cloud, AI, and DevOps by empowering organizations to harness multi-cloud innovation, intelligent automation, and data-driven decision-making to drive resilient growth.",
  },
  {
    id: "mission",
    title: "Our Mission",
    quote: "To empower businesses with innovative Cloud, AI, and DevOps solutions that simplify complexity, accelerate transformation, and deliver measurable impact through trust and agility.",
  },
  {
    id: "values",
    title: "Core Values",
    quote: "Built on integrity, transparency, and relentless innovation — delivering sustainable growth and engineering excellence for enterprises worldwide.",
  },
];

export function CompanyOverviewPillars() {

  return (
    <section className="w-full pt-0 pb-0 bg-[#030303] text-white relative overflow-hidden font-sans">
      {/* Ambient Halo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95vw] max-w-[1250px] h-[400px] md:h-[550px] bg-gradient-to-r from-red-600/10 via-rose-500/15 to-red-600/10 rounded-[100%] blur-[140px] pointer-events-none opacity-80" />

      <div className="max-w-7xl mx-auto w-full px-6 sm:px-8 relative z-10">
        
        {/* 3 Pillar Cards Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-b border-zinc-800/80 divide-y md:divide-y-0 md:divide-x divide-zinc-800/80 bg-zinc-950/30 backdrop-blur-md rounded-2xl overflow-hidden min-h-[340px] md:min-h-[380px] transition-all duration-500">
          {overviewPillars.map((pillar, idx) => {
            return (
              <Reveal key={pillar.id} delay={idx * 0.08} className="h-full">
                <div className="flex h-full flex-col items-center px-6 py-10 text-center transition-colors duration-500 hover:bg-[#030303] sm:px-8 md:px-10 md:py-16">
                  <h3 className="mb-6 text-4xl font-semibold tracking-tight text-white font-sans md:text-5xl">
                    {pillar.title}
                  </h3>
                  <p className="text-base font-medium italic leading-relaxed text-zinc-200 font-sans sm:text-lg">
                    &ldquo;{pillar.quote}&rdquo;
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default CompanyOverviewPillars;
