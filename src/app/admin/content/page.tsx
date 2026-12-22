import { requireAdminSession } from "@/lib/admin-auth";
import { AdminShell } from "@/components/admin/admin-shell";
import { ContentManager } from "@/components/admin/content-manager";
import { getServices, getWebsiteSettings } from "@/lib/data";

export default async function AdminContentPage() {
  const session = await requireAdminSession();
  const [settings, services] = await Promise.all([
    getWebsiteSettings(),
    getServices(),
  ]);

  return (
    <AdminShell session={session}>
      <ContentManager initialSettings={settings} initialServices={services} />
    </AdminShell>
  );
}
