import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Brio | Influencer Marketing Platform",
  description: "Brio connects brands with the right creators. Discover influencers, run campaigns, manage content, agreements and payments, and track results.",
  path: "/ecosystem/platforms-solutions/saas-platforms/brio",
});

export default function BrioLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
