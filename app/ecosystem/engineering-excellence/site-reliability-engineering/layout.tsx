import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "SRE Practice | Reliability and Resilience",
  description: "Devopstrio's Site Reliability Engineering practice: fault tolerance, redundancy and operational telemetry that keep critical services running.",
  path: "/ecosystem/engineering-excellence/site-reliability-engineering",
});

export default function SiteReliabilityEngineeringLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
