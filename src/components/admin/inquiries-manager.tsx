"use client";

import { useMemo, useState } from "react";
import { Search, FileText, Save, Check } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn, formatDate } from "@/lib/utils";
import type { BrandInquiry, CreatorApplication } from "@/types/database";

interface InquiriesManagerProps {
  initialBrandInquiries: BrandInquiry[];
  initialCreatorApps: CreatorApplication[];
}

export function InquiriesManager({
  initialBrandInquiries,
  initialCreatorApps,
}: InquiriesManagerProps) {
  const [tab, setTab] = useState<"brands" | "creators">("brands");
  const [brandInquiries, setBrandInquiries] = useState(initialBrandInquiries);
  const [creatorApps, setCreatorApps] = useState(initialCreatorApps);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [savedId, setSavedId] = useState<string | null>(null);

  const filteredBrands = useMemo(() => {
    const q = search.trim().toLowerCase();
    return brandInquiries.filter((item) => {
      const matchesQuery =
        !q ||
        item.company_name.toLowerCase().includes(q) ||
        item.contact_name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [brandInquiries, search, statusFilter]);

  const filteredApps = useMemo(() => {
    const q = search.trim().toLowerCase();
    return creatorApps.filter((item) => {
      const matchesQuery =
        !q ||
        item.creator_name.toLowerCase().includes(q) ||
        item.full_name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [creatorApps, search, statusFilter]);

  const updateBrand = async (
    id: string,
    patch: Partial<Pick<BrandInquiry, "status" | "internal_notes">>
  ) => {
    const supabase = createClient();
    if (!supabase) return;
    await supabase.from("brand_inquiries").update(patch).eq("id", id);
    setBrandInquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
    setSavedId(id);
    setTimeout(() => setSavedId(null), 1500);
  };

  const updateApp = async (
    id: string,
    patch: Partial<Pick<CreatorApplication, "status" | "internal_notes">>
  ) => {
    const supabase = createClient();
    if (!supabase) return;
    await supabase.from("creator_applications").update(patch).eq("id", id);
    setCreatorApps((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
    setSavedId(id);
    setTimeout(() => setSavedId(null), 1500);
  };

  const openMediaKit = async (path: string) => {
    const supabase = createClient();
    if (!supabase) return;
    const { data } = await supabase.storage
      .from("applications")
      .createSignedUrl(path, 120);
    if (data?.signedUrl) {
      window.open(data.signedUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="font-heading text-3xl font-bold text-[#07152F]">
          Inquiry &amp; Application Management
        </h1>
        <p className="mt-1 text-sm text-[#17243B]/70">
          Review brand partnership inquiries, creator applications, update
          statuses, and save internal notes.
        </p>
      </div>

      {/* Tabs & Filters */}
      <div className="flex flex-col gap-4 rounded-3xl border border-[#17243B]/10 bg-white p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setTab("brands");
              setStatusFilter("all");
            }}
            className={cn(
              "rounded-full px-4 py-2 text-xs font-semibold cursor-pointer",
              tab === "brands"
                ? "bg-[#1746E8] text-white"
                : "bg-[#EEF4FF] text-[#17243B]"
            )}
          >
            Brand &amp; General Inquiries ({brandInquiries.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("creators");
              setStatusFilter("all");
            }}
            className={cn(
              "rounded-full px-4 py-2 text-xs font-semibold cursor-pointer",
              tab === "creators"
                ? "bg-[#1746E8] text-white"
                : "bg-[#EEF4FF] text-[#17243B]"
            )}
          >
            Creator Applications ({creatorApps.length})
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#17243B]/45" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name or email..."
              className="pl-10 h-10"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-xl border border-[#17243B]/15 bg-white px-3 text-xs font-semibold"
          >
            <option value="all">All Statuses</option>
            {tab === "brands" ? (
              <>
                <option value="new">New</option>
                <option value="reviewing">Reviewing</option>
                <option value="contacted">Contacted</option>
                <option value="closed">Closed</option>
              </>
            ) : (
              <>
                <option value="pending">Pending</option>
                <option value="reviewing">Reviewing</option>
                <option value="approved">Approved</option>
                <option value="declined">Declined</option>
              </>
            )}
          </select>
        </div>
      </div>

      {/* Brand Inquiries List */}
      {tab === "brands" && (
        <div className="space-y-4">
          {filteredBrands.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#17243B]/20 bg-white p-12 text-center text-sm text-[#17243B]/60">
              No matching brand inquiries.
            </div>
          ) : (
            filteredBrands.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl border border-[#17243B]/10 bg-white p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading text-lg font-bold text-[#07152F]">
                        {item.company_name}
                      </h3>
                      <Badge variant="outline" className="capitalize">
                        {item.inquiry_type}
                      </Badge>
                      {item.preferred_creator_slug && (
                        <Badge variant="default">
                          Creator: {item.preferred_creator_slug}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-[#17243B]/75 mt-1">
                      {item.contact_name} • {item.email} • {item.phone}
                    </p>
                    <p className="text-xs text-[#17243B]/50 mt-0.5">
                      Submitted {formatDate(item.created_at)}
                    </p>
                  </div>

                  <select
                    value={item.status}
                    onChange={(e) =>
                      updateBrand(item.id, {
                        status: e.target.value as BrandInquiry["status"],
                      })
                    }
                    className="h-9 rounded-xl border border-[#17243B]/15 bg-[#EEF4FF]/50 px-3 text-xs font-semibold capitalize"
                  >
                    <option value="new">New</option>
                    <option value="reviewing">Reviewing</option>
                    <option value="contacted">Contacted</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-[#EEF4FF]/40 rounded-2xl p-4">
                  <div>
                    <span className="font-semibold text-[#17243B]/60">Industry:</span>{" "}
                    {item.industry || "—"}
                  </div>
                  <div>
                    <span className="font-semibold text-[#17243B]/60">Budget:</span>{" "}
                    {item.expected_budget || "—"}
                  </div>
                  <div>
                    <span className="font-semibold text-[#17243B]/60">Objective:</span>{" "}
                    {item.campaign_objective || "—"}
                  </div>
                </div>

                {(item.collaboration_requirements || item.message) && (
                  <p className="text-sm text-[#17243B]/80 whitespace-pre-line">
                    {item.collaboration_requirements || item.message}
                  </p>
                )}

                <div className="pt-2 border-t border-[#17243B]/10 space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/60">
                    Internal Notes
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Textarea
                      className="min-h-[70px]"
                      defaultValue={item.internal_notes || ""}
                      id={`notes-${item.id}`}
                      placeholder="Add internal follow-up notes..."
                    />
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => {
                        const el = document.getElementById(
                          `notes-${item.id}`
                        ) as HTMLTextAreaElement | null;
                        updateBrand(item.id, {
                          internal_notes: el?.value ?? "",
                        });
                      }}
                    >
                      {savedId === item.id ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Save className="h-4 w-4" />
                      )}
                      Save
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Creator Applications List */}
      {tab === "creators" && (
        <div className="space-y-4">
          {filteredApps.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#17243B]/20 bg-white p-12 text-center text-sm text-[#17243B]/60">
              No matching creator applications.
            </div>
          ) : (
            filteredApps.map((app) => (
              <div
                key={app.id}
                className="rounded-3xl border border-[#17243B]/10 bg-white p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading text-lg font-bold text-[#07152F]">
                        {app.creator_name}
                      </h3>
                      <Badge>{app.content_category}</Badge>
                      <Badge variant="outline">{app.audience_size}</Badge>
                    </div>
                    <p className="text-sm text-[#17243B]/75 mt-1">
                      {app.full_name} • {app.email} • {app.phone}
                    </p>
                    <p className="text-xs text-[#17243B]/50 mt-0.5">
                      Applied {formatDate(app.created_at)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {app.media_kit_url && (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => openMediaKit(app.media_kit_url!)}
                      >
                        <FileText className="h-3.5 w-3.5" />
                        Media Kit
                      </Button>
                    )}
                    <select
                      value={app.status}
                      onChange={(e) =>
                        updateApp(app.id, {
                          status: e.target.value as CreatorApplication["status"],
                        })
                      }
                      className="h-9 rounded-xl border border-[#17243B]/15 bg-[#EEF4FF]/50 px-3 text-xs font-semibold capitalize"
                    >
                      <option value="pending">Pending</option>
                      <option value="reviewing">Reviewing</option>
                      <option value="approved">Approved</option>
                      <option value="declined">Declined</option>
                    </select>
                  </div>
                </div>

                <p className="text-sm text-[#17243B]/80">{app.introduction}</p>

                <div className="flex flex-wrap gap-3 text-xs text-[#1746E8]">
                  {app.youtube_url && (
                    <a href={app.youtube_url} target="_blank" rel="noreferrer" className="underline">
                      YouTube
                    </a>
                  )}
                  {app.instagram_url && (
                    <a href={app.instagram_url} target="_blank" rel="noreferrer" className="underline">
                      Instagram
                    </a>
                  )}
                  {app.tiktok_url && (
                    <a href={app.tiktok_url} target="_blank" rel="noreferrer" className="underline">
                      TikTok
                    </a>
                  )}
                </div>

                <div className="pt-2 border-t border-[#17243B]/10 space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/60">
                    Internal Notes
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Textarea
                      className="min-h-[70px]"
                      defaultValue={app.internal_notes || ""}
                      id={`app-notes-${app.id}`}
                      placeholder="Add review notes..."
                    />
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => {
                        const el = document.getElementById(
                          `app-notes-${app.id}`
                        ) as HTMLTextAreaElement | null;
                        updateApp(app.id, { internal_notes: el?.value ?? "" });
                      }}
                    >
                      {savedId === app.id ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Save className="h-4 w-4" />
                      )}
                      Save
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
