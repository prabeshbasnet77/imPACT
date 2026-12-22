import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { UserRole } from "@/types/database";

export interface AdminSession {
  userId: string;
  email: string;
  fullName: string | null;
  role: UserRole;
}

export async function requireAdminSession(): Promise<AdminSession> {
  const supabase = await createClient();
  if (!supabase) {
    redirect("/admin/login?error=unconfigured");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: profile } = await supabase
    .from("users")
    .select("role, full_name, email")
    .eq("id", user.id)
    .single();

  if (!profile || !["admin", "editor"].includes(profile.role)) {
    redirect("/admin/login?error=unauthorized");
  }

  return {
    userId: user.id,
    email: profile.email || user.email || "",
    fullName: profile.full_name ?? null,
    role: profile.role as UserRole,
  };
}
