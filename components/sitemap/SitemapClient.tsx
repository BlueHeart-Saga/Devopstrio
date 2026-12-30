"use client";

import React from "react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { sitePages, type SitePage } from "@/data/site-pages";
import { 
  Network, 
  Cpu, 
  Building2, 
  BookOpen, 
  ShieldCheck, 
  Info, 
  ArrowUpRight,
  TrendingUp,
  MapPin,
  HeartHandshake,
  Layers,
  FileText
} from "lucide-react";

interface SitemapCategory {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  items: SitePage[];
  accentColor: string;
}

const sitemapData: SitemapCategory[] = [
  {
    title: "Practice Areas",
    description: "Explore our core capabilities, engineering standards, and cloud accelerators.",
    icon: Cpu,
    accentColor: "from-rose-500 to-red-600",
    items: sitePages["Practice Areas"],
  },
  {
    title: "Ecosystem Platforms and SaaS",
    description: "Proprietary SaaS platforms, cloud landing zones, and co-engineering alliances.",
    icon: Layers,
    accentColor: "from-amber-500 to-rose-500",
    items: sitePages["Ecosystem Platforms and SaaS"],
  },
  {
    title: "Industry Verticals",
    description: "Regulatory-compliant runtimes for banking, healthcare, retail, and manufacturing.",
    icon: Building2,
    accentColor: "from-blue-500 to-indigo-600",
    items: sitePages["Industry Verticals"],
  },
  {
    title: "Global Delivery and Locations",
    description: "Multi-national cloud delivery centers, regional hubs, and local engineering practices.",
    icon: MapPin,
    accentColor: "from-rose-600 to-orange-500",
    items: sitePages["Global Delivery and Locations"],
  },
  {
    title: "Engineering and Frameworks",
    description: "Architectural blueprints, landing zones, open-source modules, and technical operations.",
    icon: Network,
    accentColor: "from-emerald-500 to-cyan-500",
    items: sitePages["Engineering and Frameworks"],
  },
  {
    title: "Corporate and Culture",
    description: "Company background, executive leadership, careers, and corporate governance.",
    icon: Info,
    accentColor: "from-emerald-500 to-teal-600",
    items: sitePages["Corporate and Culture"],
  },
  {
    title: "Marketing and Collateral",
    description: "Corporate presentations, technical whitepapers, decks, and marketing downloads.",
    icon: FileText,
    accentColor: "from-purple-500 to-pink-600",
    items: sitePages["Marketing and Collateral"],
  },
  {
    title: "Insights and Research",
    description: "Technical blogs, enterprise case studies, research papers, and company milestones.",
    icon: BookOpen,
    accentColor: "from-indigo-500 to-purple-600",
    items: sitePages["Insights and Research"],
  },
  {
    title: "Legal and Compliance",
    description: "Terms of service, privacy policy, GDPR rights, and cookie management.",
    icon: ShieldCheck,
    accentColor: "from-cyan-500 to-blue-600",
    items: sitePages["Legal and Compliance"],
  },
];

export function SitemapClient() {
  return (
    <div className="min-h-screen bg-[#030303] text-white pt-28 pb-24 relative overflow-hidden font-sans select-text">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/3 w-[600px] h-[350px] bg-rose-600/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-[450px] h-[450px] bg-rose-600/[0.03] blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-16">
        
        {/* Top Hero Banner Header */}
        <div className="border-b border-zinc-900 pb-10">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono font-bold uppercase mb-4">
              <Network size={14} className="animate-pulse" />
              Devopstrio Architecture Index
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 text-white">
              Sitemap and Enterprise System Directory
            </h1>
            <p className="text-zinc-400 text-sm md:text-base max-w-3xl leading-relaxed font-light">
              Full index of all practice areas, SaaS product platforms, industry compliance runtimes, global delivery locations, corporate information, and research publications across Devopstrio.
            </p>
          </Reveal>
        </div>

        {/* Directory Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sitemapData.map((cat, idx) => {
            const IconComp = cat.icon;
            return (
              <Reveal key={cat.title} delay={idx * 0.05}>
                <div className="bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 md:p-8 hover:border-zinc-800 transition-all duration-300 flex flex-col justify-between h-full group">
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-2xl bg-gradient-to-br ${cat.accentColor} opacity-90 text-white shadow-lg`}>
                        <IconComp size={20} />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">
                        {cat.items.length} ROUTES
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-rose-400 transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-zinc-400 font-light mb-6 leading-relaxed">
                      {cat.description}
                    </p>

                    {/* Links List */}
                    <div className="space-y-3 pt-4 border-t border-zinc-900/80">
                      {cat.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group/link flex items-start justify-between gap-3 text-xs p-2 rounded-xl hover:bg-zinc-900/60 transition-all duration-200"
                        >
                          <div>
                            <span className="text-zinc-200 font-semibold group-hover/link:text-rose-400 transition-colors flex items-center gap-1.5">
                              {item.name}
                            </span>
                            {item.desc && (
                              <span className="text-[11px] text-zinc-500 block font-light mt-0.5">
                                {item.desc}
                              </span>
                            )}
                          </div>
                          <ArrowUpRight size={13} className="text-zinc-600 group-hover/link:text-rose-500 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all flex-shrink-0 mt-0.5" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

      </div>
    </div>
  );
}
