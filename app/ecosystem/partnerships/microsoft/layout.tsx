import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Microsoft Azure Partnership | AKS and AI",
  description: "Devopstrio and Microsoft Azure: enterprise cloud architecture, AKS modernisation, zero-trust landing zones and secure Azure AI solutions.",
  path: "/ecosystem/partnerships/microsoft",
});

export default function MicrosoftLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
