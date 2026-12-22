import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink, Handshake } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { SocialIcon } from "@/components/creators/social-icon";
import { getCreatorBySlug } from "@/lib/data";
import { cn } from "@/lib/utils";

interface CreatorProfilePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CreatorProfilePageProps): Promise<Metadata> {
  const { slug } = await params;
  const creator = await getCreatorBySlug(slug);
  if (!creator) {
    return { title: "Creator Not Found" };
  }
  return {
    title: creator.name,
    description: creator.bio,
  };
}

export default async function CreatorProfilePage({
  params,
}: CreatorProfilePageProps) {
  const { slug } = await params;
  const creator = await getCreatorBySlug(slug);

  if (!creator) {
    notFound();
  }

  const initials = creator.name
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const coverImage = creator.cover_image_url || creator.profile_image_url;
  const primarySocial = creator.social_links?.[0] ?? null;

  return (
    <PublicShell>
      {/* Cover Banner */}
      <section className="relative h-72 w-full overflow-hidden bg-[#07152F] sm:h-88 lg:h-[26rem]">
        {coverImage ? (
          <Image
            src={coverImage}
            alt={`${creator.name} background`}
            fill
            priority
            className="object-cover object-center opacity-55 scale-105 blur-[1px]"
          />
        ) : null}

        <div className="absolute inset-0 bg-gradient-to-br from-[#07152F]/90 via-[#0E2452]/75 to-[#1746E8]/70" />
        <div className="pointer-events-none absolute inset-0 bg-dot-pattern-light opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07152F] via-[#07152F]/35 to-transparent" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href="/creators"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xs hover:bg-white/20 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Creators
          </Link>
        </div>
      </section>

      {/* Profile Content */}
      <section className="bg-white pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="-mt-24 relative z-20 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
              {/* Avatar */}
              <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-3xl border-4 border-white bg-[#07152F] shadow-2xl sm:h-48 sm:w-48">
                {creator.profile_image_url ? (
                  <Image
                    src={creator.profile_image_url}
                    alt={creator.name}
                    fill
                    priority
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#07152F] to-[#1746E8] text-white">
                    <span className="font-heading text-4xl font-bold">
                      {initials}
                    </span>
                  </div>
                )}
              </div>

              {/* Name & Categories */}
              <div className="space-y-3 pb-2">
                <div className="flex flex-wrap items-center gap-2">
                  {creator.categories?.map((cat) => (
                    <Badge key={cat.id} variant="default">
                      {cat.name}
                    </Badge>
                  ))}
                  {!creator.categories?.length && creator.short_tagline && (
                    <Badge variant="default">{creator.short_tagline}</Badge>
                  )}
                </div>
                <h1 className="font-heading text-3xl font-bold text-[#07152F] sm:text-5xl">
                  {creator.name}
                </h1>
              </div>
            </div>

            {/* Profile Visit & Partnership Inquiry CTAs */}
            <div className="flex flex-wrap items-center gap-3 pb-2">
              {primarySocial && (
                <a
                  href={primarySocial.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "gap-2 border-[#1746E8]/30 text-[#1746E8] hover:bg-[#EEF4FF]"
                  )}
                >
                  <ExternalLink className="h-4 w-4" />
                  Visit {primarySocial.label || "Profile"}
                </a>
              )}
              <Link
                href={`/for-brands?creator=${encodeURIComponent(creator.slug)}`}
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "gap-2"
                )}
              >
                <Handshake className="h-4 w-4" />
                Partner With {creator.name}
              </Link>
            </div>
          </div>

          {/* Bio & Social Links Grid */}
          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-6">
              <div className="rounded-3xl border border-[#17243B]/10 bg-gradient-to-br from-white to-[#EEF4FF]/35 p-8 shadow-2xs">
                <h2 className="font-heading text-xl font-bold text-[#07152F]">
                  About {creator.name}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#17243B]/80 whitespace-pre-line">
                  {creator.bio}
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-3xl border border-[#17243B]/10 bg-[#EEF4FF]/60 p-7">
                <h2 className="font-heading text-lg font-bold text-[#07152F]">
                  Visit Official Channels
                </h2>
                {creator.social_links && creator.social_links.length > 0 ? (
                  <div className="mt-4 space-y-3">
                    {creator.social_links.map((social) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-2xl bg-white px-4 py-3.5 text-sm font-semibold text-[#07152F] border border-[#17243B]/10 hover:border-[#1746E8] hover:text-[#1746E8] transition-colors"
                      >
                        <span className="flex items-center gap-3 capitalize">
                          <SocialIcon platform={social.platform} />
                          {social.label || social.platform}
                        </span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-[#17243B]/65">
                    Official social links for {creator.name} are managed
                    through imPACT. Reach out for campaign media kits.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
