import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Managed Services Center | Monitoring",
  description: "Devopstrio's Managed Services Center provides proactive monitoring, maintenance, optimisation and operational support for your technology.",
  path: "/ecosystem/global-delivery/managed-services-center",
});

export default function ManagedServicesCenterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
