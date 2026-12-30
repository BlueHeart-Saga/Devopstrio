import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Solution Architecture | Cloud Blueprints",
  description: "Solution architecture from Devopstrio: resilient, scalable and cost-aware system blueprints tied to your business goals before any code is written.",
  path: "/ecosystem/engineering-excellence/solution-architecture",
});

export default function SolutionArchitectureLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
