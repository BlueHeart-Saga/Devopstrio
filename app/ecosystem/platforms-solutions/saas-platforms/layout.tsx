import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Enterprise SaaS Platforms | Our Products",
  description: "Explore Devopstrio's SaaS products for HR, healthcare, education, property, legal services, online stores, e-signatures and creator marketing.",
  path: "/ecosystem/platforms-solutions/saas-platforms",
});

export default function SaasPlatformsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
