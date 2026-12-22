"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  brandInquirySchema,
  type BrandInquiryFormValues,
  type BrandInquiryInput,
} from "@/lib/validations";

interface BrandInquiryFormProps {
  defaultCreatorSlug?: string;
  inquiryType?: "brand" | "general";
}

export function BrandInquiryForm({
  defaultCreatorSlug = "",
  inquiryType = "brand",
}: BrandInquiryFormProps) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BrandInquiryFormValues, unknown, BrandInquiryInput>({
    resolver: zodResolver(brandInquirySchema),
    defaultValues: {
      inquiry_type: inquiryType,
      company_name: "",
      contact_name: "",
      email: "",
      phone: "",
      industry: "",
      campaign_objective: "",
      expected_budget: "",
      collaboration_requirements: "",
      message: "",
      preferred_creator_slug: defaultCreatorSlug,
      website_hp: "",
    },
  });

  const onSubmit = async (data: BrandInquiryInput) => {
    setStatus("idle");
    setServerMessage("");

    try {
      const res = await fetch("/api/brand-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();
      if (!res.ok) {
        setStatus("error");
        setServerMessage(json.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setServerMessage(
        json.message || "Thank you! Your partnership inquiry has been submitted."
      );
      reset();
    } catch {
      setStatus("error");
      setServerMessage("Network error. Please check your connection and try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-[#07152F]">
          Inquiry Received
        </h3>
        <p className="text-sm text-[#17243B]/80 max-w-md mx-auto">
          {serverMessage}
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => setStatus("idle")}
        >
          Submit Another Inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Honeypot field */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website_hp")}
      />
      <input type="hidden" {...register("inquiry_type")} />

      {defaultCreatorSlug && (
        <div className="rounded-2xl bg-[#EEF4FF] px-4 py-3 text-sm text-[#1746E8] font-medium">
          Inquiring about partnering with creator:{" "}
          <span className="font-bold uppercase">{defaultCreatorSlug.replace(/-/g, " ")}</span>
        </div>
      )}

      {status === "error" && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <span>{serverMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
            Company / Brand Name *
          </label>
          <Input placeholder="e.g. Himalayan Tech Pvt. Ltd." {...register("company_name")} />
          {errors.company_name && (
            <p className="text-xs text-red-600">{errors.company_name.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
            Contact Person&apos;s Name *
          </label>
          <Input placeholder="Your full name" {...register("contact_name")} />
          {errors.contact_name && (
            <p className="text-xs text-red-600">{errors.contact_name.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
            Business Email *
          </label>
          <Input type="email" placeholder="you@company.com" {...register("email")} />
          {errors.email && (
            <p className="text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
            Phone / WhatsApp *
          </label>
          <Input type="tel" placeholder="98XXXXXXXX" {...register("phone")} />
          {errors.phone && (
            <p className="text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>
      </div>

      {inquiryType === "brand" && (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
                Industry
              </label>
              <Input placeholder="e.g. Gaming, F&B, Tech, Apparel" {...register("industry")} />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
                Expected Budget
              </label>
              <Input placeholder="e.g. NPR 50,000 - 200,000" {...register("expected_budget")} />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
              Campaign Objective
            </label>
            <Input
              placeholder="e.g. Product launch, Brand awareness, Livestream sponsorship"
              {...register("campaign_objective")}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
              Collaboration Requirements
            </label>
            <Textarea
              placeholder="Preferred creators, content formats (integrations, short-form, livestreams), or timeline..."
              {...register("collaboration_requirements")}
            />
          </div>
        </>
      )}

      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
          Additional Message
        </label>
        <Textarea
          placeholder="Tell us anything else we should know..."
          {...register("message")}
        />
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            {inquiryType === "brand"
              ? "Submit Partnership Inquiry"
              : "Send General Inquiry"}
          </>
        )}
      </Button>
    </form>
  );
}
