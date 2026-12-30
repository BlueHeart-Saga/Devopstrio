import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Software Engineering Technology Stack",
  description: "Devopstrio's software stack: Next.js and React, strict TypeScript, and REST and gRPC microservices built with FastAPI, Node.js and Go.",
  path: "/ecosystem/technology-stack/software-engineering",
});

export default function SoftwareEngineeringLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
