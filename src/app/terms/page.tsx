import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/public-shell";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return (
    <PublicShell>
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-4">
            <Badge>Legal</Badge>
            <h1 className="font-heading text-4xl font-bold text-[#07152F]">
              Terms &amp; Conditions
            </h1>
            <p className="text-sm text-[#17243B]/60">
              imPACT — Partnership Alliance for Creators &amp; Talent (Nepal)
            </p>
          </div>

          <div className="space-y-6 text-sm leading-relaxed text-[#17243B]/80">
            <p>
              By accessing this website, you agree to use it for lawful business
              inquiries, creator applications, and informational purposes
              regarding imPACT&apos;s services and talent network.
            </p>
            <h2 className="font-heading text-lg font-bold text-[#07152F]">
              Inquiries &amp; Applications
            </h2>
            <p>
              Submitting a brand partnership inquiry or creator application does
              not constitute a binding contract or representation agreement. All
              creator management and brand campaign engagements are governed by
              separate written agreements.
            </p>
            <h2 className="font-heading text-lg font-bold text-[#07152F]">
              Intellectual Property
            </h2>
            <p>
              All imPACT branding, copy, and creator assets displayed on this
              site remain the property of imPACT and respective creators.
            </p>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
