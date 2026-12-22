import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Target, Compass, ShieldCheck, Layers } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getWebsiteSettings } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About imPACT",
  description:
    "Learn about imPACT — Partnership Alliance for Creators & Talent in Nepal. Our story, vision, mission, and values.",
};

const VALUES = [
  {
    title: "Creator-First Integrity",
    description:
      "We protect creator voices, advocate for fair partnerships, and build long-term sustainability over quick wins.",
    icon: ShieldCheck,
  },
  {
    title: "Strategic Brand Alignment",
    description:
      "Every brand collaboration is matched intentionally so audiences experience authentic, credible storytelling.",
    icon: Target,
  },
  {
    title: "Practical Execution",
    description:
      "From concepting to deliverables and coordination, we focus on clear communication and reliable delivery.",
    icon: Layers,
  },
  {
    title: "Community & Entertainment",
    description:
      "We believe digital talent thrives when creators collaborate and bring memorable entertainment to local audiences.",
    icon: Compass,
  },
];

const DIFFERENTIATORS = [
  {
    title: "Built for Nepal's Creator Economy",
    description:
      "We understand local culture, platforms, creator workflows, and how Nepali audiences engage online.",
  },
  {
    title: "Three-Way Ecosystem",
    description:
      "Instead of treating talent and brands as separate transactions, we connect creators, businesses, and communities together.",
  },
  {
    title: "Hands-On Production & Coordination",
    description:
      "Beyond deal-making, we support creative formats, shoot coordination, and collaborative entertainment projects.",
  },
];

export default async function AboutPage() {
  const settings = await getWebsiteSettings();

  return (
    <PublicShell>
      {/* Hero */}
      <section className="bg-white pt-16 pb-16 lg:pt-24 lg:pb-20 border-b border-[#17243B]/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <Badge>About imPACT</Badge>
            <h1 className="font-heading text-4xl font-bold text-[#07152F] sm:text-5xl lg:text-6xl leading-[1.08]">
              Partnership Alliance for Creators &amp; Talent.
            </h1>
            <p className="text-lg leading-relaxed text-[#17243B]/80 sm:text-xl">
              {settings.about.story}
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-[#EEF4FF]/50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl bg-[#07152F] p-10 text-white shadow-xl">
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-[#58D8FF]/25" />
                <span className="text-xs font-semibold uppercase tracking-widest text-[#58D8FF]">
                  Our Philosophy
                </span>
                <p className="mt-4 font-heading text-3xl font-bold leading-snug">
                  We Connect.
                  <br />
                  We Collaborate.
                  <br />
                  We Create Impact.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-heading text-3xl font-bold text-[#07152F]">
                Our Story
              </h2>
              <p className="text-base leading-relaxed text-[#17243B]/80">
                Nepal&apos;s digital creators are shaping youth culture, gaming,
                humour, and entertainment—yet many navigate brand deals,
                production, and career planning alone. At the same time, brands
                looking to reach digital audiences often struggle to find the
                right voices and structure authentic campaigns.
              </p>
              <p className="text-base leading-relaxed text-[#17243B]/80">
                imPACT was formed to close that gap: giving creators reliable
                management and production support while giving brands a trusted,
                organized partner for creator-led marketing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-3xl bg-[#07152F] p-10 text-white">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#58D8FF]">
                Our Vision
              </span>
              <h2 className="mt-4 font-heading text-2xl font-bold sm:text-3xl leading-snug">
                &ldquo;{settings.about.vision}&rdquo;
              </h2>
            </div>

            <div className="rounded-3xl bg-[#1746E8] p-10 text-white">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#58D8FF]">
                Our Mission
              </span>
              <h2 className="mt-4 font-heading text-2xl font-bold sm:text-3xl leading-snug">
                &ldquo;{settings.about.mission}&rdquo;
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-[#EEF4FF]/40 py-16 lg:py-24 border-y border-[#17243B]/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <Badge>Our Values</Badge>
            <h2 className="font-heading text-3xl font-bold text-[#07152F] sm:text-4xl">
              How We Show Up Every Day
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-3xl border border-[#17243B]/10 bg-white p-7"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#1746E8]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-[#07152F]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#17243B]/75">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <Badge>What Makes Us Different</Badge>
            <h2 className="font-heading text-3xl font-bold text-[#07152F] sm:text-4xl">
              Built as an Alliance, Not a Directory
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {DIFFERENTIATORS.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-3xl border border-[#17243B]/10 bg-[#EEF4FF]/40 p-8"
              >
                <span className="font-heading text-sm font-bold text-[#1746E8]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-heading text-xl font-bold text-[#07152F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#17243B]/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-4">
            <Link
              href="/creators"
              className={cn(buttonVariants({ variant: "primary", size: "lg" }))}
            >
              Meet Our Creators
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
