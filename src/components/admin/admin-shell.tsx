"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Inbox,
  FileEdit,
  Image as ImageIcon,
  ExternalLink,
  LogOut,
} from "lucide-react";
import { ImpactLogo } from "@/components/brand/impact-logo";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import type { AdminSession } from "@/lib/admin-auth";

const ADMIN_NAV = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Creators", href: "/admin/creators", icon: Users },
  { label: "Inquiries", href: "/admin/inquiries", icon: Inbox },
  { label: "Content & Services", href: "/admin/content", icon: FileEdit },
  { label: "Media Library", href: "/admin/media", icon: ImageIcon },
];

export function AdminShell({
  session,
  children,
}: {
  session: AdminSession;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen bg-[#EEF4FF]/40">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-[#17243B]/10 bg-[#07152F] p-6 text-white lg:flex">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <ImpactLogo variant="light" href="/admin" />
          </div>

          <nav className="space-y-1.5" aria-label="Admin Navigation">
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-[#1746E8] text-white"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-4 border-t border-white/10 pt-5">
          <div className="text-xs">
            <p className="font-semibold text-white truncate">
              {session.fullName || session.email}
            </p>
            <p className="text-[#58D8FF] uppercase tracking-wider text-[10px] mt-0.5">
              {session.role}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-xs font-medium text-white hover:bg-white/15 transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Public Site
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-white/70 hover:bg-red-500/20 hover:text-red-200 transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Mobile Top Bar */}
        <header className="flex items-center justify-between border-b border-[#17243B]/10 bg-white px-4 py-3 lg:hidden">
          <ImpactLogo href="/admin" />
          <div className="flex items-center gap-2 overflow-x-auto">
            {ADMIN_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap",
                  pathname === item.href
                    ? "bg-[#1746E8] text-white"
                    : "bg-[#EEF4FF] text-[#17243B]"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
