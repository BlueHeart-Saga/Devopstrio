import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Enterprise Data Platform | Lakehouse",
  description: "The Devopstrio Enterprise Data Platform builds trusted data into daily work, with lakehouses that combine structured and semi-structured data.",
  path: "/ecosystem/platforms-solutions/data-platform",
});

export default function DataPlatformLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
