"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  X,
} from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { getCapability } from "@/data/services";
import { getChallengePoints } from "@/data/services/challenge-points";
import { capabilityRegistry } from "@/data/services/dynamic-capabilities";
import {
  ServiceCapabilityInfo,
  CapabilityDetail,
} from "@/data/services/types";

interface ChallengesProps {
  serviceSlug: string;
  capabilities: ServiceCapabilityInfo[];
}

export function Challenges({
  serviceSlug,
  capabilities,
}: ChallengesProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState({ left: false, right: false });

  // Show an arrow only on the side that still has hidden tabs.
  const updateScroll = useCallback(() => {
    const bar = tabsRef.current;
    if (!bar) return;
    const left = bar.scrollLeft > 4;
    const right = bar.scrollLeft + bar.clientWidth < bar.scrollWidth - 4;
    setCanScroll((prev) => (prev.left === left && prev.right === right ? prev : { left, right }));
  }, []);

  useEffect(() => {
    const bar = tabsRef.current;
    if (!bar) return;
    updateScroll();
    const observer = new ResizeObserver(updateScroll);
    observer.observe(bar);
    return () => observer.disconnect();
  }, [updateScroll]);

  const scrollTabs = (direction: 1 | -1) => {
    const bar = tabsRef.current;
    bar?.scrollBy({ left: direction * bar.clientWidth * 0.7, behavior: "smooth" });
  };

  // Centre the chosen tab, so its neighbours come into view as well.
  const selectTab = (idx: number, tab: HTMLElement) => {
    setActiveIdx(idx);
    const bar = tabsRef.current;
    if (!bar) return;
    const offset = tab.getBoundingClientRect().left - bar.getBoundingClientRect().left + bar.scrollLeft;
    bar.scrollTo({ left: offset - (bar.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  };

  // Get capabilities from registry
  const registryForService = capabilityRegistry[serviceSlug] || {};

  const registryCapabilities = Object.entries(
    registryForService
  ).map(([slug, item]) => ({
    slug,
    title: item.title,
    description: item.desc,
  }));

  // Fallback to passed capabilities
  const listed =
    registryCapabilities.length > 0
      ? registryCapabilities
      : capabilities;

  // The registry also holds alias slugs with the same title (for old URLs).
  // Show each service once, preferring the slug the service itself lists.
  const mainSlugs = new Set(capabilities.map((c) => c.slug));
  const byTitle = new Map<string, (typeof listed)[number]>();
  listed.forEach((cap) => {
    const key = cap.title.trim().toLowerCase();
    const existing = byTitle.get(key);
    if (!existing || (!mainSlugs.has(existing.slug) && mainSlugs.has(cap.slug))) {
      byTitle.set(key, cap);
    }
  });

  const items = Array.from(byTitle.values()).flatMap((cap) => {
    const detail = getCapability(serviceSlug, cap.slug) as CapabilityDetail | null | undefined;
    if (!detail) return [];
    const ownPoints = detail.problemPoints?.length ? detail.problemPoints : getChallengePoints(serviceSlug, cap.slug);
    // Some services' points only restate the paragraph above them; use the wider
    // points for the category there, so the card adds something new.
    const challenge = detail.challenge.toLowerCase();
    const restated = ownPoints.filter((p) => challenge.includes(p.split(" ").slice(0, 3).join(" ").toLowerCase()));
    const points = restated.length >= 2 ? getChallengePoints(serviceSlug) : ownPoints;
    return [{ ...cap, detail, points }];
  });

  if (items.length === 0) return null;

  return (
    <section
      id="challenges"
      className="relative w-full overflow-hidden border-b border-zinc-900/60 bg-[#030303] py-12 md:py-16"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute left-0 top-0 h-[500px] w-[500px] bg-[radial-gradient(circle_at_top_left,rgba(244,63,94,0.035),transparent_70%)] blur-3xl" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-[500px] w-[500px] bg-[radial-gradient(circle_at_bottom_right,rgba(244,63,94,0.03),transparent_70%)] blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 xl:px-10">

        {/* =====================================================
            HEADER
        ===================================================== */}
        <Reveal>
          <div className="mb-6 max-w-4xl md:mb-8">
            <h2 className="text-3xl font-semibold leading-[1.08] tracking-tight text-white md:text-4xl lg:text-5xl">
              {serviceSlug === "ai-data-innovation" ? (
                <>
                  Removing Roadblocks That Hold Your{" "}
                  <span className="text-rose-500">Business Back</span>
                </>
              ) : serviceSlug === "managed-services" ? (
                <>
                  Building stronger IT operations for{" "}
                  <span className="text-rose-500">business growth</span>
                </>
              ) : (
                <>
                  Overcoming critical bottlenecks to{" "}
                  <span className="text-rose-500">enable growth</span>
                </>
              )}
            </h2>
          </div>
        </Reveal>

        {/* Service tabs: one line that scrolls sideways. Arrows and a fade show
            whenever there are more tabs, so none are missed. */}
        <div className="relative mb-6 border-y border-zinc-900/80">
          <div
            ref={tabsRef}
            role="group"
            aria-label="Choose a service"
            onScroll={updateScroll}
            className="flex overflow-x-auto overscroll-x-contain scrollbar-hide"
          >
            {items.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.slug}
                  type="button"
                  aria-pressed={isActive}
                  onClick={(e) => selectTab(idx, e.currentTarget)}
                  className="group relative flex shrink-0 items-center gap-2.5 whitespace-nowrap px-4 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-rose-500 md:px-5 lg:px-6"
                >
                  <span
                    className={`text-base font-semibold tracking-wide transition-colors duration-300 md:text-lg ${
                      isActive ? "text-white" : "text-zinc-400 group-hover:text-white"
                    }`}
                  >
                    {item.title}
                  </span>
                  <ChevronRight
                    size={16}
                    aria-hidden="true"
                    className={`transition-all duration-300 ${
                      isActive ? "translate-x-0.5 text-rose-500" : "text-zinc-700 group-hover:translate-x-0.5 group-hover:text-zinc-400"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-4 right-4 h-0.5 origin-left bg-rose-500 transition-transform duration-300 md:left-5 md:right-5 lg:left-6 lg:right-6 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {([
            { side: "left", show: canScroll.left, direction: -1, Icon: ChevronLeft, label: "Show previous services" },
            { side: "right", show: canScroll.right, direction: 1, Icon: ChevronRight, label: "Show more services" },
          ] as const).map(({ side, show, direction, Icon, label }) => (
            <div
              key={side}
              className={`pointer-events-none absolute inset-y-0 flex w-24 items-center from-[#030303] via-[#030303]/90 to-transparent transition-opacity duration-300 ${
                side === "left" ? "left-0 justify-start bg-gradient-to-r" : "right-0 justify-end bg-gradient-to-l"
              } ${show ? "opacity-100" : "invisible opacity-0"}`}
            >
              <button
                type="button"
                aria-label={label}
                onClick={() => scrollTabs(direction)}
                className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-zinc-950 text-white transition-colors hover:border-rose-500 hover:bg-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              >
                <Icon size={18} aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        {/* Every panel stays in the HTML so search engines can read them all. */}
        {items.map(({ slug, title, detail, points }, idx) => {
          const features = detail.features ?? [];
          const benefits = detail.benefits ?? [];
          const deliverables = { title: detail.deliverablesLabel || "Solution Deliverables", list: features, Icon: Check };
          const outcomes = { title: detail.outcomesLabel || "Resolved Outcomes", list: benefits, Icon: TrendingUp };
          // A long deliverables list would outgrow the challenge card, so it takes the
          // full-width row and the shorter outcomes list moves into the card.
          const swap = features.length > 5 && benefits.length > 0;
          const inCard = swap ? outcomes : deliverables;
          const inRow = swap ? deliverables : outcomes;
          return (
            <div key={slug} aria-label={title} role="region" className={idx === activeIdx ? "flex flex-col gap-4 lg:gap-5" : "hidden"}>
              {/* Both cards carry a paragraph and a list, and stretch to one height */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
                <div className="rounded-3xl border border-zinc-800 bg-zinc-950/70 p-6 lg:p-8">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-rose-500/20 bg-rose-950/20 text-rose-500">
                      <AlertCircle size={21} aria-hidden="true" />
                    </span>
                    <h3 className="text-xl font-semibold leading-snug text-white lg:text-2xl">{detail.challengeLabel || "Core Challenge"}</h3>
                  </div>
                  <p className="text-[17px] leading-relaxed text-zinc-200 lg:text-lg lg:leading-relaxed">{detail.challenge}</p>
                  <div className="mt-5 border-t border-zinc-800 pt-5">
                    <h4 className="mb-3 text-lg font-semibold text-white">What this leads to</h4>
                    <ul className="space-y-3">
                      {points.map((point, i) => (
                        <li key={i} className="flex items-start gap-3 text-base leading-snug text-zinc-300 lg:text-[17px]">
                          <X size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-zinc-500" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-3xl border border-rose-500/40 bg-rose-950/20 p-6 lg:p-8">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white">
                      <CheckCircle size={21} aria-hidden="true" />
                    </span>
                    <h3 className="text-xl font-semibold leading-snug text-white lg:text-2xl">{detail.solutionLabel || "Devopstrio Solution"}</h3>
                  </div>
                  <p className="text-[17px] leading-relaxed text-zinc-100 lg:text-lg lg:leading-relaxed">{detail.solution}</p>
                  {inCard.list.length > 0 && (
                    <div className="mt-5 border-t border-rose-500/25 pt-5">
                      <h4 className="mb-3 text-lg font-semibold text-white">{inCard.title}</h4>
                      <ul className="space-y-3">
                        {inCard.list.map((text, i) => (
                          <li key={i} className="flex items-start gap-3 text-base leading-snug text-zinc-200 lg:text-[17px]">
                            <inCard.Icon size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-rose-500" />
                            <span>{text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* The other list, across the full width so neither card is stretched */}
              {inRow.list.length > 0 && (
                <div className="rounded-3xl border border-zinc-800 bg-zinc-950/70 p-6 lg:px-8">
                  <h4 className="mb-4 text-lg font-semibold text-white">{inRow.title}</h4>
                  <ul className="grid grid-cols-1 gap-x-8 gap-y-3 md:grid-cols-3">
                    {inRow.list.map((text, i) => (
                      <li key={i} className="flex items-start gap-3 text-base leading-snug text-zinc-300 lg:text-[17px]">
                        <inRow.Icon size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-rose-500" />
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}