// Base API configuration for Devopstrio Insights
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net";
const COMPANY_ID = process.env.NEXT_PUBLIC_COMPANY_ID || "DP-901265";

const API_PREFIX = "/api";

if (!COMPANY_ID) {
  throw new Error("NEXT_PUBLIC_COMPANY_ID environment variable is missing!");
}

export interface PostBlock {
  type: string;
  data: {
    value?: string;
    items?: string[];
    alt?: string;
    caption?: string;
    author?: string;
    language?: string;
    label?: string;
    type?: string;
    tone?: string;
    variant?: string;
    embed_url?: string;
    file_id?: string;
    url?: string;
    title?: string;
  };
}

export interface TransformedPost {
  id: string;
  slug: string;
  title: string;
  section: {
    name: string;
    slug: string;
  };
  category: {
    name: string;
    slug: string;
  };
  excerpt: string;
  image: string | null;
  content: string;
  date: string;
  author: string;
  readTime: number;
  tags: string[];
  views: number;
  likes: number;
  comments: number;
  featured: boolean;
  rawBlocks?: PostBlock[];
}

export function slugify(text: string): string {
  if (!text) return "";
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const SECTION_SLUG_MAP: Record<string, string> = {
  "Insights & Knowledge": "insights-knowledge",
  "News & Events": "news-events",
  "Life at Devopstrio": "life-at",
  "Success Stories": "success-stories"
};

const CATEGORY_SLUG_MAP: Record<string, string> = {
  "Blogs": "blogs",
  "Case Studies": "case-studies",
  "Our Offerings": "our-offerings",
  "White Paper": "white-paper",
  "Awards & Milestones": "awards-milestones",
  "Industry Events": "industry-events",
  "Celebrations": "celebrations",
  "Team Culture": "team-culture",
  "Client Transformations": "client-transformations",
  "Impact Metrics": "impact-metrics"
};

function getSectionSlug(name: string): string {
  if (!name) return "";
  return SECTION_SLUG_MAP[name] || name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function getCategorySlug(name: string): string {
  if (!name) return "";
  return CATEGORY_SLUG_MAP[name] || name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const globalServerCache = new Map<string, { data: any; timestamp: number }>();
const globalPendingRequests = new Map<string, Promise<any>>();
const SERVER_CACHE_TTL = 60 * 1000; // 1 minute in-memory cache for fast publishing updates

export function isPublishedPost(item: any): boolean {
  if (!item) return false;
  const status = (item.status || "published").toLowerCase();
  if (status !== "published") return false;
  if (item.is_deleted === true || status === "deleted" || status === "archived" || status === "draft") {
    return false;
  }
  return true;
}

class InsightsApiService {
  private baseUrl: string;
  private companyId: string;
  private cache: Map<string, { data: any; timestamp: number }>;
  private pendingRequests: Map<string, Promise<any>>;

  constructor() {
    const isClient = typeof window !== "undefined";
    this.baseUrl = isClient ? "/api/insights-proxy" : API_BASE_URL.replace(/\/$/, "");
    this.companyId = COMPANY_ID;
    this.cache = new Map();
    this.pendingRequests = new Map();
  }

  getImageUrl(fileId?: string): string {
    if (!fileId) return "";
    return `${this.baseUrl}${API_PREFIX}/images/${fileId}`;
  }

  getDocumentUrl(fileId?: string, fallbackUrl?: string): string {
    if (fileId) return `${this.baseUrl}${API_PREFIX}/documents/${fileId}`;
    return fallbackUrl || "";
  }

  async fetchApi(endpoint: string, options: any = {}) {
    const url = `${this.baseUrl}${API_PREFIX}${endpoint}`;
    const cacheKey = `${url}:${options.method || "GET"}:${JSON.stringify(options.body || "")}`;

    // 1. Check in-memory global server cache (1 min TTL)
    const cachedItem = globalServerCache.get(cacheKey);
    if (cachedItem && Date.now() - cachedItem.timestamp < SERVER_CACHE_TTL) {
      return cachedItem.data;
    }

    // 2. Check instance cache (1 min TTL)
    const instCache = this.cache.get(cacheKey);
    if (instCache && Date.now() - instCache.timestamp < SERVER_CACHE_TTL) {
      return instCache.data;
    }

    // 3. Dedupe in-flight requests
    if (globalPendingRequests.has(cacheKey)) {
      return globalPendingRequests.get(cacheKey);
    }
    if (this.pendingRequests.has(cacheKey)) {
      return this.pendingRequests.get(cacheKey);
    }

    const requestPromise = fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      next: { revalidate: 60 } // Next.js cache-revalidation (60 seconds)
    })
      .then(async (response) => {
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.detail || `API error: ${response.status}`);
        }

        const data = await response.json();
        const cacheEntry = { data, timestamp: Date.now() };
        globalServerCache.set(cacheKey, cacheEntry);
        this.cache.set(cacheKey, cacheEntry);
        globalPendingRequests.delete(cacheKey);
        this.pendingRequests.delete(cacheKey);
        return data;
      })
      .catch((err) => {
        globalPendingRequests.delete(cacheKey);
        this.pendingRequests.delete(cacheKey);
        if (options.throwError) throw err;
        return null;
      });

    globalPendingRequests.set(cacheKey, requestPromise);
    this.pendingRequests.set(cacheKey, requestPromise);
    return requestPromise;
  }

  async getSections() {
    return this.fetchApi(`/public/${this.companyId}/sections`);
  }

  async getCategories(sectionSlug: string) {
    return this.fetchApi(
      `/public/${this.companyId}/categories?section_slug=${sectionSlug}`,
    );
  }

  async getContent(params: any = {}) {
    const rawLimit = Number(params.limit) || 20;
    const safeLimit = Math.min(50, Math.max(1, rawLimit));
    const queryParams = new URLSearchParams({
      skip: Math.max(0, Number(params.skip) || 0).toString(),
      limit: safeLimit.toString(),
      ...(params.section_slug && { section_slug: params.section_slug }),
      ...(params.category_slug && { category_slug: params.category_slug }),
    }).toString();

    return this.fetchApi(`/public/${this.companyId}/content?${queryParams}`);
  }

  async getContentById(contentId: string) {
    return this.fetchApi(`/public/content/${contentId}`);
  }

  async registerLike(postId: string): Promise<{ success: boolean; liked?: boolean; likes?: number }> {
    const url = `${this.baseUrl}${API_PREFIX}/public/content/${postId}/like`;
    try {
      const res = await fetch(url, {
        method: "POST"
      });
      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        return {
          success: true,
          liked: data.liked,
          likes: typeof data.likes === "number" ? data.likes : undefined
        };
      }
      return { success: false };
    } catch {
      return { success: false };
    }
  }

  async subscribe(email: string, sections: string[] = [], categories: string[] = []) {
    return this.fetchApi(`/public/subscribe`, {
      method: "POST",
      body: JSON.stringify({
        email,
        company_id: this.companyId,
        sections,
        categories,
      }),
      throwError: true,
    });
  }

  async getSubscriberPreferences(email: string) {
    return this.fetchApi(
      `/public/subscriber-preferences?email=${encodeURIComponent(email)}&company_id=${this.companyId}`,
    );
  }

  private async fetchPaginatedContent(
    baseParams: { section_slug?: string; category_slug?: string } = {},
    limit?: number
  ): Promise<any[]> {
    const pageSize = 50; // MediaHub API enforces limit <= 50
    const hasLimit = typeof limit === "number" && Number.isFinite(limit) && limit > 0;
    const targetLimit = hasLimit ? Math.floor(limit) : Infinity;

    const seenIds = new Set<string>();
    const rawItems: any[] = [];
    let publishedCount = 0;

    const collectPage = (res: any): number => {
      const items = res?.items || [];
      for (const item of items) {
        if (item?.id && seenIds.has(item.id)) continue;
        if (item?.id) seenIds.add(item.id);
        rawItems.push(item);
        if (isPublishedPost(item)) publishedCount += 1;
      }
      return items.length;
    };

    const firstQueryLimit = hasLimit ? Math.min(pageSize, targetLimit) : pageSize;
    const firstRes = await this.getContent({
      ...baseParams,
      skip: 0,
      limit: firstQueryLimit,
    });

    const firstCount = collectPage(firstRes);
    if (firstCount === 0) return rawItems;

    let skip = firstCount;
    let hasMore =
      typeof firstRes?.has_more === "boolean"
        ? firstRes.has_more
        : firstCount >= firstQueryLimit;

    // Fetch remaining pages concurrently in bounded batches when retrieving the full catalog
    if (!hasLimit && hasMore && typeof firstRes?.total === "number" && firstRes.total > firstCount) {
      const remainingSkips: number[] = [];
      for (let s = pageSize; s < firstRes.total; s += pageSize) {
        remainingSkips.push(s);
      }

      const batchSize = 5;
      for (let i = 0; i < remainingSkips.length; i += batchSize) {
        const batch = remainingSkips.slice(i, i + batchSize);
        const responses = await Promise.all(
          batch.map((s) => this.getContent({ ...baseParams, skip: s, limit: pageSize }))
        );

        let lastCount = 0;
        let lastRes: any = null;
        for (const res of responses) {
          lastCount = collectPage(res);
          lastRes = res;
        }

        skip = batch[batch.length - 1] + pageSize;
        if (lastCount === 0) {
          hasMore = false;
          break;
        }
        hasMore =
          typeof lastRes?.has_more === "boolean"
            ? lastRes.has_more
            : lastCount >= pageSize;
      }
    }

    // Sequential fallback / tail catch-up for explicit limits or newly added items
    while (hasMore && publishedCount < targetLimit) {
      const remainingNeeded = hasLimit ? Math.min(pageSize, targetLimit - publishedCount) : pageSize;
      const res = await this.getContent({
        ...baseParams,
        skip,
        limit: remainingNeeded,
      });

      const count = collectPage(res);
      if (count === 0) break;

      skip += count;
      hasMore =
        typeof res?.has_more === "boolean" ? res.has_more : count >= remainingNeeded;
    }

    return rawItems;
  }

  async getFullSiteStructure() {
    try {
      const sectionsRes = await this.getSections();
      if (!sectionsRes || !sectionsRes.sections) {
        return [];
      }
      const sections = sectionsRes.sections || [];

      const result = await Promise.all(
        sections.map(async (section: any) => {
          try {
            const categoriesRes = await this.getCategories(section.slug);
            if (!categoriesRes) {
              return { ...section, categories: [] };
            }
            const categories = categoriesRes.categories || [];

            const categoryData = await Promise.all(
              categories.map(async (category: any) => {
                try {
                  const items = await this.fetchPaginatedContent({
                    section_slug: section.slug,
                    category_slug: category.slug,
                  });

                  const validItems = items.filter(isPublishedPost);
                  const posts = validItems.map((item: any) =>
                    this.transformContent(item, section, category),
                  );

                  return { ...category, section_slug: section.slug, posts };
                } catch {
                  return { ...category, section_slug: section.slug, posts: [] };
                }
              }),
            );

            return { ...section, categories: categoryData };
          } catch {
            return { ...section, categories: [] };
          }
        }),
      );

      return result;
    } catch (err) {
      console.error("Error fetching site structure:", err);
      throw err;
    }
  }

  async getAllPosts(limit?: number): Promise<TransformedPost[]> {
    try {
      const items = await this.fetchPaginatedContent({}, limit);
      const validItems = items.filter(isPublishedPost);
      const sortedPosts = validItems
        .map((item: any) => this.transformContent(item))
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

      if (typeof limit === "number" && Number.isFinite(limit) && limit > 0) {
        return sortedPosts.slice(0, Math.floor(limit));
      }
      return sortedPosts;
    } catch (err) {
      console.error("Error fetching all posts:", err);
      return [];
    }
  }

  transformContent(backendContent: any, section: any = null, category: any = null): TransformedPost {
    const renderedContent = this.renderBlocks(backendContent.blocks);
    const words = (renderedContent || "").trim().split(/\s+/).filter(Boolean).length;
    
    // Accurate read time computation: prioritize backend stats, then parsed word count, then fallback
    let computedReadTime = 4;
    if (backendContent.stats?.read_time && typeof backendContent.stats.read_time === "number" && backendContent.stats.read_time > 0) {
      computedReadTime = backendContent.stats.read_time;
    } else if (words > 0) {
      computedReadTime = Math.max(1, Math.ceil(words / 200));
    } else if (backendContent.subtitle) {
      const subWords = backendContent.subtitle.trim().split(/\s+/).filter(Boolean).length;
      computedReadTime = Math.max(2, Math.ceil(subWords / 25));
    }

    let formattedDate = "";
    try {
      const dateVal = backendContent.published_at || backendContent.created_at;
      const d = new Date(dateVal);
      if (dateVal && !isNaN(d.getTime())) {
        formattedDate = d.toISOString().split("T")[0];
      } else {
        formattedDate = new Date().toISOString().split("T")[0];
      }
    } catch (e) {
      formattedDate = new Date().toISOString().split("T")[0];
    }

    const sectionName = section?.name || backendContent.section?.name || backendContent.section_name || "";
    const sectionSlug = section?.slug || backendContent.section?.slug || backendContent.section_slug || getSectionSlug(sectionName);

    const categoryName = category?.name || backendContent.category?.name || backendContent.category_name || "";
    const categorySlug = category?.slug || backendContent.category?.slug || backendContent.category_slug || getCategorySlug(categoryName);

    const titleSlugRaw = slugify(backendContent.title || "");
    const maxTitleLen = Math.max(15, 45 - (categorySlug ? categorySlug.length : 15));
    let titleSlug = titleSlugRaw;
    if (titleSlugRaw.length > maxTitleLen) {
      titleSlug = titleSlugRaw.substring(0, maxTitleLen);
      const lastHyphen = titleSlug.lastIndexOf("-");
      if (lastHyphen > 8) {
        titleSlug = titleSlug.substring(0, lastHyphen);
      }
    }
    const combinedSlug = titleSlug ? `${titleSlug}-${backendContent.id}` : backendContent.id;

    return {
      id: backendContent.id,
      slug: combinedSlug,
      title: backendContent.title,
      section: {
        name: sectionName,
        slug: sectionSlug,
      },
      category: {
        name: categoryName,
        slug: categorySlug,
      },
      excerpt: backendContent.subtitle || this.extractExcerpt(backendContent.blocks),
      image: backendContent.cover_image_id
        ? this.getImageUrl(backendContent.cover_image_id)
        : null,
      content: renderedContent,
      date: formattedDate,
      author: backendContent.author?.name || "Devopstrio Team",
      readTime: computedReadTime,
      tags: backendContent.tags || [],
      views: backendContent.stats?.views || 0,
      likes: backendContent.like_count ?? backendContent.stats?.likes ?? 0,
      comments: backendContent.stats?.comments || 0,
      featured: backendContent.settings?.is_featured || false,
      rawBlocks: backendContent.blocks
    };
  }

  extractExcerpt(blocks: any[]) {
    if (!blocks || blocks.length === 0) return "";
    const textBlock = blocks.find((b: any) =>
      ["text", "heading", "subheading"].includes(b.type),
    );

    if (textBlock?.data?.value) {
      const text = textBlock.data.value.replace(/[#*`]/g, "").trim();
      return text.length > 150 ? text.substring(0, 150) + "..." : text;
    }

    return "Read more about this topic...";
  }

  renderBlocks(blocks: any[]) {
    if (!blocks || blocks.length === 0) return "";

    return blocks
      .map((block: any) => {
        const d = block?.data || {};
        switch (block.type) {
          case "heading":
            return `# ${d.value || ""}`;
          case "subheading":
            return `## ${d.value || ""}`;
          case "text":
          case "paragraph":
            return d.value || "";
          case "quote":
            return d.author ? `> ${d.value || ""}\n> — ${d.author}` : `> ${d.value || ""}`;
          case "pull-quote":
            return `>> ${d.value || ""}`;
          case "callout":
            return `Note: ${d.value || ""}`;
          case "code":
            return `\`\`\`${d.language || "javascript"}\n${d.value || ""}\n\`\`\``;
          case "cta":
            return `[${d.label || "Learn More"}](${d.url || ""})`;
          case "divider":
            return "---";
          case "list":
          case "bullet-list":
            return (d.items || []).map((item: string) => `- ${item}`).join("\n");
          case "numbered-list":
            return (d.items || [])
              .map((item: string, i: number) => `${i + 1}. ${item}`)
              .join("\n");
          case "image":
            return `![${d.alt || "image"}](${this.baseUrl}${API_PREFIX}/images/${d.file_id})`;
          case "video":
          case "embed":
            return d.url || "";
          case "document": {
            const docUrl = d.file_id
              ? `${this.baseUrl}${API_PREFIX}/documents/${d.file_id}`
              : d.url;
            return `[📁 Download ${d.title || "Document"}](${docUrl})`;
          }
          default:
            return d.value || "";
        }
      })
      .join("\n\n");
  }
}

export const insightsApi = new InsightsApiService();
