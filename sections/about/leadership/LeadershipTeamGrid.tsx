"use client";
import React from "react";
import { Reveal } from "@/components/ui/Reveal";
import { executiveLeaders, isPublishable } from "@/data/leadership";
import { LeaderCard } from "./LeaderCard";

const visibleLeaders = executiveLeaders.filter(isPublishable);

export const LeadershipTeamGrid: React.FC = () => {
  return (
    <section id="executive-leadership" className="py-16 sm:py-20 bg-black text-white relative overflow-hidden font-sans scroll-mt-10">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-rose-600/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        <Reveal>
          {/* Section Heading with Red/Rose Accent Line */}
          <div className="mb-12 text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-3">
              Executive Leadership
            </h2>
            <div className="w-20 h-1 bg-rose-600 rounded-full" />
          </div>

          {/* 4-column Grid for Landscape/Rectangular Profile Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {visibleLeaders.map((leader, index) => (
              <LeaderCard key={leader.id} leader={leader} index={index} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default LeadershipTeamGrid;
