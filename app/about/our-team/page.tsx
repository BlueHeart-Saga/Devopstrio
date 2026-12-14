import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbSchema } from "@/components/seo/Schemas";
import { GlobalDeliveryStrength } from "@/sections/about/leadership/GlobalDeliveryStrength";
import { LeadershipCareersCTA } from "@/sections/about/leadership/LeadershipCareersCTA";

export const metadata: Metadata = {
  title: "Our Team | Devopstrio Global Delivery Team",
  description:
    "Meet the engineers, designers and analysts in Devopstrio's delivery team, working on client programmes and Devopstrio products every day.",
  alternates: {
    canonical: "https://devopstrio.co.uk/about/our-team",
  },
  openGraph: {
    title: "Our Team | Devopstrio",
    description:
      "The engineers, designers and analysts behind Devopstrio's client programmes and products.",
    type: "website",
  },
};

export default function OurTeamPage() {
  return (
    <main className="min-h-screen bg-black text-white font-sans pt-28 sm:pt-32">
      <BreadcrumbSchema
        items={[
          { name: "Home", item: "/" },
          { name: "About Us", item: "/about/company-overview" },
          { name: "Our Team", item: "/about/our-team" },
        ]}
      />

      <h1 className="sr-only">Our Team</h1>

      <GlobalDeliveryStrength />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pb-12">
        <Link
          href="/about/leadership-team"
          className="text-sm font-semibold text-zinc-300 hover:text-rose-400 transition-colors"
        >
          ← Meet the leadership team
        </Link>
      </div>

      <LeadershipCareersCTA />
    </main>
  );
}
