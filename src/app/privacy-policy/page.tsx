import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/public-shell";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <PublicShell>
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-4">
            <Badge>Legal</Badge>
            <h1 className="font-heading text-4xl font-bold text-[#07152F]">
              Privacy Policy
            </h1>
            <p className="text-sm text-[#17243B]/60">
              imPACT — Partnership Alliance for Creators &amp; Talent (Nepal)
            </p>
          </div>

          <div className="space-y-6 text-sm leading-relaxed text-[#17243B]/80">
            <p>
              imPACT collects only the information you voluntarily submit
              through our Brand Partnership Inquiry, Creator Application, and
              Contact forms—such as your name, email address, phone number,
              company or creator details, social media links, and uploaded
              media kits.
            </p>
            <h2 className="font-heading text-lg font-bold text-[#07152F]">
              How We Use Your Information
            </h2>
            <p>
              Submitted information is used solely to review creator
              applications, respond to brand partnership inquiries, coordinate
              potential collaborations, and communicate with you regarding
              business requests. We do not sell or rent your personal data to
              third parties.
            </p>
            <h2 className="font-heading text-lg font-bold text-[#07152F]">
              Contact &amp; Data Requests
            </h2>
            <p>
              To update or request deletion of your submitted information, email
              us at{" "}
              <a
                href="mailto:contactimpactnepal@gmail.com"
                className="font-semibold text-[#1746E8] underline"
              >
                contactimpactnepal@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
