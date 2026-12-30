import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Security Platform | Zero Trust and SSO",
  description: "The Devopstrio Enterprise Security Platform: SAML and OIDC sign-on, zero-trust access and automated, real-time threat log scanning.",
  path: "/ecosystem/platforms-solutions/security-platform",
});

export default function SecurityPlatformLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
