import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "AI Innovation Lab | Agentic AI and LLMs",
  description: "Inside the Devopstrio AI Innovation Lab: applied R&D in multi-agent systems, private LLM serving, retrieval (RAG) and model evaluation.",
  path: "/ecosystem/innovation-labs/ai-lab",
});

export default function AILabLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
