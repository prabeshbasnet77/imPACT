import { requireAdminSession } from "@/lib/admin-auth";
import { createClient } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/admin-shell";
import { InquiriesManager } from "@/components/admin/inquiries-manager";
import type { BrandInquiry, CreatorApplication } from "@/types/database";

export default async function AdminInquiriesPage() {
  const session = await requireAdminSession();
  const supabase = await createClient();

  let brandInquiries: BrandInquiry[] = [];
  let creatorApps: CreatorApplication[] = [];

  if (supabase) {
    const [brandsRes, appsRes] = await Promise.all([
      supabase
        .from("brand_inquiries")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase
        .from("creator_applications")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);

    brandInquiries = (brandsRes.data ?? []) as BrandInquiry[];
    creatorApps = (appsRes.data ?? []) as CreatorApplication[];
  }

  return (
    <AdminShell session={session}>
      <InquiriesManager
        initialBrandInquiries={brandInquiries}
        initialCreatorApps={creatorApps}
      />
    </AdminShell>
  );
}
