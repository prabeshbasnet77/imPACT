"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Plus,
  Pencil,
  Trash2,
  Star,
  Upload,
  Loader2,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { slugify } from "@/lib/utils";
import type { Creator, CreatorCategory, SocialPlatform } from "@/types/database";

interface CreatorsManagerProps {
  initialCreators: Creator[];
  categories: CreatorCategory[];
}

interface SocialDraft {
  platform: SocialPlatform;
  url: string;
  label: string;
}

const PLATFORMS: SocialPlatform[] = [
  "youtube",
  "instagram",
  "tiktok",
  "twitch",
  "facebook",
  "x",
  "discord",
  "other",
];

export function CreatorsManager({
  initialCreators,
  categories,
}: CreatorsManagerProps) {
  const [creators, setCreators] = useState<Creator[]>(initialCreators);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Form state
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [bio, setBio] = useState("");
  const [shortTagline, setShortTagline] = useState("");
  const [profileImageUrl, setProfileImageUrl] = useState("");
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);
  const [isPublished, setIsPublished] = useState(true);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);
  const [socialDrafts, setSocialDrafts] = useState<SocialDraft[]>([]);
  const [uploadingField, setUploadingField] = useState<"profile" | "cover" | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setSlug("");
    setBio("");
    setShortTagline("");
    setProfileImageUrl("");
    setCoverImageUrl("");
    setIsFeatured(false);
    setIsPublished(true);
    setSelectedCategoryIds([]);
    setSocialDrafts([]);
    setError("");
  };

  const openCreate = () => {
    resetForm();
    setShowForm(true);
  };

  const openEdit = (c: Creator) => {
    setEditingId(c.id);
    setName(c.name);
    setSlug(c.slug);
    setBio(c.bio);
    setShortTagline(c.short_tagline || "");
    setProfileImageUrl(c.profile_image_url || "");
    setCoverImageUrl(c.cover_image_url || "");
    setIsFeatured(c.is_featured);
    setIsPublished(c.is_published);
    setSelectedCategoryIds(c.categories?.map((cat) => cat.id) ?? []);
    setSocialDrafts(
      c.social_links?.map((s) => ({
        platform: s.platform,
        url: s.url,
        label: s.label || "",
      })) ?? []
    );
    setError("");
    setShowForm(true);
  };

  const handleImageUpload = async (
    file: File,
    field: "profile" | "cover"
  ) => {
    const supabase = createClient();
    if (!supabase) return;
    setUploadingField(field);

    const ext = file.name.split(".").pop() || "jpg";
    const path = `${field}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("creators")
      .upload(path, file, { upsert: true });

    if (uploadError) {
      setError(`Upload failed: ${uploadError.message}`);
      setUploadingField(null);
      return;
    }

    const { data } = supabase.storage.from("creators").getPublicUrl(path);
    if (field === "profile") setProfileImageUrl(data.publicUrl);
    else setCoverImageUrl(data.publicUrl);
    setUploadingField(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return;

    if (!name.trim()) {
      setError("Creator name is required.");
      return;
    }

    setSaving(true);
    setError("");

    const finalSlug = slug.trim() || slugify(name);
    const payload = {
      name: name.trim(),
      slug: finalSlug,
      bio: bio.trim(),
      short_tagline: shortTagline.trim() || null,
      profile_image_url: profileImageUrl.trim() || null,
      cover_image_url: coverImageUrl.trim() || null,
      is_featured: isFeatured,
      is_published: isPublished,
    };

    let creatorId = editingId;

    if (editingId) {
      const { error: updateError } = await supabase
        .from("creators")
        .update(payload)
        .eq("id", editingId);
      if (updateError) {
        setError(updateError.message);
        setSaving(false);
        return;
      }
    } else {
      const { data: inserted, error: insertError } = await supabase
        .from("creators")
        .insert([payload])
        .select("id")
        .single();
      if (insertError || !inserted) {
        setError(insertError?.message || "Failed to create creator.");
        setSaving(false);
        return;
      }
      creatorId = inserted.id;
    }

    if (creatorId) {
      // Sync categories
      await supabase
        .from("creator_category_links")
        .delete()
        .eq("creator_id", creatorId);

      if (selectedCategoryIds.length > 0) {
        await supabase.from("creator_category_links").insert(
          selectedCategoryIds.map((catId) => ({
            creator_id: creatorId!,
            category_id: catId,
          }))
        );
      }

      // Sync social links
      await supabase
        .from("creator_social_links")
        .delete()
        .eq("creator_id", creatorId);

      const validSocials = socialDrafts.filter((s) => s.url.trim().length > 0);
      if (validSocials.length > 0) {
        await supabase.from("creator_social_links").insert(
          validSocials.map((s, idx) => ({
            creator_id: creatorId!,
            platform: s.platform,
            url: s.url.trim(),
            label: s.label.trim() || null,
            sort_order: idx,
          }))
        );
      }

      // Reload creators list
      const { data: refreshed } = await supabase
        .from("creators")
        .select(
          `*, creator_category_links(creator_categories(*)), creator_social_links(*)`
        )
        .order("sort_order", { ascending: true });

      if (refreshed) {
        setCreators(
          refreshed.map((row) => ({
            ...row,
            categories:
              (
                row.creator_category_links as Array<{
                  creator_categories: CreatorCategory;
                }> | null
              )
                ?.map((l) => l.creator_categories)
                .filter(Boolean) ?? [],
            social_links: row.creator_social_links ?? [],
          })) as Creator[]
        );
      }
    }

    setSaving(false);
    setShowForm(false);
    resetForm();
  };

  const handleDelete = async (id: string, creatorName: string) => {
    if (!confirm(`Delete creator "${creatorName}"? This cannot be undone.`)) {
      return;
    }
    const supabase = createClient();
    if (!supabase) return;
    await supabase.from("creators").delete().eq("id", id);
    setCreators((prev) => prev.filter((c) => c.id !== id));
  };

  const toggleFeatured = async (c: Creator) => {
    const supabase = createClient();
    if (!supabase) return;
    const next = !c.is_featured;
    await supabase
      .from("creators")
      .update({ is_featured: next })
      .eq("id", c.id);
    setCreators((prev) =>
      prev.map((item) =>
        item.id === c.id ? { ...item, is_featured: next } : item
      )
    );
  };

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold text-[#07152F]">
            Creator Management
          </h1>
          <p className="mt-1 text-sm text-[#17243B]/70">
            Add, edit, feature, and manage creator profiles and social links.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Add Creator
        </Button>
      </div>

      {/* Modal / Drawer Form */}
      {showForm && (
        <div className="rounded-3xl border border-[#1746E8]/25 bg-white p-6 sm:p-8 shadow-lg space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold text-[#07152F]">
              {editingId ? "Edit Creator" : "Add New Creator"}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-full p-2 hover:bg-[#EEF4FF]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {error && (
            <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
                  Creator Name *
                </label>
                <Input
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (!editingId) setSlug(slugify(e.target.value));
                  }}
                  placeholder="e.g. MR JUNIOR"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
                  URL Slug
                </label>
                <Input
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="mr-junior"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
                Short Tagline
              </label>
              <Input
                value={shortTagline}
                onChange={(e) => setShortTagline(e.target.value)}
                placeholder="e.g. Gaming & Entertainment"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
                Biography
              </label>
              <Textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Creator background and content focus..."
              />
            </div>

            {/* Categories */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
                Categories
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const selected = selectedCategoryIds.includes(cat.id);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() =>
                        setSelectedCategoryIds((prev) =>
                          selected
                            ? prev.filter((id) => id !== cat.id)
                            : [...prev, cat.id]
                        )
                      }
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#1746E8] text-white"
                          : "bg-[#EEF4FF] text-[#17243B]"
                      }`}
                    >
                      {cat.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Images */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
                  Profile Photo
                </label>
                <div className="flex items-center gap-2">
                  <Input
                    value={profileImageUrl}
                    onChange={(e) => setProfileImageUrl(e.target.value)}
                    placeholder="Image URL or upload"
                  />
                  <label className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-[#17243B]/15 bg-[#EEF4FF] px-3 text-xs font-semibold text-[#1746E8]">
                    {uploadingField === "profile" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Upload className="h-4 w-4" />
                    )}
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleImageUpload(f, "profile");
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
                  Cover Photo
                </label>
                <div className="flex items-center gap-2">
                  <Input
                    value={coverImageUrl}
                    onChange={(e) => setCoverImageUrl(e.target.value)}
                    placeholder="Cover URL or upload"
                  />
                  <label className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-[#17243B]/15 bg-[#EEF4FF] px-3 text-xs font-semibold text-[#1746E8]">
                    {uploadingField === "cover" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Upload className="h-4 w-4" />
                    )}
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleImageUpload(f, "cover");
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/75">
                  Social Media Links
                </label>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    setSocialDrafts((prev) => [
                      ...prev,
                      { platform: "youtube", url: "", label: "" },
                    ])
                  }
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Link
                </Button>
              </div>
              {socialDrafts.map((draft, idx) => (
                <div key={idx} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                  <select
                    value={draft.platform}
                    onChange={(e) =>
                      setSocialDrafts((prev) =>
                        prev.map((item, i) =>
                          i === idx
                            ? { ...item, platform: e.target.value as SocialPlatform }
                            : item
                        )
                      )
                    }
                    className="sm:col-span-3 h-11 rounded-xl border border-[#17243B]/15 px-3 text-sm"
                  >
                    {PLATFORMS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                  <Input
                    className="sm:col-span-5"
                    placeholder="https://..."
                    value={draft.url}
                    onChange={(e) =>
                      setSocialDrafts((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, url: e.target.value } : item
                        )
                      )
                    }
                  />
                  <Input
                    className="sm:col-span-3"
                    placeholder="Label (optional)"
                    value={draft.label}
                    onChange={(e) =>
                      setSocialDrafts((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, label: e.target.value } : item
                        )
                      )
                    }
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setSocialDrafts((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="sm:col-span-1 flex items-center justify-center rounded-xl text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Flags */}
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="h-4 w-4 accent-[#1746E8]"
                />
                Feature on Homepage
              </label>
              <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                  className="h-4 w-4 accent-[#1746E8]"
                />
                Published
              </label>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" disabled={saving}>
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                {editingId ? "Save Changes" : "Create Creator"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Creators Table */}
      <div className="rounded-3xl border border-[#17243B]/10 bg-white overflow-hidden">
        <div className="divide-y divide-[#17243B]/10">
          {creators.map((c) => (
            <div
              key={c.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 hover:bg-[#EEF4FF]/30 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-[#07152F] text-white flex items-center justify-center font-heading font-bold">
                  {c.profile_image_url ? (
                    <Image
                      src={c.profile_image_url}
                      alt={c.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    c.name.slice(0, 2).toUpperCase()
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-heading text-base font-bold text-[#07152F]">
                      {c.name}
                    </h3>
                    {c.is_featured && (
                      <Badge variant="default">Featured</Badge>
                    )}
                    {!c.is_published && (
                      <Badge variant="warning">Draft</Badge>
                    )}
                  </div>
                  <p className="text-xs text-[#17243B]/65 mt-0.5">
                    {c.categories?.map((cat) => cat.name).join(" • ") ||
                      c.short_tagline ||
                      "No category"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant={c.is_featured ? "primary" : "outline"}
                  onClick={() => toggleFeatured(c)}
                  title="Toggle Homepage Feature"
                >
                  <Star className="h-3.5 w-3.5" />
                  {c.is_featured ? "Featured" : "Feature"}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => openEdit(c)}
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="text-red-600 hover:bg-red-50 hover:text-red-700"
                  onClick={() => handleDelete(c.id, c.name)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
