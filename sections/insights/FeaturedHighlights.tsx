"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Clock, ArrowUpRight, ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { TransformedPost } from "@/lib/insightsApi";
import { motion, useScroll, useTransform } from "framer-motion";

interface FeaturedHighlightsProps {
  posts: TransformedPost[];
}

const TOP_VIEWED = 4;
const RANDOM_PICKS = 4;

/**
 * Cards for the carousel: the most-viewed posts mixed with random picks from the
 * rest, so older articles surface too and not only the newest ones.
 */
function pickCarouselPosts(posts: TransformedPost[], excludeId?: string): TransformedPost[] {
  const byViews = posts
    .filter((p) => p.id !== excludeId)
    .sort((a, b) => (b.views || 0) - (a.views || 0));
  const top = byViews.slice(0, TOP_VIEWED);

  const pool = byViews.slice(TOP_VIEWED);
  const random: TransformedPost[] = [];
  while (random.length < RANDOM_PICKS && pool.length > 0) {
    random.push(...pool.splice(Math.floor(Math.random() * pool.length), 1));
  }

  // Alternate: most viewed, random, most viewed, random...
  return Array.from({ length: Math.max(top.length, random.length) })
    .flatMap((_, i) => [top[i], random[i]])
    .filter(Boolean);
}

