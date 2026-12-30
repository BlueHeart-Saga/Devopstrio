import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Google Cloud Partnership | GKE and BigQuery",
  description: "Devopstrio and Google Cloud: GKE modernisation, BigQuery analytics and Vertex AI solutions that turn large-scale data into useful insight.",
  path: "/ecosystem/partnerships/google-cloud",
});

export default function GoogleCloudLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
