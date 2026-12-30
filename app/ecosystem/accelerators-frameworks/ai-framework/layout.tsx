import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Enterprise AI Framework | Agents and RAG",
  description: "The Devopstrio Enterprise AI Framework: multi-agent coordination with LangGraph, hybrid vector search and answers backed by verifiable citations.",
  path: "/ecosystem/accelerators-frameworks/ai-framework",
});

export default function AiFrameworkLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
