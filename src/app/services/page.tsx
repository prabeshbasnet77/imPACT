import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Users,
  Handshake,
  Clapperboard,
  Sparkles,
} from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getServices } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Creator Management, Brand Partnerships, Content & Production, and Events & Entertainment by imPACT Nepal.",
};

export const revalidate = 60;

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Users,
  Handshake,
  Clapperboard,
  Sparkles,
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <PublicShell>
      <section className="bg-white pt-16 pb-16 lg:pt-24 lg:pb-20 border-b border-[#17243B]/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <Badge>Our Services</Badge>
            <h1 className="font-heading text-4xl font-bold text-[#07152F] sm:text-5xl lg:text-6xl leading-[1.08]">
              Practical Support Across the Entire Creator Ecosystem.
            </h1>
            <p className="text-lg text-[#17243B]/80">
              From dedicated talent management to multi-creator brand campaigns
              and original entertainment formats, we execute with clarity.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {services.map((service, idx) => {
            const Icon =
              (service.icon_name && ICON_MAP[service.icon_name]) || Sparkles;
            const isDark = idx % 2 === 1;

            return (
              <div
                key={service.id}
                id={service.slug}
                className={cn(
                  "scroll-mt-24 rounded-[2rem] p-8 sm:p-12 lg:p-14 border",
                  isDark
                    ? "bg-[#07152F] text-white border-[#07152F]"
                    : "bg-[#EEF4FF]/50 text-[#07152F] border-[#17243B]/10"
                )}
              >
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "flex h-12 w-12 items-center justify-center rounded-2xl",
                          isDark
                            ? "bg-[#1746E8] text-white"
                            : "bg-white text-[#1746E8] shadow-xs"
                        )}
                      >
                        <Icon className="h-6 w-6" />
                      </span>
                      <span
                        className={cn(
                          "font-heading text-sm font-bold",
                          isDark ? "text-[#58D8FF]" : "text-[#1746E8]"
                        )}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <h2 className="font-heading text-3xl font-bold sm:text-4xl">
                      {service.title}
                    </h2>
                    <p
                      className={cn(
                        "text-base leading-relaxed sm:text-lg",
                        isDark ? "text-white/80" : "text-[#17243B]/80"
                      )}
                    >
                      {service.full_description}
                    </p>

                    <div className="pt-2">
                      <Link
                        href={
                          service.slug === "creator-management"
                            ? "/for-creators"
                            : "/for-brands"
                        }
                        className={cn(
                          buttonVariants({
                            variant: isDark ? "cyan" : "primary",
                            size: "lg",
                          })
                        )}
                      >
                        {service.slug === "creator-management"
                          ? "Apply as a Creator"
                          : "Start a Partnership"}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div
                      className={cn(
                        "rounded-3xl p-7",
                        isDark
                          ? "bg-white/5 border border-white/10"
                          : "bg-white border border-[#17243B]/10"
                      )}
                    >
                      <h3
                        className={cn(
                          "font-heading text-sm font-semibold uppercase tracking-wider",
                          isDark ? "text-[#58D8FF]" : "text-[#1746E8]"
                        )}
                      >
                        Key Deliverables
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <CheckCircle2
                              className={cn(
                                "h-5 w-5 shrink-0 mt-0.5",
                                isDark ? "text-[#58D8FF]" : "text-[#1746E8]"
                              )}
                            />
                            <span
                              className={cn(
                                "text-sm font-medium",
                                isDark ? "text-white/90" : "text-[#17243B]"
                              )}
                            >
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </PublicShell>
  );
}
