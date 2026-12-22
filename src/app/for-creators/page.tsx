import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { Badge } from "@/components/ui/badge";
import { CreatorApplicationForm } from "@/components/forms/creator-application-form";

export const metadata: Metadata = {
  title: "For Creators",
  description:
    "Join the imPACT creator network in Nepal for talent management, brand partnerships, production support, and community collaborations.",
};

const BENEFITS = [
  {
    title: "Creator Management",
    desc: "Structured career planning, scheduling, and commercial representation.",
  },
  {
    title: "Brand Communication",
    desc: "We handle inbound inquiries, negotiations, and contract coordination.",
  },
  {
    title: "Partnership Opportunities",
    desc: "Access relevant sponsorships and long-term brand collaborations.",
  },
  {
    title: "Production Support",
    desc: "Creative concepts, shoot coordination, and content format assistance.",
  },
  {
    title: "Campaign Coordination",
    desc: "Clear timelines, briefs, and deliverables so nothing slips.",
  },
  {
    title: "Networking Opportunities",
    desc: "Collaborate with fellow Nepali creators across gaming, IRL, and entertainment.",
  },
];

export default function ForCreatorsPage() {
  return (
    <PublicShell>
      {/* Header */}
      <section className="bg-[#EEF4FF]/60 pt-16 pb-20 lg:pt-24 lg:pb-24 border-b border-[#17243B]/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <Badge>For Creators</Badge>
            <h1 className="font-heading text-4xl font-bold text-[#07152F] sm:text-5xl lg:text-6xl leading-[1.08]">
              Create Your Journey. We&apos;ll Help You Grow.
            </h1>
            <p className="text-lg text-[#17243B]/80">
              Join a creator-first alliance in Nepal designed to support your
              content, connect you with brands, and unlock collaborative
              projects.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits + Application Form */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <h2 className="font-heading text-2xl font-bold text-[#07152F] sm:text-3xl">
                  Why Join imPACT
                </h2>
                <p className="text-sm text-[#17243B]/75">
                  Practical support built around your growth as a creator.
                </p>
              </div>

              <div className="space-y-3">
                {BENEFITS.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#17243B]/10 bg-white p-5 shadow-2xs"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1746E8] mt-0.5" />
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#07152F]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#17243B]/75">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[2rem] border border-[#17243B]/10 bg-white p-7 sm:p-10 shadow-sm">
                <div className="mb-8 space-y-2">
                  <h2 className="font-heading text-2xl font-bold text-[#07152F]">
                    Creator Application Form
                  </h2>
                  <p className="text-sm text-[#17243B]/70">
                    Share your channels and tell us about your content.
                  </p>
                </div>
                <CreatorApplicationForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
