import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { Badge } from "@/components/ui/badge";
import { BrandInquiryForm } from "@/components/forms/brand-inquiry-form";

export const metadata: Metadata = {
  title: "For Brands",
  description:
    "Partner with imPACT Nepal for influencer marketing, brand ambassador partnerships, livestream sponsorships, and creator-led campaigns.",
};

const COLLAB_MODELS = [
  {
    title: "Influencer Marketing",
    desc: "Native product integrations and storytelling tailored to each creator's voice.",
  },
  {
    title: "Brand Ambassador Partnerships",
    desc: "Long-term creator representation that builds sustained trust with audiences.",
  },
  {
    title: "Livestream Sponsorships",
    desc: "Real-time brand presence across gaming and Just Chatting livestreams.",
  },
  {
    title: "Creator-Led Campaigns",
    desc: "Full campaign concepts built around creator formats and community culture.",
  },
  {
    title: "Multi-Creator Collaborations",
    desc: "Coordinated rollouts across multiple voices in the imPACT network.",
  },
  {
    title: "Event Partnerships",
    desc: "Live activations, gaming showcases, and community-driven brand experiences.",
  },
];

interface ForBrandsPageProps {
  searchParams: Promise<{ creator?: string }>;
}

export default async function ForBrandsPage({ searchParams }: ForBrandsPageProps) {
  const params = await searchParams;
  const preferredCreator = params.creator ?? "";

  return (
    <PublicShell>
      {/* Header */}
      <section className="bg-[#07152F] pt-16 pb-20 text-white lg:pt-24 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <Badge variant="cyan" className="bg-[#58D8FF]/15 text-[#58D8FF] border-[#58D8FF]/30">
              For Brands
            </Badge>
            <h1 className="font-heading text-4xl font-bold sm:text-5xl lg:text-6xl leading-[1.08]">
              Your Brand. Their Influence. Our Connection.
            </h1>
            <p className="text-lg text-white/75">
              Work with imPACT to match your brand with credible Nepali digital
              talent—backed by clear deliverables, creative alignment, and
              organized campaign execution.
            </p>
          </div>
        </div>
      </section>

      {/* Collaboration Models + Inquiry Form */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left Models */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <h2 className="font-heading text-2xl font-bold text-[#07152F] sm:text-3xl">
                  Ways Brands Work With imPACT
                </h2>
                <p className="text-sm text-[#17243B]/75">
                  Flexible partnership formats tailored to your campaign goals.
                </p>
              </div>

              <div className="space-y-3">
                {COLLAB_MODELS.map((model) => (
                  <div
                    key={model.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#17243B]/10 bg-[#EEF4FF]/40 p-5"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1746E8] mt-0.5" />
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#07152F]">
                        {model.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#17243B]/75">
                        {model.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <div className="rounded-[2rem] border border-[#17243B]/10 bg-white p-7 sm:p-10 shadow-sm">
                <div className="mb-8 space-y-2">
                  <h2 className="font-heading text-2xl font-bold text-[#07152F]">
                    Partnership Inquiry Form
                  </h2>
                  <p className="text-sm text-[#17243B]/70">
                    Share your campaign objectives and our partnerships team
                    will respond promptly.
                  </p>
                </div>
                <BrandInquiryForm
                  defaultCreatorSlug={preferredCreator}
                  inquiryType="brand"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
