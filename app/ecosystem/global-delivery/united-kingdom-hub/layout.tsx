import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "United Kingdom Delivery Hub",
  description: "Devopstrio's UK hub designs, builds, modernises and supports secure digital platforms, pairing UK business alignment with global engineering teams.",
  path: "/ecosystem/global-delivery/united-kingdom-hub",
});

export default function UnitedKingdomHubLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
