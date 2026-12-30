import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Engineering Operations | DORA Metrics",
  description: "How Devopstrio runs engineering operations: modern operating models, consistent delivery governance and DORA metrics across every team.",
  path: "/ecosystem/engineering-excellence/engineering-operations",
});

export default function EngineeringOperationsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
