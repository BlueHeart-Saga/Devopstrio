"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const floatingIcons = [
  { name: "globe", img: "globe.webp", left: "5%", top: "20%", size: 48, delay: 0.1 }, 
  { name: "whatsapp", img: "whatsapp.webp", left: "8.5%", top: "46.7%", size: 56, delay: 0.2 }, 
  { name: "email", img: "email.webp", left: "18.2%", top: "69.5%", size: 64, delay: 0.3 }, 
  { name: "youtube", img: "youtube.webp", left: "32.8%", top: "84.6%", size: 72, delay: 0.4 }, 
  
  { name: "instagram", img: "instagram.webp", left: "50%", top: "90%", size: 88, delay: 0.5 }, 
  
  { name: "facebook", img: "facebook.webp", left: "67.2%", top: "84.6%", size: 72, delay: 0.6 }, 
  { name: "gmail", img: "gmail.webp", left: "81.8%", top: "69.5%", size: 64, delay: 0.7 }, 
  { name: "comments", img: "comments.webp", left: "91.5%", top: "46.7%", size: 56, delay: 0.8 }, 
  { name: "whats-new", img: "whats-new.webp", left: "95%", top: "20%", size: 48, delay: 0.9 }, 
];

export const SupportHero = () => {
  return (
    <section className="relative flex items-center justify-center overflow-hidden bg-[#050505] pb-16 pt-32 md:min-h-screen md:pb-12 md:pt-24">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_40%,rgba(255,255,255,0.03),transparent)] pointer-events-none" />

      <div className="relative mx-auto w-full max-w-5xl md:h-[650px]">
        
        {/* Tablet and up: icons curve around the text */}
        {floatingIcons.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ 
              type: "spring", 
              stiffness: 100, 
              damping: 15, 
              delay: item.delay 
            }}
            style={{ 
              left: item.left, 
              top: item.top,
              width: `clamp(${item.size * 0.5}px, ${(item.size / 10.24).toFixed(2)}vw, ${item.size}px)`,
              aspectRatio: "1 / 1",
            }}
            className="absolute hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center drop-shadow-2xl md:flex"
          >
            <img src={`/webp/assets/About-page/support/social/${item.img}`}
              alt={item.name}
              style={{ width: '100%', height: '100%' }}
              className="object-contain"
            loading="eager" />
          </motion.div>
        ))}

        {/* Central Text Content */}
        <div className="relative z-20 mx-auto flex w-full max-w-[90%] flex-col items-center text-center md:pointer-events-none md:absolute md:left-1/2 md:top-[12%] md:max-w-2xl md:-translate-x-1/2">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-6 md:mb-8 rounded-full border border-zinc-700/60 bg-zinc-800/40 text-[10px] md:text-[11px] font-bold tracking-[0.25em] uppercase text-zinc-300 backdrop-blur-md shadow-lg"
          >
            Omnichannel Support
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-[64px] font-bold text-white mb-6 leading-[1.1] tracking-tight"
          >
            Route issues to the{" "}<br className="hidden md:block" />
            right place, every time
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-[19px] text-zinc-400 max-w-[540px] mx-auto leading-relaxed font-medium"
          >
            Enterprise support ensures every request lands exactly where it should, no matter the platform or device. Learn more about our <Link href="/services/managed-services" className="pointer-events-auto text-white hover:underline font-bold">managed services</Link> model.
          </motion.p>
        </div>

        {/* Phones: the same icons in two tidy, evenly spaced rows under the text */}
        <ul aria-hidden="true" className="mx-auto mt-10 flex max-w-[340px] flex-wrap justify-center gap-3 px-4 md:hidden">
          {floatingIcons.map((item) => (
            <motion.li
              key={item.name}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 140, damping: 16, delay: item.delay / 2 }}
              className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-950"
            >
              <img src={`/webp/assets/About-page/support/social/${item.img}`} alt="" className="h-8 w-8 object-contain" />
            </motion.li>
          ))}
        </ul>

      </div>
    </section>
  );
};
