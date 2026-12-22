import { NextRequest, NextResponse } from "next/server";
import { creatorApplicationSchema } from "@/lib/validations";
import { checkRateLimit } from "@/lib/rate-limit";
import { createClient } from "@/lib/supabase/server";

const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
]);
const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10MB

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "anonymous";

    const { allowed } = checkRateLimit(`creator-app:${ip}`, 6, 60_000);
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const formData = await request.formData();

    // Honeypot check
    const hp = formData.get("website_hp");
    if (typeof hp === "string" && hp.length > 0) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const raw = {
      full_name: String(formData.get("full_name") ?? ""),
      creator_name: String(formData.get("creator_name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      youtube_url: String(formData.get("youtube_url") ?? ""),
      instagram_url: String(formData.get("instagram_url") ?? ""),
      tiktok_url: String(formData.get("tiktok_url") ?? ""),
      content_category: String(formData.get("content_category") ?? ""),
      audience_size: String(formData.get("audience_size") ?? ""),
      introduction: String(formData.get("introduction") ?? ""),
      media_kit_url: "",
      website_hp: "",
    };

    const parsed = creatorApplicationSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check the required fields and try again.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    if (!supabase) {
      return NextResponse.json(
        {
          error:
            "Database is not configured yet. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
        },
        { status: 503 }
      );
    }

    let mediaKitUrl = "";
    const file = formData.get("media_kit");

    if (file && file instanceof File && file.size > 0) {
      if (!ALLOWED_MIME_TYPES.has(file.type)) {
        return NextResponse.json(
          { error: "Media kit must be a PDF, PNG, JPG, or WebP file." },
          { status: 400 }
        );
      }
      if (file.size > MAX_FILE_BYTES) {
        return NextResponse.json(
          { error: "Media kit file must be smaller than 10MB." },
          { status: 400 }
        );
      }

      const ext = file.name.split(".").pop() || "pdf";
      const filePath = `kits/${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}.${ext}`;

      const arrayBuffer = await file.arrayBuffer();
      const { error: uploadError } = await supabase.storage
        .from("applications")
        .upload(filePath, arrayBuffer, {
          contentType: file.type,
          upsert: false,
        });

      if (uploadError) {
        return NextResponse.json(
          { error: "Failed to upload media kit. Please try again." },
          { status: 500 }
        );
      }

      mediaKitUrl = filePath;
    }

    const payload: Record<string, unknown> = { ...parsed.data };
    delete payload.website_hp;
    const { error: insertError } = await supabase
      .from("creator_applications")
      .insert([{ ...payload, media_kit_url: mediaKitUrl || null }]);

    if (insertError) {
      return NextResponse.json(
        { error: "Could not submit your application. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Application received! Our talent team will review your profile and reach out.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request submission." },
      { status: 400 }
    );
  }
}
