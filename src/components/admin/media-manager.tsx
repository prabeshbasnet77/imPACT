"use client";

import { useState } from "react";
import Image from "next/image";
import { Upload, Copy, Check, Trash2, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import type { MediaAsset } from "@/types/database";

export function MediaManager({
  initialMedia,
}: {
  initialMedia: MediaAsset[];
}) {
  const [assets, setAssets] = useState<MediaAsset[]>(initialMedia);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const supabase = createClient();
    if (!supabase) return;

    setUploading(true);
    setError("");

    for (const file of Array.from(files)) {
      const ext = file.name.split(".").pop() || "png";
      const storagePath = `assets/${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 7)}.${ext}`;

      const { error: uploadErr } = await supabase.storage
        .from("media")
        .upload(storagePath, file, { upsert: false });

      if (uploadErr) {
        setError(uploadErr.message);
        continue;
      }

      const { data: urlData } = supabase.storage
        .from("media")
        .getPublicUrl(storagePath);

      const { data: inserted } = await supabase
        .from("media")
        .insert([
          {
            file_name: file.name,
            storage_path: storagePath,
            public_url: urlData.publicUrl,
            mime_type: file.type,
            size_bytes: file.size,
            bucket: "media",
          },
        ])
        .select("*")
        .single();

      if (inserted) {
        setAssets((prev) => [inserted as MediaAsset, ...prev]);
      }
    }

    setUploading(false);
  };

  const handleDelete = async (asset: MediaAsset) => {
    if (!confirm(`Delete "${asset.file_name}"?`)) return;
    const supabase = createClient();
    if (!supabase) return;
    await supabase.storage.from(asset.bucket).remove([asset.storage_path]);
    await supabase.from("media").delete().eq("id", asset.id);
    setAssets((prev) => prev.filter((a) => a.id !== asset.id));
  };

  const copyUrl = (asset: MediaAsset) => {
    navigator.clipboard.writeText(asset.public_url);
    setCopiedId(asset.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold text-[#07152F]">
            Media Library
          </h1>
          <p className="mt-1 text-sm text-[#17243B]/70">
            Upload and manage creator photographs and website assets.
          </p>
        </div>

        <label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#1746E8] px-6 text-sm font-semibold text-white hover:bg-[#1238BD] transition-colors">
          {uploading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Upload className="h-4 w-4" />
          )}
          {uploading ? "Uploading..." : "Upload Assets"}
          <input
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={(e) => handleUpload(e.target.files)}
          />
        </label>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {assets.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#17243B]/20 bg-white p-16 text-center text-sm text-[#17243B]/60">
          No media assets uploaded yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {assets.map((asset) => (
            <div
              key={asset.id}
              className="overflow-hidden rounded-2xl border border-[#17243B]/10 bg-white"
            >
              <div className="relative aspect-square bg-[#EEF4FF]">
                <Image
                  src={asset.public_url}
                  alt={asset.alt_text || asset.file_name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4 space-y-3">
                <p className="truncate text-xs font-semibold text-[#07152F]">
                  {asset.file_name}
                </p>
                <div className="flex items-center justify-between gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => copyUrl(asset)}
                    className="flex-1"
                  >
                    {copiedId === asset.id ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy URL
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="text-red-600 hover:bg-red-50"
                    onClick={() => handleDelete(asset)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
