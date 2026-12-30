import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Europe Delivery Hub | Cloud and Security",
  description: "Devopstrio's Europe Delivery Hub helps organisations modernise applications, adopt cloud, strengthen cybersecurity and build digital platforms.",
  path: "/ecosystem/global-delivery/europe-hub",
});

export default function EuropeHubLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
