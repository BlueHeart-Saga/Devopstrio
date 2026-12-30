"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CalendarDays,
  Clock,
  FileText,
  Heart,
  LayoutGrid,
  Layers,
  List,
  Megaphone,
  PartyPopper,
  Search,
  SearchX,
  Tag,
  TrendingUp,
  X,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { TransformedPost } from "@/lib/insightsApi";

interface InsightsLibraryProps {
  posts: TransformedPost[];
  loading: boolean;
}

type ViewMode = "grid" | "list";

interface CategoryItem {
  slug: string;
  name: string;
  count: number;
}

interface CategoryGroup {
  name: string;
  categories: CategoryItem[];
}

const PAGE_SIZE = 8;
const VIEW_STORAGE_KEY = "insightsLibraryView";

const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&auto=format&fit=crop",
];

function categoryIcon(name: string): LucideIcon {
  const n = name.toLowerCase();
  if (n.includes("blog")) return BookOpen;
  if (n.includes("paper") || n.includes("brochure")) return FileText;
  if (n.includes("case")) return Briefcase;
  if (n.includes("announce")) return Megaphone;
  if (n.includes("event")) return CalendarDays;
  if (n.includes("award") || n.includes("achieve")) return Award;
  if (n.includes("impact") || n.includes("transform")) return TrendingUp;
  if (n.includes("celebrat")) return PartyPopper;
  if (n.includes("culture") || n.includes("community") || n.includes("team")) return Heart;
  return Tag;
}

const postHref = (post: TransformedPost) => `/insights/${post.category.slug}/${post.slug || post.id}`;

// "2026-12-28" -> "28 Dec 2026"; anything unexpected is shown as it is.
function formatDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

function Cover({ post, index }: { post: TransformedPost; index: number }) {
  return (
    <img
      src={post.image || FALLBACK_IMAGES[index % FALLBACK_IMAGES.length]}
      alt=""
      loading="lazy"
      className="block h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
    />
  );
}

function ReadLink() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-rose-500 transition-colors group-hover:text-rose-400">
      Read
      <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
    </span>
  );
}

const cardBase =
  "group h-full overflow-hidden rounded-2xl border border-zinc-800 bg-[#0a0a0a] text-left transition-all duration-300 hover:border-rose-500/50 hover:shadow-[0_16px_40px_rgba(225,29,72,0.10)] focus:outline-none focus-visible:border-rose-500 focus-visible:ring-2 focus-visible:ring-rose-500/40";

function GridCard({ post, index }: { post: TransformedPost; index: number }) {
  return (
    <Link href={postHref(post)} className={`${cardBase} flex flex-col`}>
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-zinc-900">
        <Cover post={post} index={index} />
        <span className="absolute left-3 top-3 max-w-[65%] truncate rounded-full bg-rose-600 px-3 py-1 text-xs font-semibold text-white">
          {post.category.name}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-black/75 px-2.5 py-1 text-xs font-medium text-white">
          {post.readTime} min
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="mb-2 text-sm text-zinc-400">{formatDate(post.date)}</p>
        <h3 className="mb-2 line-clamp-2 text-lg font-semibold leading-snug text-white transition-colors group-hover:text-rose-400 md:text-xl">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="mb-5 line-clamp-2 text-sm leading-relaxed text-zinc-300 md:text-[15px]">{post.excerpt}</p>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-zinc-800 pt-4">
          <span className="truncate text-sm text-zinc-400">{post.author}</span>
          <ReadLink />
        </div>
      </div>
    </Link>
  );
}

function ListCard({ post, index }: { post: TransformedPost; index: number }) {
  return (
    <Link href={postHref(post)} className={`${cardBase} flex items-stretch gap-4 p-3 sm:gap-6 sm:p-4`}>
      <div className="relative w-28 shrink-0 self-stretch overflow-hidden rounded-xl bg-zinc-900 sm:aspect-[16/10] sm:w-56 sm:self-start xl:w-72">
        <div className="absolute inset-0">
          <Cover post={post} index={index} />
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col py-1 sm:pr-2">
        <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400 sm:text-sm">
          <span className="font-semibold text-rose-400">{post.category.name}</span>
          <span className="hidden sm:inline">{formatDate(post.date)}</span>
          <span className="inline-flex items-center gap-1">
            <Clock size={13} aria-hidden="true" /> {post.readTime} min
          </span>
        </div>
        <h3 className="mb-2 line-clamp-3 text-base font-semibold leading-snug text-white transition-colors group-hover:text-rose-400 sm:line-clamp-2 sm:text-xl">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="mb-3 hidden text-[15px] leading-relaxed text-zinc-300 sm:line-clamp-2">{post.excerpt}</p>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 pt-1 sm:border-t sm:border-zinc-800 sm:pt-3">
          <span className="hidden truncate text-sm text-zinc-400 sm:block">{post.author}</span>
          <ReadLink />
        </div>
      </div>
    </Link>
  );
}

