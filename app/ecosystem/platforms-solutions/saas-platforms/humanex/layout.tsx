import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Humanex | HR and Workforce Management",
  description: "Humanex brings the whole HR lifecycle into one platform: recruitment, onboarding, attendance, payroll and everyday employee management.",
  path: "/ecosystem/platforms-solutions/saas-platforms/humanex",
});

export default function HumanexLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
