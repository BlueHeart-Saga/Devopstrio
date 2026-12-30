import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Software Engineering Excellence",
  description: "How Devopstrio engineers software: modular microservices, event-driven backends, enterprise web apps, SaaS platforms and legacy modernisation.",
  path: "/ecosystem/engineering-excellence/software-engineering",
});

export default function SoftwareEngineeringLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
