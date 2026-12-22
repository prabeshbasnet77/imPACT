"use client";

import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BrandInquiryForm } from "@/components/forms/brand-inquiry-form";
import { CreatorApplicationForm } from "@/components/forms/creator-application-form";
import { cn } from "@/lib/utils";
import type { WebsiteSettingsMap } from "@/types/database";

type InquiryTab = "brand" | "creator" | "general";

export function ContactView({ settings }: { settings: WebsiteSettingsMap }) {
  const [activeTab, setActiveTab] = useState<InquiryTab>("brand");

  return (
    <>
      <section className="bg-white pt-16 pb-12 lg:pt-24 lg:pb-16 border-b border-[#17243B]/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <Badge>Contact imPACT</Badge>
            <h1 className="font-heading text-4xl font-bold text-[#07152F] sm:text-5xl">
              Let&apos;s Start a Conversation.
            </h1>
            <p className="text-lg text-[#17243B]/75">
              Reach out for brand campaigns, creator representation, or general
              business inquiries in Nepal.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Contact Info Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-3xl bg-[#07152F] p-8 text-white space-y-6">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#58D8FF]">
                    Direct Contact
                  </span>
                  <h2 className="mt-2 font-heading text-2xl font-bold">
                    imPACT Nepal
                  </h2>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3.5">
                    <Mail className="h-5 w-5 text-[#58D8FF] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white/60 text-xs">Business Email</p>
                      <a
                        href={`mailto:${settings.contact.email}`}
                        className="font-medium hover:text-[#58D8FF] transition-colors break-all"
                      >
                        {settings.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="h-5 w-5 text-[#58D8FF] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white/60 text-xs">Phone / WhatsApp</p>
                      <p className="font-medium">
                        {settings.contact.phones.join(" / ")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="h-5 w-5 text-[#58D8FF] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white/60 text-xs">Location</p>
                      <p className="font-medium">{settings.contact.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabbed Inquiry Form */}
            <div className="lg:col-span-8">
              <div className="rounded-[2rem] border border-[#17243B]/10 bg-white p-7 sm:p-10 shadow-sm">
                <div className="mb-8 flex flex-wrap gap-2 border-b border-[#17243B]/10 pb-5">
                  {[
                    { id: "brand" as const, label: "Brand Partnership" },
                    { id: "creator" as const, label: "Creator Application" },
                    { id: "general" as const, label: "General Business" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        "rounded-full px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer",
                        activeTab === tab.id
                          ? "bg-[#1746E8] text-white"
                          : "bg-[#EEF4FF] text-[#17243B] hover:bg-[#1746E8]/10"
                      )}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {activeTab === "brand" && (
                  <BrandInquiryForm inquiryType="brand" />
                )}
                {activeTab === "creator" && <CreatorApplicationForm />}
                {activeTab === "general" && (
                  <BrandInquiryForm inquiryType="general" />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