export function FeaturedHighlights({ posts }: FeaturedHighlightsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const [isPaused, setIsPaused] = useState(false);

  // The card we are on or sliding towards, so quick clicks each count.
  const indexRef = useRef(0);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const measure = () => {
    const track = scrollRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return null;
    const cardStep = card.offsetWidth + parseFloat(getComputedStyle(track).columnGap || "0");
    return { track, cardStep, maxIndex: Math.round((track.scrollWidth - track.clientWidth) / cardStep) };
  };

  // Move exactly one card; wrap round at either end.
  const step = useCallback((direction: 1 | -1) => {
    const m = measure();
    if (!m) return;
    const next = indexRef.current + direction;
    indexRef.current = next > m.maxIndex ? 0 : next < 0 ? m.maxIndex : next;
    m.track.scrollTo({ left: indexRef.current * m.cardStep, behavior: "smooth" });
  }, []);

  // After a swipe (or a slide) settles, carry on from the card in view.
  const handleScroll = () => {
    if (settleTimer.current) clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => {
      const m = measure();
      if (m) indexRef.current = Math.round(m.track.scrollLeft / m.cardStep);
    }, 150);
  };
  useEffect(() => () => {
    if (settleTimer.current) clearTimeout(settleTimer.current);
  }, []);

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => step(1), 4500);
    return () => clearInterval(timer);
  }, [isPaused, step]);

  const featuredHighlights = posts.filter(p => p.featured);
  const mainPost = featuredHighlights.length > 0 ? featuredHighlights[0] : posts[0];
  // Picked once per load of the posts, so the cards don't reshuffle while browsing.
  const mainPostId = mainPost?.id;
  const scrollPosts = useMemo(() => pickCarouselPosts(posts, mainPostId), [posts, mainPostId]);

  if (!mainPost) return null;

  const getFallbackImage = (index: number) => {
    const images = [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&auto=format&fit=crop",
    ];
    return images[index % images.length];
  };

  return (
    <section id="featured-highlights" className="py-24 bg-[#030303] border-b border-zinc-900/60 overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto w-full px-12 xl:px-8 text-center mb-12">
        <Reveal>
          {/* <span className="text-[11px] font-bold tracking-[0.3em] text-rose-500 uppercase block mb-3">
            Our Philosophy
          </span> */}
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-semibold text-white leading-tight max-w-4xl mx-auto">
            At Devopstrio, we move beyond &quot;quick fixes.&quot;
          </h2>
        </Reveal>
      </div>

      {/* Card carousel: 3 cards on desktop, 2 on tablet, 1 on phones (matches the homepage) */}
      <div
        className="relative mx-auto mb-12 w-full max-w-7xl px-6 pb-6 sm:px-12 xl:px-8"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
      >
        <div ref={scrollRef} onScroll={handleScroll} className="flex items-stretch gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pt-2 pb-4">
          {scrollPosts.map((post, idx) => {
            const imageSrc = (post as any).image || getFallbackImage(idx);
            return (
              <Link
                key={post.id}
                href={`/insights/${post.category.slug}/${post.slug || post.id}`}
                className="snap-start shrink-0 w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] flex flex-col bg-[#0a0a0a] border border-zinc-800 rounded-3xl p-3 group cursor-pointer transition-all duration-500 hover:-translate-y-1 hover:border-zinc-600 hover:shadow-[0_20px_40px_rgba(225,29,72,0.08)]"
              >
                {/* Inset Image */}
                <div className="w-full aspect-[16/9] shrink-0 overflow-hidden rounded-2xl mb-5 bg-zinc-900">
                  <img src={imageSrc}
                    alt={post.title}
                    className="block w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                  loading="lazy" />
                </div>

                {/* Content Area */}
                <div className="px-3 pb-3 flex flex-col flex-1">
                  {/* <span className="text-xs font-semibold tracking-widest text-rose-500 uppercase mb-3 block">
                    {post.category.name}
                  </span> */}

                  <h3 className="text-white font-semibold text-xl md:text-2xl leading-snug group-hover:text-rose-400 transition-colors mb-3 line-clamp-2">
                    {post.title}
                  </h3>

                  {/* <p className="text-zinc-300 text-sm md:text-base leading-relaxed font-normal line-clamp-3 mb-6 flex-1">
                    {post.excerpt}
                  </p> */}

                  {/* Footer CTA */}
                  <div className="flex items-center gap-3 mt-auto pt-2">
                    <div className="w-8 h-8 rounded-lg bg-rose-950 border border-rose-900 group-hover:bg-rose-600 group-hover:border-rose-500 flex items-center justify-center transition-all duration-300 shadow-md">
                      <ChevronRight size={14} className="text-rose-500 group-hover:text-white transition-colors" />
                    </div>
                    <span className="text-sm font-semibold text-zinc-200 group-hover:text-rose-400 tracking-wide transition-colors">
                      Read article
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Controls */}
        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-700 text-white transition-all duration-300 hover:border-rose-500 hover:bg-rose-500/10 active:scale-95"
            aria-label="Previous article"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-700 text-white transition-all duration-300 hover:border-rose-500 hover:bg-rose-500/10 active:scale-95"
            aria-label="Next article"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Main Big Card */}
      <div className="max-w-7xl mx-auto w-full px-12 xl:px-8 mt-20">
        <Reveal delay={0.2}>
          <Link
            href={`/insights/${mainPost.category.slug}/${mainPost.slug || mainPost.id}`}
            className="group relative w-full rounded-[40px] overflow-hidden bg-zinc-950 border border-zinc-800 flex flex-col md:block shadow-2xl transition-all duration-700 hover:shadow-[0_30px_60px_rgba(225,29,72,0.15)] hover:border-zinc-700"
          >

            {/* Left Content Inset Card */}
            <div className="relative w-full md:w-[60%] p-8 md:p-12 lg:p-14 flex flex-col justify-center bg-[#0a0a0a] transition-all duration-700 ease-in-out group-hover:bg-transparent group-hover:backdrop-blur-none z-10 min-h-[350px] md:min-h-[400px] rounded-[40px] md:rounded-none md:rounded-r-[60px] group-hover:md:rounded-r-none border-b md:border-b-0 md:border-r border-zinc-800/80 group-hover:border-transparent">

              {/* Text Wrapper (Fades out on hover but keeps layout space) */}
              <div className="flex flex-col transition-all duration-700 ease-in-out group-hover:opacity-0 group-hover:-translate-y-8 group-hover:pointer-events-none">
                <span className="inline-block px-3.5 py-1.5 rounded bg-zinc-900 border border-zinc-800 text-xs font-semibold tracking-widest text-rose-400 uppercase w-max mb-8">
                  Featured Highlight
                </span>

                <h2 className="text-3xl md:text-4xl lg:text-[40px] font-semibold text-white mb-6 leading-[1.15] tracking-tight">
                  {mainPost.title}
                </h2>

                <div className="space-y-6 mb-10">
                  <div className="border-l-2 border-rose-500 pl-4">
                    <h4 className="text-base md:text-lg font-semibold text-white mb-1.5">Strategic Depth</h4>
                    <p className="text-sm md:text-base font-normal text-zinc-300 leading-relaxed">{mainPost.excerpt}</p>
                  </div>
                  <div className="border-l-2 border-zinc-800 pl-4">
                    <h4 className="text-base md:text-lg font-semibold text-white mb-1.5">Expert Perspectives</h4>
                    <p className="text-sm md:text-base font-normal text-zinc-300 leading-relaxed">Read actionable insights curated by Devopstrio principal architects and industry leaders.</p>
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-sm font-semibold tracking-wider uppercase bg-white text-black group-hover:bg-rose-600 group-hover:text-white transition-all duration-500 w-max shadow-lg group-hover:shadow-[0_0_20px_rgba(225,29,72,0.4)]">
                Read Full Article <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center"><ArrowUpRight size={14} className="text-white" /></div>
              </div>
            </div>

            {/* Right Image (Expands on Hover) */}
            <div className="relative md:absolute right-0 top-0 bottom-0 w-full md:w-[50%] h-[300px] md:h-auto z-0 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:md:w-full">
              <img src={(mainPost as any).image || getFallbackImage(0)}
                alt={mainPost.title}
                className="w-full h-full object-cover object-center mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-1000 scale-105 group-hover:scale-100 opacity-80 group-hover:opacity-100"
              loading="lazy" />
              {/* Dark gradient to blend the edge into the left card (fades out on hover) */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-700 hidden md:block w-48" />
              {/* Subtle dark overlay to ensure text is always readable when expanded */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            </div>

          </Link>
        </Reveal>
      </div>
    </section>
  );
}
