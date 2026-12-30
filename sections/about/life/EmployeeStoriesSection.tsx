"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { altFor, executiveLeaders, isPublishable } from "@/data/leadership";

/**
 * Real, approved people only, taken from data/leadership.ts so names, photos and
 * profiles always match the leadership page. To show employee quotes here, add
 * words the named person has actually written and approved; never invent them.
 */
const DISPLAY_ORDER = [
  "Rebecca Foster",
  "Andrew Fleming",
  "Claire Montgomery",
  "Siddharth Menon",
  "Kate Hancock",
  "Jason Jennings",
  "Ananya Ranganathan",
  "Marcus Thorne",
  "Sofia Bennett",
  "Stephen Hendry",
  "Divya Nambiar",
  "Rajesh Subramanian",
];

const orderOf = (name: string) => {
  const position = DISPLAY_ORDER.indexOf(name);
  return position === -1 ? DISPLAY_ORDER.length : position;
};

const people = executiveLeaders
  .filter((person) => isPublishable(person) && person.image && person.bio)
  .sort((a, b) => orderOf(a.name) - orderOf(b.name));

export const EmployeeStoriesSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % people.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isHovered]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % people.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + people.length) % people.length);
  };

  // Three people at a time
  const visiblePeople = [
    people[currentIndex],
    people[(currentIndex + 1) % people.length],
    people[(currentIndex + 2) % people.length],
  ];

  return (
    <section className="py-24 sm:py-32 bg-black relative border-t border-zinc-900 overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header with Navigation Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 sm:mb-16">
          <div className="text-center md:text-left">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white mb-2 font-sans"
            >
              Meet the People Behind <span className="text-rose-500 font-semibold">Devopstrio</span>
            </motion.h2>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={handlePrev}
              aria-label="Previous people"
              className="w-11 h-11 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 hover:text-white hover:border-rose-500/50 hover:bg-zinc-800 transition-all duration-300 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next people"
              className="w-11 h-11 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 hover:text-white hover:border-rose-500/50 hover:bg-zinc-800 transition-all duration-300 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* People Grid */}
        <div 
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {visiblePeople.map((person) => (
                <motion.article
                  key={person.id}
                  initial={{ opacity: 0, x: 25 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -25 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950/70 transition-colors duration-300 hover:border-rose-500/40"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                    <img src={person.image}
                      alt={altFor(person)}
                      className="block h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      loading="lazy" />
                  </div>
                  <div className="flex flex-1 flex-col p-6 lg:p-7">
                    <h3 className="text-xl font-semibold leading-tight tracking-tight text-white lg:text-2xl">{person.name}</h3>
                    <p className="mt-1.5 text-[15px] font-medium leading-snug text-rose-400">{person.title}</p>
                    <p className="mt-4 text-base leading-relaxed text-zinc-300 lg:text-[17px]">{person.bio}</p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center items-center gap-2.5 mt-12">
          {people.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Go to person ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === i
                  ? "w-8 bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.6)]"
                  : "w-2 bg-zinc-800 hover:bg-zinc-700"
              }`}
            />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/about/leadership-team"
            className="group inline-flex items-center gap-2 text-base font-semibold text-rose-500 transition-colors hover:text-rose-400"
          >
            Meet the whole team
            <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  );
};
