"use client";

import React, { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "lucide-react";

interface OfficeLocation {
  id: string;
  city: string;
  label: string;
  role: string;
  flag: string;
  x: number;
  y: number;
  mapUrl: string;
  /** Side of the pin the tag sits on. */
  tag: "top" | "right" | "bottom";
  /** Where the map is too small for every tag: move it below the pin, or hide it. */
  compactTag?: "below" | "hidden";
  /**
   * Where the detail card opens on large screens, measured from the pin.
   * Each spot is chosen so the card never covers a pin or another tag;
   * recheck all six if a location is added or moved.
   */
  card: string;
}

const locations: OfficeLocation[] = [
  {
    id: "london",
    city: "London",
    label: "Global HQ",
    role: "Strategy & Leadership",
    flag: "🇬🇧",
    x: 47.2,
    y: 37.1,
    tag: "top",
    card: "right-[calc(50%+76px)] bottom-[calc(100%+12px)]",
    mapUrl: "https://www.google.com/maps/place/Devopstrio+ltd/@51.5245288,-0.1367657,14z/data=!3m1!5s0x4875cee4157f1139:0xd249cf37df391616!4m10!1m2!2m1!1sdevopstrio+ltd+uk!3m6!1s0x48760b08b17623d1:0x6617df320c1480ed!8m2!3d51.5272553!4d-0.0887416!15sChFkZXZvcHN0cmlvIGx0ZCB1a5IBEHNvZnR3YXJlX2NvbXBhbnngAQA!16s%2Fg%2F11s90s3cf8",
  },
  {
    id: "london-w1",
    city: "London W1",
    label: "Support Office",
    role: "Connecting Global Expertise. Supporting Innovation. Delivering Excellence.",
    flag: "🇬🇧",
    x: 47.3,
    y: 38.3,
    tag: "right",
    compactTag: "hidden",
    card: "left-[calc(100%+172px)] -bottom-2.5",
    mapUrl: "https://www.google.com/maps/place/Devopstrio+Ltd/@51.5217329,-0.1816995,14z/data=!3m1!5s0x48761b2a2ad5bccd:0x14f0e4cbfee2283a!4m10!1m2!2m1!1sdevopstrio+ltd+uk!3m6!1s0x48761bf02b1933c7:0x47453e7d1b549278!8m2!3d51.5217329!4d-0.1435907!15sChFkZXZvcHN0cmlvIGx0ZCB1a5IBHWNvbXB1dGVyX3N1cHBvcnRfYW5kX3NlcnZpY2Vz4AEA!16s%2Fg%2F11zcnb2t_d",
  },
  {
    id: "tennessee",
    city: "Tennessee",
    label: "North America Ops",
    role: "EST Timezone Coverage",
    flag: "🇺🇸",
    x: 27.6,
    y: 46.6,
    tag: "top",
    compactTag: "below",
    card: "left-1/2 -translate-x-1/2 top-[calc(100%+14px)]",
    mapUrl: "https://maps.google.com/?q=522+Aventura+Dr,+Mt+Juliet,+TN+37122",
  },
  {
    id: "bengaluru",
    city: "Bengaluru",
    label: "Corporate Office",
    role: "Leading Strategy. Accelerating Technology. Enabling Global Growth.",
    flag: "🇮🇳",
    x: 65.2,
    y: 56.4,
    tag: "top",
    card: "left-[calc(50%+84px)] bottom-[calc(100%+20px)]",
    mapUrl: "https://maps.app.goo.gl/vdAe8XAb242GweER9",
  },
  {
    id: "chennai",
    city: "Chennai",
    label: "Technology & Operations Center",
    role: "24/7 Cloud Architecture & Security Operations",
    flag: "🇮🇳",
    x: 65.9,
    y: 57,
    tag: "right",
    card: "left-[calc(50%+84px)] top-[calc(100%+22px)]",
    mapUrl: "https://maps.app.goo.gl/8pytBuRQstcSHqtR7",
  },
  {
    id: "thoothukudi",
    city: "Thoothukudi",
    label: "Innovation Hub",
    role: "Empowering Talent. Accelerating Innovation. Creating Global Impact.",
    flag: "🇮🇳",
    x: 65.7,
    y: 58,
    tag: "bottom",
    card: "left-1/2 -translate-x-1/2 top-[calc(100%+68px)]",
    mapUrl: "https://maps.app.goo.gl/gsrJPp7h2zbzQTPP9",
  },
];

const tagPosition: Record<OfficeLocation["tag"], string> = {
  top: "bottom-full mb-2.5 left-1/2 -translate-x-1/2",
  right: "left-full ml-2.5 top-1/2 -translate-y-1/2",
  bottom: "top-full mt-2.5 left-1/2 -translate-x-1/2",
};

const tagArrow: Record<OfficeLocation["tag"], string> = {
  top: "-bottom-[5px] left-1/2 -translate-x-1/2 border-r border-b",
  right: "-left-[5px] top-1/2 -translate-y-1/2 border-l border-b",
  bottom: "-top-[5px] left-1/2 -translate-x-1/2 border-l border-t",
};

function DetailCard({ loc }: { loc: OfficeLocation }) {
  return (
    <div className="w-60 rounded-2xl border border-rose-500/40 bg-zinc-950 p-4 text-left shadow-[0_20px_50px_rgba(0,0,0,0.9)] animate-in fade-in duration-200">
      <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-rose-400">{loc.label}</div>
      <div className="mb-1 text-lg font-semibold leading-tight text-white">{loc.city}</div>
      <div className="mb-3 text-xs font-medium leading-relaxed text-zinc-300">{loc.role}</div>
      <div className="flex items-center justify-between border-t border-zinc-800 pt-2.5 text-xs font-semibold text-rose-400">
        <span>Open on Maps</span>
        <ArrowUpRight size={14} aria-hidden="true" />
      </div>
    </div>
  );
}

interface GlobalPresenceProps {
  title?: React.ReactNode;
}

export function GlobalPresence({ title }: GlobalPresenceProps) {
  const [active, setActive] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const open = (id: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActive(id);
  };
  // A short delay lets the pointer cross the gap between a tag and its card.
  const close = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setActive(null), 150);
  };
  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  const activeLocation = locations.find((loc) => loc.id === active);

  const headerTitle = title || (
    <>
      Wherever you build &amp;{" "}
      <span className="bg-rose-500 text-white font-semibold px-4 py-1 mx-1 rounded-xl inline-block">
        Collaborate
      </span>
      , <span className="text-rose-500 font-semibold">we&apos;re already there.</span>
    </>
  );

  return (
    <section className="w-full pt-2 pb-2 md:pt-4 md:pb-4 bg-[#030303] text-white relative overflow-hidden">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[250px] bg-[radial-gradient(ellipse_at_top,rgba(244,63,94,0.06),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full px-6 sm:px-8 xl:px-8 relative z-10">

        {/* ── Header ─────────────────────────────────────────────────────── */}
        <Reveal className="mb-2 text-center max-w-3xl mx-auto flex flex-col items-center relative">
          <div className="flex items-center justify-center gap-4 mb-2 relative w-full">
            {/* Carrow-right.png arrow on the left side pointing to header */}
            <div className="absolute left-0 sm:left-4 md:-left-12 lg:-left-16 top-1/2 -translate-y-1/2 pointer-events-none select-none hidden sm:block">
              <img src="/webp/assets/components/Carrow-right.webp"
                alt=""
                aria-hidden="true"
                className="w-12 sm:w-16 md:w-20 lg:w-24 h-auto object-contain filter drop-shadow-[0_0_15px_rgba(244,63,94,0.4)]"
              loading="lazy" />
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold tracking-tight leading-[1.35] mb-2 text-white">
            {headerTitle}
          </h2>
        </Reveal>

        {/* ── Map Card (Edge-to-edge, No Image Padding & No Hover Zoom) ──── */}
        <Reveal delay={0.1}>
          <div className="relative w-full overflow-hidden shadow-2xl">

            {/* Map image background with edge-to-edge display */}
            <div className="relative w-full h-[270px] sm:h-[500px] md:h-[600px] lg:h-[680px] overflow-hidden">
              <img src="/webp/assets/Contact-page/map/image1.webp"
                alt="World map showing Devopstrio office locations"
                className="w-full h-full object-contain opacity-90"
                draggable={false}
              loading="lazy" />

              {/* Ambient radial lighting */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,#030303_95%)] pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030303]/90 via-transparent to-[#030303]/40 pointer-events-none" />

              {/* ── Location Pins ──────────────────────────────────────────
                  This layer has the map image's own proportions, so the pins stay on
                  the right countries at every screen size. */}
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2" style={{ aspectRatio: "2400 / 1261" }}>
              {locations.map((loc) => {
                const isActive = active === loc.id;

                return (
                  <a
                    key={loc.id}
                    href={loc.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${loc.city}, ${loc.label}. Open on Google Maps`}
                    className={`group absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none ${
                      isActive ? "z-30" : "z-20"
                    }`}
                    style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                    onMouseEnter={() => open(loc.id)}
                    onMouseLeave={close}
                    onFocus={() => open(loc.id)}
                    onBlur={close}
                  >
                    {/* Pin: grows with scale only, so its tag never shifts */}
                    <img src="/webp/assets/components/location-pin.webp"
                      alt=""
                      aria-hidden="true"
                      className={`relative z-10 h-6 w-6 transition-transform duration-300 filter drop-shadow-[0_0_10px_rgba(244,63,94,0.7)] ${
                        isActive ? "scale-[1.35]" : ""
                      }`}
                      loading="lazy" />

                    {/* Tag */}
                    <span
                      className={`absolute ${tagPosition[loc.tag]} ${loc.compactTag === "below" ? "max-sm:bottom-auto max-sm:top-full max-sm:mb-0 max-sm:mt-2" : ""} ${loc.compactTag === "hidden" ? "hidden lg:flex" : "flex"} items-center gap-1.5 whitespace-nowrap rounded-lg border px-2 py-1 text-white shadow-lg transition-colors duration-200 sm:gap-2 sm:rounded-xl sm:px-3 sm:py-1.5 ${
                        isActive
                          ? "border-white bg-rose-600"
                          : "border-rose-400 bg-rose-500 group-focus-visible:border-white"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute h-2.5 w-2.5 rotate-45 transition-colors duration-200 ${tagArrow[loc.tag]} ${loc.compactTag === "below" ? "max-sm:-top-[5px] max-sm:bottom-auto max-sm:border-0" : ""} ${
                          isActive ? "border-white bg-rose-600" : "border-rose-400 bg-rose-500"
                        }`}
                      />
                      <span aria-hidden="true" className="relative text-xs font-bold leading-none sm:text-base">{loc.flag}</span>
                      <span className="relative text-xs font-semibold tracking-wide sm:text-[15px]">{loc.city}</span>
                    </span>

                    {/* Detail card beside its tag (large screens) */}
                    {isActive && (
                      <div className={`absolute hidden lg:block ${loc.card}`}>
                        <DetailCard loc={loc} />
                      </div>
                    )}
                  </a>
                );
              })}

              </div>

              {/* Smaller screens have no room beside the tags, so the card opens
                  in the empty corner of the map instead. */}
              {activeLocation && (
                <div className="pointer-events-none absolute bottom-4 left-4 z-30 hidden sm:block lg:hidden">
                  <DetailCard loc={activeLocation} />
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* ── Office quick cards ──────────────────────────────────────────── */}
        {/* <Reveal delay={0.2}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mt-3">
            {locations.map(loc => {
              const isActive = active === loc.id;
              return (
                <button
                  key={loc.id}
                  onMouseEnter={() => setActive(loc.id)}
                  onMouseLeave={() => setActive(null)}
                  className={`text-left p-3 rounded-lg border transition-all duration-250 group ${
                    isActive
                      ? "border-rose-900/70 bg-rose-950/15"
                      : "border-zinc-900 bg-zinc-950/30 hover:border-zinc-800"
                  }`}
                >
                  <div className="text-base mb-1.5 leading-none">{loc.flag}</div>
                  <div className={`text-[11px] font-bold leading-none mb-0.5 transition-colors ${isActive ? "text-white" : "text-zinc-300 group-hover:text-white"}`}>
                    {loc.city}
                  </div>
                  <div className={`text-[9px] font-bold transition-colors leading-tight ${isActive ? "text-rose-500" : "text-zinc-700 group-hover:text-zinc-600"}`}>
                    {loc.label}
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal> */}

        {/* ── Stats bar ──────────────────────────────────────────────────── */}
        {/* <Reveal delay={0.3}>
          <div className="mt-3 border border-zinc-900 rounded-xl bg-zinc-950/20 grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-zinc-900">
            {[
              { n: "6",    label: "Global Offices"  },
              { n: "4",    label: "Countries"        },
              { n: "525+", label: "Professionals"    },
              { n: "24/7", label: "Operations"       },
            ].map(stat => (
              <div key={stat.label} className="flex flex-col items-center justify-center py-3.5 px-4 text-center">
                <span className="text-lg md:text-xl font-black text-white tracking-tight">{stat.n}</span>
                <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest mt-0.5">{stat.label}</span>
              </div>
            ))}
          </div>
        </Reveal> */}

      </div>
    </section>
  );
}
