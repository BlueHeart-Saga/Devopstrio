import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Engineering Culture | Ownership and Trust",
  description: "Inside Devopstrio's engineering culture: high-trust teams, psychological safety and engineers who own their code from development to production.",
  path: "/ecosystem/engineering-excellence/engineering-culture",
});

export default function EngineeringCultureLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
