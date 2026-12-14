"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Linkedin, MapPin, RotateCcw } from "lucide-react";
import { LeaderProfile, altFor, isReady } from "@/data/leadership";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");
}

const CARD_SHELL =
  "bg-[#0b0b0e] border border-zinc-900/90 group-hover:border-zinc-800 rounded-2xl overflow-hidden shadow-lg";

/**
 * Profile card. Front: headshot, name and title. Back (click, tap, Enter or
 * Space to flip): location, bio, focus-area tags and LinkedIn. Each back field
 * appears only once it is filled in and free of "[placeholders]"; a card with
 * nothing on the back does not flip. The back is always in the HTML, so search
 * engines can read it without clicking.
 */
export function LeaderCard({ leader, index }: { leader: LeaderProfile; index: number }) {
  const [flipped, setFlipped] = useState(false);

  const location = isReady(leader.location) ? leader.location : undefined;
  const bio = isReady(leader.bio) ? leader.bio : undefined;
  const focusAreas = (leader.focusAreas ?? []).filter(isReady).slice(0, 3);
  const linkedin = isReady(leader.linkedin) ? leader.linkedin : undefined;
  const hasBack = !!(location || bio || focusAreas.length || linkedin);

  const toggle = () => hasBack && setFlipped((f) => !f);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.08 }}
      className="group [perspective:1200px] h-full"
    >
      <div
        {...(hasBack
          ? {
              role: "button",
              tabIndex: 0,
              "aria-pressed": flipped,
              "aria-label": `${flipped ? "Hide" : "Show"} profile for ${leader.name}`,
              onClick: toggle,
              onKeyDown: (e: React.KeyboardEvent) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggle();
                }
              },
            }
          : {})}
        className={`relative h-full transition-transform duration-700 [transform-style:preserve-3d] ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        } ${hasBack ? "cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded-2xl" : ""}`}
      >
        {/* Front */}
        <div
          aria-hidden={flipped || undefined}
          className={`${CARD_SHELL} flex flex-col h-full [backface-visibility:hidden] hover:shadow-rose-950/20 transition-shadow duration-300`}
        >
          <div className="relative w-full aspect-[1487/1058] bg-zinc-950 overflow-hidden">
            {leader.image ? (
              <img
                src={`${leader.image}?v=4`}
                alt={altFor(leader)}
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            ) : (
              <div
                role="img"
                aria-label={altFor(leader)}
                className="w-full h-full flex items-center justify-center text-4xl font-semibold text-zinc-600"
              >
                {initials(leader.name)}
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0e] via-transparent to-transparent opacity-40 pointer-events-none" />
            {hasBack && (
              <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 border border-zinc-700 flex items-center justify-center text-zinc-300 group-hover:text-rose-400 transition-colors">
                <RotateCcw size={14} aria-hidden="true" />
              </span>
            )}
          </div>

          <div className="p-5 text-left flex-1 flex flex-col justify-start">
            <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-rose-400 transition-colors duration-200 leading-snug">
              {leader.name}
            </h3>
            <p className="text-[13px] sm:text-[13.5px] font-medium text-zinc-400 tracking-normal leading-relaxed pt-1.5">
              {leader.title}
            </p>
          </div>
        </div>

        {/* Back */}
        {hasBack && (
          <div
            aria-hidden={!flipped || undefined}
            className={`${CARD_SHELL} absolute inset-0 p-5 sm:p-6 flex flex-col text-left [backface-visibility:hidden] [transform:rotateY(180deg)]`}
          >
            <p className="text-base sm:text-lg font-semibold text-white leading-snug">{leader.name}</p>
            <p className="text-[13px] font-medium text-rose-400 leading-relaxed pt-1">{leader.title}</p>

            {location && (
              <p className="flex items-center gap-1.5 text-xs text-zinc-500 pt-3">
                <MapPin size={12} aria-hidden="true" />
                {location}
              </p>
            )}

            {bio && (
              <p className="text-[13px] text-zinc-300 leading-relaxed pt-3 overflow-y-auto">{bio}</p>
            )}

            {focusAreas.length > 0 && (
              <ul className="flex flex-wrap gap-1.5 pt-4">
                {focusAreas.map((tag) => (
                  <li
                    key={tag}
                    className="text-[11px] px-2 py-0.5 rounded-full border border-zinc-800 text-zinc-400"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-auto pt-4 flex items-center justify-between">
              {linkedin ? (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={flipped ? 0 : -1}
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => e.stopPropagation()}
                  aria-label={`${leader.name} on LinkedIn`}
                  className="inline-flex text-zinc-400 hover:text-rose-400 transition-colors"
                >
                  <Linkedin size={18} />
                </a>
              ) : (
                <span />
              )}
              <RotateCcw size={14} aria-hidden="true" className="text-zinc-600" />
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default LeaderCard;
