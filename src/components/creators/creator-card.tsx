"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SocialIcon } from "@/components/creators/social-icon";
import type { Creator } from "@/types/database";

interface CreatorCardProps {
  creator: Creator;
  index?: number;
}

export function CreatorCard({ creator, index = 0 }: CreatorCardProps) {
  const categoryLabel =
    creator.categories && creator.categories.length > 0
      ? creator.categories.map((c) => c.name).join(" • ")
      : creator.short_tagline || "Creator";

  const initials = creator.name
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#17243B]/10 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1746E8]/40 hover:shadow-xl hover:shadow-[#1746E8]/10"
    >
      {/* Visual Frame */}
      <Link
        href={`/creators/${creator.slug}`}
        className="relative aspect-[4/5] w-full overflow-hidden bg-[#07152F]"
      >
        {creator.profile_image_url ? (
          <Image
            src={creator.profile_image_url}
            alt={creator.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#07152F] via-[#0E2452] to-[#1746E8] p-6 text-white">
            {/* Subtle geometric accent */}
            <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full border border-[#58D8FF]/25" />
            <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-2xl rotate-12 border border-white/10" />
            <span className="relative z-10 font-heading text-5xl font-bold tracking-tight text-white/90">
              {initials}
            </span>
            <span className="relative z-10 mt-2 text-xs uppercase tracking-[0.2em] text-[#58D8FF]">
              imPACT Talent
            </span>
          </div>
        )}

        {/* Top Category Pill */}
        <div className="absolute left-4 top-4 z-10">
          <Badge variant="navy" className="bg-[#07152F]/85 backdrop-blur-xs text-white border border-white/15">
            {categoryLabel}
          </Badge>
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <Link href={`/creators/${creator.slug}`}>
            <h3 className="font-heading text-xl font-bold tracking-tight text-[#07152F] group-hover:text-[#1746E8] transition-colors">
              {creator.name}
            </h3>
          </Link>
          <p className="mt-1.5 text-sm text-[#17243B]/70 line-clamp-2">
            {creator.bio}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#17243B]/10 flex items-center justify-between gap-3">
          {/* Social Icons */}
          <div className="flex items-center gap-2">
            {creator.social_links && creator.social_links.length > 0 ? (
              creator.social_links.slice(0, 4).map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${creator.name} on ${social.platform}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EEF4FF] text-[#1746E8] hover:bg-[#1746E8] hover:text-white transition-colors"
                >
                  <SocialIcon platform={social.platform} className="h-3.5 w-3.5" />
                </a>
              ))
            ) : (
              <span className="text-xs font-medium text-[#17243B]/45">
                Creator Profile
              </span>
            )}
          </div>

          <Link
            href={`/creators/${creator.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#1746E8] hover:text-[#07152F] transition-colors"
          >
            View Profile
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
