import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Global Delivery Model | How We Work",
  description: "How Devopstrio's Global Delivery Model brings strategy, engineering, operations and client teams together across the UK, India, Europe and the US.",
  path: "/ecosystem/global-delivery/global-delivery-model",
});

export default function GlobalDeliveryModelLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