export function InsightsLibrary({ posts, loading }: InsightsLibraryProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [view, setView] = useState<ViewMode>("grid");
  const resultsRef = useRef<HTMLDivElement>(null);

  // Remember the reader's choice of grid or list.
  useEffect(() => {
    try {
      if (localStorage.getItem(VIEW_STORAGE_KEY) === "list") setView("list");
    } catch {}
  }, []);

  const changeView = (next: ViewMode) => {
    setView(next);
    try {
      localStorage.setItem(VIEW_STORAGE_KEY, next);
    } catch {}
  };

  // Categories grouped under their section, each with its article count.
  const groups = useMemo<CategoryGroup[]>(() => {
    const bySection = new Map<string, Map<string, CategoryItem>>();
    posts.forEach(({ category, section }) => {
      if (!category?.slug) return;
      const sectionName = section?.name || "More";
      const categories = bySection.get(sectionName) ?? new Map<string, CategoryItem>();
      const item = categories.get(category.slug) ?? { slug: category.slug, name: category.name, count: 0 };
      item.count += 1;
      categories.set(category.slug, item);
      bySection.set(sectionName, categories);
    });
    return Array.from(bySection, ([name, categories]) => ({ name, categories: Array.from(categories.values()) }));
  }, [posts]);

  const allCategories = groups.flatMap((group) => group.categories);
  const activeName = allCategories.find((c) => c.slug === activeCategory)?.name;

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter(
      (post) =>
        (activeCategory === "all" || post.category.slug === activeCategory) &&
        (!q || [post.title, post.excerpt, post.author].some((text) => (text || "").toLowerCase().includes(q)))
    );
  }, [posts, activeCategory, searchQuery]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);

  const selectCategory = (slug: string) => {
    setActiveCategory(slug);
    setVisibleCount(PAGE_SIZE);
    // If the reader is far down the list, bring the new results into view.
    const top = resultsRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) {
      const target = top + window.scrollY - 170;
      const lenis = (window as any).__lenis;
      if (typeof lenis?.scrollTo === "function") lenis.scrollTo(target, { duration: 0.6 });
      else window.scrollTo({ top: target, behavior: "smooth" });
    }
  };

  const clearFilters = () => {
    setSearchQuery("");
    selectCategory("all");
  };

  const sidebarButton = (slug: string, name: string, count: number, Icon: LucideIcon) => {
    const isActive = activeCategory === slug;
    return (
      <button
        key={slug}
        type="button"
        aria-pressed={isActive}
        onClick={() => selectCategory(slug)}
        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[15px] font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
          isActive ? "bg-rose-600 text-white" : "text-zinc-300 hover:bg-zinc-900 hover:text-white"
        }`}
      >
        <Icon size={17} aria-hidden="true" className={`shrink-0 ${isActive ? "text-white" : "text-rose-500"}`} />
        <span className="min-w-0 flex-1 leading-snug">{name}</span>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums ${
            isActive ? "bg-white/20 text-white" : "bg-zinc-900 text-zinc-300"
          }`}
        >
          {count}
        </span>
      </button>
    );
  };

  const chip = (slug: string, name: string, count: number) => {
    const isActive = activeCategory === slug;
    return (
      <button
        key={slug}
        type="button"
        aria-pressed={isActive}
        onClick={() => selectCategory(slug)}
        className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
          isActive ? "border-rose-600 bg-rose-600 text-white" : "border-zinc-800 bg-[#0a0a0a] text-zinc-300"
        }`}
      >
        {name}
        <span className={`text-xs tabular-nums ${isActive ? "text-white/80" : "text-zinc-400"}`}>{count}</span>
      </button>
    );
  };

  const viewButton = (mode: ViewMode, label: string, Icon: LucideIcon) => (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={view === mode}
      onClick={() => changeView(mode)}
      className={`flex h-9 w-10 items-center justify-center rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
        view === mode ? "bg-rose-600 text-white" : "text-zinc-400 hover:text-white"
      }`}
    >
      <Icon size={17} aria-hidden="true" />
    </button>
  );

  return (
    <section id="insights-library" className="bg-black py-16 scroll-mt-20 md:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-12 xl:px-8">
        <Reveal className="mx-auto mb-10 max-w-3xl text-center lg:mb-14">
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl xl:text-5xl">
            Insights &amp; <span className="text-rose-500">Articles</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10">
          {/* Categories: sidebar on large screens */}
          <aside className="hidden lg:block">
            <nav
              aria-label="Article categories"
              data-lenis-prevent
              className="sticky top-28 max-h-[calc(100vh-8rem)] space-y-6 overflow-y-auto overscroll-contain pr-1 scrollbar-hide"
            >
              {sidebarButton("all", "All insights", posts.length, Layers)}
              {groups.map((group) => (
                <div key={group.name}>
                  <h3 className="mb-2 px-3 text-sm font-semibold text-zinc-400">{group.name}</h3>
                  <div className="space-y-1">
                    {group.categories.map((c) => sidebarButton(c.slug, c.name, c.count, categoryIcon(c.name)))}
                  </div>
                </div>
              ))}
            </nav>
          </aside>

          <div ref={resultsRef} className="min-w-0">
            {/* Categories: swipeable row on smaller screens */}
            <div
              role="group"
              aria-label="Article categories"
              className="-mx-6 mb-5 flex gap-2 overflow-x-auto px-6 pb-1 scrollbar-hide sm:-mx-12 sm:px-12 lg:hidden"
            >
              {chip("all", "All insights", posts.length)}
              {allCategories.map((c) => chip(c.slug, c.name, c.count))}
            </div>

            {/* Toolbar */}
            <div className="mb-6 flex flex-wrap items-center gap-3 sm:gap-4">
              <div className="relative w-full sm:w-auto sm:flex-1">
                <Search size={17} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
                <label htmlFor="insights-search" className="sr-only">Search articles</label>
                <input
                  id="insights-search"
                  type="text"
                  placeholder="Search articles"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className="h-11 w-full rounded-xl border border-zinc-800 bg-[#0a0a0a] pl-11 pr-10 text-base text-white placeholder-zinc-400 transition-colors focus:border-rose-500 focus:outline-none focus:ring-1 focus:ring-rose-500 sm:text-[15px]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-zinc-400 hover:text-white"
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
              <p aria-live="polite" className="flex-1 text-sm text-zinc-300 sm:flex-none">
                {loading
                  ? "Loading articles"
                  : `${filteredPosts.length} ${filteredPosts.length === 1 ? "article" : "articles"}${activeName ? ` in ${activeName}` : ""}`}
              </p>
              <div role="group" aria-label="Layout" className="flex items-center gap-1 rounded-xl border border-zinc-800 bg-[#0a0a0a] p-1">
                {viewButton("grid", "Grid view", LayoutGrid)}
                {viewButton("list", "List view", List)}
              </div>
            </div>

            {loading ? (
              <div aria-hidden="true" className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#0a0a0a]">
                    <div className="aspect-[16/9] animate-pulse bg-zinc-900" />
                    <div className="space-y-3 p-5">
                      <div className="h-5 w-4/5 animate-pulse rounded bg-zinc-900" />
                      <div className="h-4 w-full animate-pulse rounded bg-zinc-900" />
                      <div className="h-4 w-2/3 animate-pulse rounded bg-zinc-900" />
                    </div>
                  </div>
                ))}
              </div>
            ) : visiblePosts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-zinc-800 px-6 py-16 text-center">
                <SearchX size={34} aria-hidden="true" className="mx-auto mb-4 text-zinc-500" />
                <h3 className="mb-1 text-lg font-semibold text-white">No articles found</h3>
                <p className="mb-5 text-[15px] text-zinc-300">Try a different search or category.</p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-500"
                >
                  Show all articles
                </button>
              </div>
            ) : (
              <>
                <div className={view === "grid" ? "grid grid-cols-1 gap-6 md:grid-cols-2" : "flex flex-col gap-4 sm:gap-5"}>
                  {visiblePosts.map((post, index) =>
                    view === "grid" ? (
                      <GridCard key={post.id} post={post} index={index} />
                    ) : (
                      <ListCard key={post.id} post={post} index={index} />
                    )
                  )}
                </div>

                {visibleCount < filteredPosts.length && (
                  <div className="mt-10 flex flex-col items-center gap-3">
                    <p className="text-sm text-zinc-400">
                      Showing {visiblePosts.length} of {filteredPosts.length}
                    </p>
                    <button
                      type="button"
                      onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                      className="rounded-xl border border-zinc-700 bg-[#0a0a0a] px-7 py-3 text-[15px] font-semibold text-white transition-colors hover:border-rose-500 hover:bg-rose-500/10"
                    >
                      Load more articles
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
