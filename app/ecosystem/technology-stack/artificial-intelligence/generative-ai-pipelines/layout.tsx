import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Generative AI Pipelines | RAG and LLMs",
  description: "Production-ready generative AI pipelines: hybrid RAG, semantic caching, vLLM serving, multi-agent orchestration and safety guardrails.",
  path: "/ecosystem/technology-stack/artificial-intelligence/generative-ai-pipelines",
});

export default function GenerativeAiPipelinesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
