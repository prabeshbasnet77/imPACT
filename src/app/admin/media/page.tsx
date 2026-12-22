import { requireAdminSession } from "@/lib/admin-auth";
import { createClient } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/admin-shell";
import { MediaManager } from "@/components/admin/media-manager";
import type { MediaAsset } from "@/types/database";

export default async function AdminMediaPage() {
  const session = await requireAdminSession();
  const supabase = await createClient();

  let assets: MediaAsset[] = [];
  if (supabase) {
    const { data } = await supabase
      .from("media")
      .select("*")
      .order("created_at", { ascending: false });
    assets = (data ?? []) as MediaAsset[];
  }

  return (
    <AdminShell session={session}>
      <MediaManager initialMedia={assets} />
    </AdminShell>
  );
}
