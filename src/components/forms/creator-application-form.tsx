"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Upload,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  creatorApplicationSchema,
  type CreatorApplicationFormValues,
  type CreatorApplicationInput,
} from "@/lib/validations";

const CATEGORIES = [
  "Gaming",
  "IRL",
  "Entertainment",
  "Humour",
  "Just Chatting",
  "Other",
];

export function CreatorApplicationForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreatorApplicationFormValues, unknown, CreatorApplicationInput>({
    resolver: zodResolver(creatorApplicationSchema),
    defaultValues: {
      full_name: "",
      creator_name: "",
      email: "",
      phone: "",
      youtube_url: "",
      instagram_url: "",
      tiktok_url: "",
      content_category: "Gaming",
      audience_size: "",
      introduction: "",
      media_kit_url: "",
      website_hp: "",
    },
  });

  const onSubmit = async (data: CreatorApplicationInput) => {
    setStatus("idle");
    setServerMessage("");

    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value ?? "");
      });
      if (selectedFile) {
        formData.append("media_kit", selectedFile);
      }

      const res = await fetch("/api/creator-applications", {
        method: "POST",
        body: formData,
      });

      const json = await res.json();
      if (!res.ok) {
        setStatus("error");
        setServerMessage(
          json.error || "Could not submit application. Please try again."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        json.message || "Application received! We will review it shortly."
      );
      setSelectedFile(null);
      reset();
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error. Please check your connection and try again."
      );
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-[#07152F]">
          Application Submitted
        </h3>
        <p className="text-sm text-[#17243B]/80 max-w-md mx-auto">
          {serverMessage}
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => setStatus("idle")}
        >
          Submit Another Application
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website_hp")}
      />

      {status === "error" && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <span>{serverMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
            Full Name *
          </label>
          <Input placeholder="Your legal name" {...register("full_name")} />
          {errors.full_name && (
            <p className="text-xs text-red-600">{errors.full_name.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
            Creator / Channel Name *
          </label>
          <Input placeholder="e.g. MR JUNIOR" {...register("creator_name")} />
          {errors.creator_name && (
            <p className="text-xs text-red-600">{errors.creator_name.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
            Email *
          </label>
          <Input type="email" placeholder="creator@email.com" {...register("email")} />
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

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
            YouTube URL
          </label>
          <Input placeholder="https://youtube.com/@..." {...register("youtube_url")} />
          {errors.youtube_url && (
            <p className="text-xs text-red-600">{errors.youtube_url.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
            Instagram URL
          </label>
          <Input placeholder="https://instagram.com/..." {...register("instagram_url")} />
          {errors.instagram_url && (
            <p className="text-xs text-red-600">{errors.instagram_url.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
            TikTok URL
          </label>
          <Input placeholder="https://tiktok.com/@..." {...register("tiktok_url")} />
          {errors.tiktok_url && (
            <p className="text-xs text-red-600">{errors.tiktok_url.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
            Content Category *
          </label>
          <select
            {...register("content_category")}
            className="flex h-11 w-full rounded-xl border border-[#17243B]/15 bg-white px-4 py-2 text-sm text-[#17243B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1746E8]"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.content_category && (
            <p className="text-xs text-red-600">{errors.content_category.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
            Current Audience Size *
          </label>
          <Input placeholder="e.g. 25K YouTube / 40K TikTok" {...register("audience_size")} />
          {errors.audience_size && (
            <p className="text-xs text-red-600">{errors.audience_size.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
          Short Introduction *
        </label>
        <Textarea
          placeholder="Tell us about your content style, community, and what you're looking for with imPACT..."
          {...register("introduction")}
        />
        {errors.introduction && (
          <p className="text-xs text-red-600">{errors.introduction.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
          Portfolio or Media Kit (Optional — PDF, PNG, JPG, max 10MB)
        </label>
        <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-dashed border-[#1746E8]/35 bg-[#EEF4FF]/50 px-5 py-4 text-sm hover:bg-[#EEF4FF] transition-colors">
          <span className="flex items-center gap-3 text-[#17243B]/80">
            <Upload className="h-4 w-4 text-[#1746E8]" />
            {selectedFile ? selectedFile.name : "Choose file to upload..."}
          </span>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#1746E8]">
            Browse
          </span>
          <input
            type="file"
            accept=".pdf,.png,.jpg,.jpeg,.webp"
            className="hidden"
            onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)}
          />
        </label>
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Application...
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            Apply to Join imPACT
          </>
        )}
      </Button>
    </form>
  );
}
