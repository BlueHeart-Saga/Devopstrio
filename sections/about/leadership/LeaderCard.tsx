"use client";
import React from "react";
import { motion } from "framer-motion";
import { Linkedin, MapPin } from "lucide-react";
import { LeaderProfile, altFor, isReady } from "@/data/leadership";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");
}

/**
 * Profile card: headshot, name, title, then location, two-line bio, focus-area
 * tags and LinkedIn — each optional field appears only once it is filled in
 * and free of "[placeholders]".
 */
export function LeaderCard({ leader, index }: { leader: LeaderProfile; index: number }) {
  const focusAreas = (leader.focusAreas ?? []).filter(isReady).slice(0, 3);
  const linkedin = isReady(leader.linkedin) ? leader.linkedin : undefined;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.08 }}
      className="group flex flex-col bg-[#0b0b0e] border border-zinc-900/90 hover:border-zinc-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-rose-950/20 transition-all duration-300"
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
      </div>

      <div className="p-5 text-left flex-1 flex flex-col justify-start">
        <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-rose-400 transition-colors duration-200 leading-snug">
          {leader.name}
        </h3>
        <p className="text-[13px] sm:text-[13.5px] font-medium text-zinc-400 tracking-normal leading-relaxed pt-1.5">
          {leader.title}
        </p>

        {isReady(leader.location) && (
          <p className="flex items-center gap-1.5 text-xs text-zinc-500 pt-2">
            <MapPin size={12} aria-hidden="true" />
            {leader.location}
          </p>
        )}

        {isReady(leader.bio) && (
          <p className="text-[13px] text-zinc-400 leading-relaxed pt-3 line-clamp-3">{leader.bio}</p>
        )}

        {focusAreas.length > 0 && (
          <ul className="flex flex-wrap gap-1.5 pt-3">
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

        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${leader.name} on LinkedIn`}
            className="mt-auto pt-4 inline-flex text-zinc-500 hover:text-rose-400 transition-colors w-fit"
          >
            <Linkedin size={18} />
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default LeaderCard;
