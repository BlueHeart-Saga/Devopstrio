import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Security Framework | Zero Trust and IAM",
  description: "The Devopstrio Security Framework: zero-trust access across clouds, Microsoft Entra ID, passwordless MFA and privileged access management.",
  path: "/ecosystem/accelerators-frameworks/security-framework",
});

export default function SecurityFrameworkLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
