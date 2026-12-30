import { sitePages, type SitePage } from "@/data/site-pages";
import { capabilityRegistry } from "@/data/services/dynamic-capabilities";
import { insightsApi } from "@/lib/insightsApi";

/** Echo's site search: matches a visitor's question to our own pages and articles. */
export interface EchoResult {
  title: string;
  href: string;
  desc?: string;
  kind: "page" | "article";
}

interface Entry extends EchoResult {
  title_: string[];
  body_: string[];
}

const STOP_WORDS = new Set(
  ("a an and any are as at be can could do does for from get give have help how i in is it like me my need of on or our " +
    "please show tell that the their them there this to us want was we what when where which who will with would you your about devopstrio echo find looking").split(" ")
);

/** Everyday words visitors use, mapped to the words used on our pages. */
const SYNONYMS: Record<string, string[]> = {
  k8s: ["kubernetes"],
  job: ["career"],
  vacancy: ["career"],
  hiring: ["career"],
  hire: ["career"],
  intern: ["internship"],
  phone: ["contact"],
  email: ["contact"],
  call: ["contact"],
  price: ["contact"],
  pricing: ["contact"],
  cost: ["contact", "finops"],
  quote: ["contact"],
  office: ["location"],
  address: ["location", "contact"],
  security: ["cybersecurity"],
  hack: ["cybersecurity"],
  website: ["web"],
  app: ["application"],
  bank: ["banking"],
  hospital: ["healthcare"],
  nhs: ["healthcare"],
  shop: ["retail"],
  school: ["education"],
  ml: ["machine", "learning"],
  genai: ["generative"],
  chatbot: ["agent"],
  gcp: ["google"],
  boss: ["leadership"],
  ceo: ["leadership"],
  team: ["leadership"],
};

/** Trim plurals and "-ing" so "offices", "testing" and "policies" match "office", "test" and "policy". */
const stem = (word: string) => {
  if (word.length <= 3) return word;
  if (word.endsWith("ies")) return `${word.slice(0, -3)}y`;
  if (/(?:ss|sh|ch|x)es$/.test(word)) return word.slice(0, -2);
  if (word.length > 5 && word.endsWith("ing")) return word.slice(0, -3);
  return /[^su]s$/.test(word) ? word.slice(0, -1) : word;
};

const words = (text: string) => (text || "").toLowerCase().match(/[a-z0-9]+/g) ?? [];
const tokens = (text: string) => words(text).map(stem);

const toEntry = (result: EchoResult, extra = ""): Entry => ({
  ...result,
  title_: tokens(result.title),
  body_: tokens(`${result.desc ?? ""} ${extra}`),
});

function buildPages(): Entry[] {
  const seen = new Set<string>();
  const entries: Entry[] = [];
  const add = ({ name, href, desc }: SitePage, group: string) => {
    const key = name.trim().toLowerCase().replace(/&/g, "and");
    if (seen.has(href) || seen.has(key)) return;
    seen.add(href).add(key);
    entries.push(toEntry({ title: name, href, desc, kind: "page" }, `${group} ${href.replace(/[/-]/g, " ")}`));
  };
  Object.entries(sitePages).forEach(([group, pages]) => pages.forEach((page) => add(page, group)));
  Object.entries(capabilityRegistry).forEach(([service, capabilities]) =>
    Object.entries(capabilities).forEach(([slug, { title, desc }]) =>
      add({ name: title, href: `/services/${service}/${slug}`, desc }, "service")
    )
  );
  return entries;
}

let pageIndex: Entry[] | null = null;

async function articleIndex(): Promise<Entry[]> {
  // getAllPosts caches its own requests and returns [] if the content service is down.
  const posts = await insightsApi.getAllPosts();
  return posts.map((post) =>
    toEntry(
      { title: post.title, href: `/insights/${post.category.slug}/${post.slug || post.id}`, desc: post.excerpt, kind: "article" },
      `${post.category.name} ${(post.tags || []).join(" ")}`
    )
  );
}

function rank(entries: Entry[], query: string[][], limit: number): EchoResult[] {
  // Rare words count for more than words found on nearly every page ("service", "cloud").
  const weights = query.map((alternatives) => {
    const hits = entries.filter((e) => alternatives.some((t) => e.title_.includes(t) || e.body_.includes(t))).length;
    return hits === 0 ? 0 : Math.log(1 + entries.length / hits);
  });
  const scored = entries
    .map((entry) => {
      let score = 0;
      let matched = 0;
      query.forEach((alternatives, i) => {
        const inTitle = alternatives.some((t) => entry.title_.includes(t));
        const inBody = alternatives.some((t) => entry.body_.includes(t));
        if (inTitle || inBody) matched += 1;
        score += weights[i] * ((inTitle ? 3 : 0) + (inBody ? 1 : 0));
      });
      const coverage = matched / query.length;
      // Prefer the page about the topic itself over one that merely mentions it.
      return { entry, matched, score: (score * coverage * coverage) / Math.sqrt(1 + entry.title_.length / 6) };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);
  const best = scored[0]?.score ?? 0;
  return scored
    .filter(({ score }) => score >= best * 0.35)
    .slice(0, limit)
    .map(({ entry: { title, href, desc, kind } }) => ({ title, href, desc, kind }));
}

export async function searchSite(question: string): Promise<{ pages: EchoResult[]; articles: EchoResult[] }> {
  const query = Array.from(new Set(words(question)))
    .filter((word) => !STOP_WORDS.has(word))
    .slice(0, 12)
    .map((word) => [stem(word), ...(SYNONYMS[word] ?? SYNONYMS[stem(word)] ?? []).map(stem)]);
  if (query.length === 0) return { pages: [], articles: [] };
  pageIndex ??= buildPages();
  return { pages: rank(pageIndex, query, 4), articles: rank(await articleIndex(), query, 3) };
}
