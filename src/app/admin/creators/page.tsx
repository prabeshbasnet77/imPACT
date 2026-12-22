import { requireAdminSession } from "@/lib/admin-auth";
import { createClient } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/admin-shell";
import { CreatorsManager } from "@/components/admin/creators-manager";
import type { Creator, CreatorCategory } from "@/types/database";

export default async function AdminCreatorsPage() {
  const session = await requireAdminSession();
  const supabase = await createClient();

  let creators: Creator[] = [];
  let categories: CreatorCategory[] = [];

  if (supabase) {
    const [creatorsRes, categoriesRes] = await Promise.all([
      supabase
        .from("creators")
        .select(
          `*, creator_category_links(creator_categories(*)), creator_social_links(*)`
        )
        .order("sort_order", { ascending: true }),
      supabase
        .from("creator_categories")
        .select("*")
        .order("sort_order", { ascending: true }),
    ]);

    creators = (creatorsRes.data ?? []).map((row) => ({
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
    })) as Creator[];

    categories = categoriesRes.data ?? [];
  }

  return (
    <AdminShell session={session}>
      <CreatorsManager initialCreators={creators} categories={categories} />
    </AdminShell>
  );
}
