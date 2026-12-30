import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Data and Analytics Innovation Lab | Lakehouse",
  description: "Inside the Devopstrio Data and Analytics Innovation Lab: open lakehouse formats, real-time OLAP, stream processing and dbt modelling.",
  path: "/ecosystem/innovation-labs/data-analytics-lab",
});

export default function DataAnalyticsLabLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
