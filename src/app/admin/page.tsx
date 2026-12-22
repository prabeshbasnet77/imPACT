import Link from "next/link";
import { Users, Inbox, FileCheck, Globe, ArrowRight } from "lucide-react";
import { requireAdminSession } from "@/lib/admin-auth";
import { createClient } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/admin-shell";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export default async function AdminOverviewPage() {
  const session = await requireAdminSession();
  const supabase = await createClient();

  let totalCreators = 0;
  let pendingApps = 0;
  let totalInquiries = 0;
  let servicesCount = 0;
  let recentInquiries: Array<{
    id: string;
    company_name: string;
    contact_name: string;
    inquiry_type: string;
    status: string;
    created_at: string;
  }> = [];

  if (supabase) {
    const [
      creatorsRes,
      pendingRes,
      inquiriesRes,
      servicesRes,
      recentRes,
    ] = await Promise.all([
      supabase.from("creators").select("id", { count: "exact", head: true }),
      supabase
        .from("creator_applications")
        .select("id", { count: "exact", head: true })
        .eq("status", "pending"),
      supabase
        .from("brand_inquiries")
        .select("id", { count: "exact", head: true }),
      supabase.from("services").select("id", { count: "exact", head: true }),
      supabase
        .from("brand_inquiries")
        .select("id, company_name, contact_name, inquiry_type, status, created_at")
        .order("created_at", { ascending: false })
        .limit(5),
    ]);

    totalCreators = creatorsRes.count ?? 0;
    pendingApps = pendingRes.count ?? 0;
    totalInquiries = inquiriesRes.count ?? 0;
    servicesCount = servicesRes.count ?? 0;
    recentInquiries = recentRes.data ?? [];
  }

  return (
    <AdminShell session={session}>
      <div className="space-y-8 max-w-6xl">
        <div>
          <h1 className="font-heading text-3xl font-bold text-[#07152F]">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-[#17243B]/70">
            Manage imPACT creators, brand partnerships, applications, and site
            content.
          </p>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Total Creators",
              value: totalCreators,
              icon: Users,
              href: "/admin/creators",
            },
            {
              label: "Pending Applications",
              value: pendingApps,
              icon: FileCheck,
              href: "/admin/inquiries",
            },
            {
              label: "Brand Inquiries",
              value: totalInquiries,
              icon: Inbox,
              href: "/admin/inquiries",
            },
            {
              label: "Published Services",
              value: servicesCount,
              icon: Globe,
              href: "/admin/content",
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <Link
                key={stat.label}
                href={stat.href}
                className="rounded-2xl border border-[#17243B]/10 bg-white p-6 hover:border-[#1746E8] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/60">
                    {stat.label}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#1746E8]">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 font-heading text-3xl font-bold text-[#07152F]">
                  {stat.value}
                </p>
              </Link>
            );
          })}
        </div>

        {/* Recent Enquiries */}
        <div className="rounded-3xl border border-[#17243B]/10 bg-white p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-xl font-bold text-[#07152F]">
              Recent Enquiries
            </h2>
            <Link
              href="/admin/inquiries"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1746E8] hover:underline"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recentInquiries.length === 0 ? (
            <p className="text-sm text-[#17243B]/60 py-8 text-center">
              No inquiries received yet.
            </p>
          ) : (
            <div className="divide-y divide-[#17243B]/10">
              {recentInquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-4"
                >
                  <div>
                    <p className="font-semibold text-sm text-[#07152F]">
                      {inq.company_name}{" "}
                      <span className="font-normal text-[#17243B]/65">
                        — {inq.contact_name}
                      </span>
                    </p>
                    <p className="text-xs text-[#17243B]/55 mt-0.5">
                      {formatDate(inq.created_at)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="capitalize">
                      {inq.inquiry_type}
                    </Badge>
                    <Badge variant="default" className="capitalize">
                      {inq.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
