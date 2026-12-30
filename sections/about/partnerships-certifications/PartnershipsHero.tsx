"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowDown } from "lucide-react";

export function PartnershipsHero() {
  const scrollToNext = () => {
    const nextSection = document.getElementById("why-partnerships");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[90vh] lg:min-h-screen w-full flex items-center justify-center overflow-hidden bg-black text-white pt-28 pb-20 sm:pt-32 sm:pb-24 z-10 font-sans">
      
      {/* Background Handshake Image Layer (Shifted Right with Zero Grey Body) */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/webp/assets/About-page/hero/partnerships_hero_perfect.webp"
          alt="Partnerships and Enterprise Certifications Handshake"
          className="w-[104%] lg:w-[105%] max-w-none h-full object-cover object-right translate-x-[2%] sm:translate-x-[2.5%] lg:translate-x-[3.5%] opacity-90 filter contrast-105 brightness-100"
          loading="eager"
        />
        
        {/* Left Dark Gradient Overlay - Smooth & Subtle */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/95 sm:via-black/85 md:via-black/70 to-transparent w-full md:w-3/4 lg:w-[55%]" />
        
        {/* Soft, Subtle, Low-Intensity Ambient Backdrop Light */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(225,29,72,0.08),transparent_70%)] pointer-events-none" />
        <div className="absolute top-1/4 left-10 w-[600px] h-[600px] bg-rose-600/5 rounded-full blur-[180px] pointer-events-none" />

        {/* Top and Bottom Smooth Blend Gradients */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black via-black/60 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black via-black/90 to-transparent pointer-events-none" />
      </div>

      {/* Main Content Container (z-10) */}
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-12 relative z-10 flex flex-col justify-center text-left py-8 sm:py-12">
        <div className="max-w-2xl lg:max-w-3xl">
          
          

          {/* Main Hero Headline - Elegant & Calm */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] font-semibold tracking-tight leading-[1.08] text-white font-sans mb-6"
          >
            Stronger<br />
            Partnerships.<br />
            Greater Impact.
          </motion.h1>

          {/* Subtitle - Soft & Professional */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 text-base sm:text-lg font-normal leading-relaxed max-w-xl mb-10 text-left"
          >
            Trusted partners. Recognized certifications.<br />
            Built for what&apos;s next.
          </motion.p>

          {/* Partner logos: official marks, each linking to its partnership page */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-5 pt-2 sm:gap-x-7 sm:pt-3"
          >
            <Link href="/ecosystem/partnerships/aws" className="group flex items-center gap-2.5 rounded-lg transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-4 focus-visible:ring-offset-black">
              <img src="/assets/Tech_logos/AWS.svg" alt="AWS" width={888} height={521} className="h-8 w-auto sm:h-9" />
            </Link>

            <span aria-hidden="true" className="hidden h-7 w-px bg-zinc-700 sm:block" />

            <Link href="/ecosystem/partnerships/microsoft" className="group flex items-center gap-2.5 rounded-lg transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-4 focus-visible:ring-offset-black">
              <svg className="h-6 w-6 sm:h-7 sm:w-7" viewBox="0 0 100 100" aria-hidden="true">
                <path fill="#F25022" d="M0 0h47.5v47.5H0z" />
                <path fill="#7FBA00" d="M52.5 0H100v47.5H52.5z" />
                <path fill="#00A4EF" d="M0 52.5h47.5V100H0z" />
                <path fill="#FFB900" d="M52.5 52.5H100V100H52.5z" />
              </svg>
              <span className="whitespace-nowrap text-base font-semibold text-white sm:text-lg">Microsoft</span>
            </Link>

            <span aria-hidden="true" className="hidden h-7 w-px bg-zinc-700 sm:block" />

            <Link href="/ecosystem/partnerships/google-cloud" className="group flex items-center gap-2.5 rounded-lg transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-4 focus-visible:ring-offset-black">
              <img src="/assets/Tech_logos/Google_Cloud.svg" alt="" width={1001} height={805} className="h-7 w-auto sm:h-8" />
              <span className="whitespace-nowrap text-base font-semibold text-white sm:text-lg">Google Cloud</span>
            </Link>

            <span aria-hidden="true" className="hidden h-7 w-px bg-zinc-700 sm:block" />

            <Link href="/ecosystem/partnerships" className="group flex items-center gap-2.5 rounded-lg transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-4 focus-visible:ring-offset-black">
              <ShieldCheck aria-hidden="true" className="h-6 w-6 text-rose-500 sm:h-7 sm:w-7" />
              <span className="whitespace-nowrap text-base font-semibold text-white sm:text-lg">Enterprise Partners</span>
            </Link>
          </motion.div>

        </div>
      </div>

      {/* Bottom Left Vertical Indicator Line & Down Arrow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        onClick={scrollToNext}
        className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 lg:left-12 flex items-center gap-2.5 text-zinc-600 hover:text-zinc-300 transition-colors cursor-pointer group z-20"
        title="Scroll down"
      >
        <div className="w-[1.5px] h-5 bg-zinc-800 group-hover:bg-zinc-500 transition-colors" />
        <ArrowDown className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white group-hover:translate-y-1 transition-all duration-300" />
      </motion.div>

    </section>
  );
}

export default PartnershipsHero;
