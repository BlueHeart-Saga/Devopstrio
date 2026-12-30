import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Prestivo | Online Store Builder",
  description: "Turn your local shop into an online store with Prestivo. Manage products, inventory, orders, customers and deliveries from one simple platform.",
  path: "/ecosystem/platforms-solutions/saas-platforms/prestivo",
});

export default function PrestivoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
