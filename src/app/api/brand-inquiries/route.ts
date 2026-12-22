import { NextRequest, NextResponse } from "next/server";
import { brandInquirySchema } from "@/lib/validations";
import { checkRateLimit } from "@/lib/rate-limit";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "anonymous";

    const { allowed } = checkRateLimit(`brand-inquiry:${ip}`, 8, 60_000);
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot check
    if (body?.website_hp) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const parsed = brandInquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check the form fields and try again.",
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

    const payload: Record<string, unknown> = { ...parsed.data };
    delete payload.website_hp;
    const { error } = await supabase.from("brand_inquiries").insert([payload]);

    if (error) {
      return NextResponse.json(
        { error: "Could not save your inquiry. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you! Your inquiry has been received by the imPACT team.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
