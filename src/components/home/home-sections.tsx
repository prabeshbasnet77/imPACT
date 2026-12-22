"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Users,
  Handshake,
  Clapperboard,
  Sparkles,
  CheckCircle2,
  Compass,
  Layers,
  FileCheck2,
  Rocket,
  BarChart3,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CreatorCard } from "@/components/creators/creator-card";
import { ImpactLogo } from "@/components/brand/impact-logo";
import { cn } from "@/lib/utils";
import type { Creator, Service, WebsiteSettingsMap } from "@/types/database";

interface HomeSectionsProps {
  settings: WebsiteSettingsMap;
  services: Service[];
  creators: Creator[];
}

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Users,
  Handshake,
  Clapperboard,
  Sparkles,
};

const CREATOR_CARD_GRADIENTS = [
  "from-[#07152F] via-[#122B61] to-[#1746E8]",
  "from-[#091A3A] via-[#1746E8] to-[#0E6BA8]",
  "from-[#07152F] via-[#1E2F6F] to-[#3A66FF]",
  "from-[#0B1E45] via-[#14378F] to-[#1746E8]",
  "from-[#07152F] via-[#0F2A5C] to-[#2457F5]",
];

const BRAND_FORMATS = [
  "Sponsored integrations",
  "Dedicated videos",
  "Short-form content",
  "Livestream partnerships",
  "Community placements",
  "Multi-creator campaigns",
];

const CREATOR_BENEFITS = [
  "Structured creator management & deal coordination",
  "Relevant brand collaborations aligned with your voice",
  "Campaign planning & deliverable clarity",
  "Creative & production assistance",
  "Collaborative creator networking across Nepal",
];

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover",
    description: "Understand objectives and audiences.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Match",
    description: "Select relevant creators and formats.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Plan",
    description: "Finalize deliverables and terms.",
    icon: FileCheck2,
  },
  {
    number: "04",
    title: "Deliver",
    description: "Coordinate campaigns and launch.",
    icon: Rocket,
  },
  {
    number: "05",
    title: "Review",
    description: "Evaluate outcomes and future opportunities.",
    icon: BarChart3,
  },
];

export function HomeSections({
  settings,
  services,
  creators,
}: HomeSectionsProps) {
  // Ensure JHAPALISH is first if present in the list
  const orderedCreators = [...creators].sort((a, b) => {
    if (a.slug === "jhapalish") return -1;
    if (b.slug === "jhapalish") return 1;
    return a.sort_order - b.sort_order;
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const totalCreators = orderedCreators.length;

  useEffect(() => {
    if (totalCreators <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalCreators);
    }, 3500);
    return () => clearInterval(timer);
  }, [totalCreators]);

  const activeCreator = orderedCreators[activeIndex] ?? orderedCreators[0];
  const secondaryCreator =
    orderedCreators[(activeIndex + 1) % Math.max(totalCreators, 1)];

  const activeGradient =
    CREATOR_CARD_GRADIENTS[activeIndex % CREATOR_CARD_GRADIENTS.length];
  const secondaryGradient =
    CREATOR_CARD_GRADIENTS[(activeIndex + 1) % CREATOR_CARD_GRADIENTS.length];

  return (
    <>
      {/* SECTION 1 — HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#EEF4FF]/45 to-white pt-12 pb-20 lg:pt-20 lg:pb-28">
        {/* Editorial Background Grid, Gradients & Animated Geometric Accents */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-grid-pattern opacity-75" />
          <div className="absolute -right-24 -top-24 h-[560px] w-[560px] rounded-full bg-gradient-to-br from-[#1746E8]/15 via-[#58D8FF]/20 to-transparent blur-3xl" />
          <div className="absolute -left-24 bottom-0 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-[#58D8FF]/15 via-[#EEF4FF] to-transparent blur-3xl" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            className="absolute -right-24 top-16 h-80 w-80 rounded-full border border-[#1746E8]/15"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
            className="absolute -right-12 top-28 h-56 w-56 rounded-full border border-dashed border-[#58D8FF]/35"
          />
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [12, 18, 12] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-8 bottom-12 h-16 w-16 rounded-2xl border border-[#58D8FF]/50 bg-gradient-to-br from-[#EEF4FF] to-white/80 shadow-sm"
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="lg:col-span-7 space-y-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1746E8]/20 bg-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#1746E8] shadow-2xs backdrop-blur-xs">
                <span className="h-2 w-2 rounded-full bg-[#1746E8] animate-pulse" />
                {settings.hero.statement}
              </div>

              <h1 className="font-heading text-4xl font-bold tracking-tight text-[#07152F] sm:text-5xl lg:text-[4rem] lg:leading-[1.06]">
                {settings.hero.headline}
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-[#17243B]/80 sm:text-xl">
                {settings.hero.subheading}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/creators"
                  className={cn(
                    buttonVariants({ variant: "primary", size: "lg" }),
                    "gap-2"
                  )}
                >
                  Explore Our Creators
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/for-brands"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "gap-2 bg-white/90"
                  )}
                >
                  Partner With Us
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-6 text-xs font-semibold uppercase tracking-widest text-[#17243B]/55">
                <span>We Connect.</span>
                <span className="h-1 w-1 rounded-full bg-[#1746E8]" />
                <span>We Collaborate.</span>
                <span className="h-1 w-1 rounded-full bg-[#58D8FF]" />
                <span>We Create Impact.</span>
              </div>
            </motion.div>

            {/* Right Asymmetric Visual Collage with Auto-Cycling Featured Talents */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.15, ease: "easeOut" }}
              className="lg:col-span-5 relative"
            >
              <div className="grid grid-cols-2 gap-4">
                {/* Main Tall Cycling Featured Talent Card */}
                <div className="col-span-1 space-y-4 pt-6">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-[#07152F] text-white shadow-2xl ring-1 ring-[#1746E8]/20">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeCreator?.id ?? "fallback"}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="absolute inset-0"
                      >
                        {activeCreator?.profile_image_url ? (
                          <Image
                            src={activeCreator.profile_image_url}
                            alt={activeCreator.name}
                            fill
                            priority
                            className="object-cover"
                          />
                        ) : (
                          <div
                            className={cn(
                              "absolute inset-0 bg-gradient-to-br",
                              activeGradient
                            )}
                          >
                            <div className="absolute inset-0 bg-dot-pattern-light opacity-55" />
                            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full border border-[#58D8FF]/30" />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="font-heading text-6xl font-bold tracking-tight text-white/15 select-none">
                                {activeCreator?.name.slice(0, 2).toUpperCase()}
                              </span>
                            </div>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#07152F] via-[#07152F]/25 to-transparent" />
                      </motion.div>
                    </AnimatePresence>

                    <div className="relative z-10 flex h-full flex-col justify-between p-5">
                      <div className="flex items-center justify-between gap-2">
                        <ImpactLogo
                          variant="light"
                          href=""
                          className="scale-90 origin-left"
                        />
                        {totalCreators > 1 && (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                setActiveIndex(
                                  (prev) =>
                                    (prev - 1 + totalCreators) % totalCreators
                                )
                              }
                              aria-label="Previous featured creator"
                              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#1746E8] transition-colors cursor-pointer"
                            >
                              <ChevronLeft className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setActiveIndex(
                                  (prev) => (prev + 1) % totalCreators
                                )
                              }
                              aria-label="Next featured creator"
                              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#1746E8] transition-colors cursor-pointer"
                            >
                              <ChevronRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="space-y-3">
                        <Link
                          href={
                            activeCreator
                              ? `/creators/${activeCreator.slug}`
                              : "/creators"
                          }
                          className="block group"
                        >
                          <span className="text-[11px] font-semibold uppercase tracking-widest text-[#58D8FF]">
                            Featured Talent ({activeIndex + 1}/{totalCreators})
                          </span>
                          <p className="font-heading text-xl font-bold group-hover:text-[#58D8FF] transition-colors">
                            {activeCreator?.name ?? "JHAPALISH"}
                          </p>
                          <p className="text-xs text-white/75">
                            {activeCreator?.short_tagline ?? "IRL & Entertainment"}
                          </p>
                        </Link>

                        {/* Progress Dots */}
                        {totalCreators > 1 && (
                          <div className="flex items-center gap-1.5">
                            {orderedCreators.map((c, idx) => (
                              <button
                                key={c.id}
                                type="button"
                                onClick={() => setActiveIndex(idx)}
                                aria-label={`Show ${c.name}`}
                                className={cn(
                                  "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                                  idx === activeIndex
                                    ? "w-6 bg-[#58D8FF]"
                                    : "w-2 bg-white/30 hover:bg-white/60"
                                )}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-3xl bg-gradient-to-br from-[#EEF4FF] to-white p-5 border border-[#1746E8]/15 shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1746E8]">
                      Nepal&apos;s Creator Alliance
                    </p>
                    <p className="mt-1.5 font-heading text-base font-bold text-[#07152F]">
                      Management, Brand Links &amp; Production
                    </p>
                  </div>
                </div>

                {/* Second Column */}
                <div className="col-span-1 space-y-4">
                  <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1746E8] to-[#0B2A8E] p-5 text-white shadow-lg">
                    <div className="absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-[#58D8FF]/20 blur-xl" />
                    <span className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-[#58D8FF]">
                      <Sparkles className="h-5 w-5" />
                    </span>
                    <p className="relative z-10 mt-4 font-heading text-lg font-bold leading-snug">
                      Creators, Brands &amp; Communities
                    </p>
                    <p className="relative z-10 mt-1 text-xs text-white/80">
                      Connected in one ecosystem.
                    </p>
                  </div>

                  <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-[#07152F] text-white shadow-xl ring-1 ring-white/10">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={secondaryCreator?.id ?? "secondary"}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        className="absolute inset-0"
                      >
                        {secondaryCreator?.profile_image_url ? (
                          <Image
                            src={secondaryCreator.profile_image_url}
                            alt={secondaryCreator.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div
                            className={cn(
                              "absolute inset-0 bg-gradient-to-tr",
                              secondaryGradient
                            )}
                          >
                            <div className="absolute inset-0 bg-dot-pattern-light opacity-40" />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="font-heading text-5xl font-bold tracking-tight text-white/15 select-none">
                                {secondaryCreator?.name
                                  .slice(0, 2)
                                  .toUpperCase()}
                              </span>
                            </div>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#07152F] via-[#07152F]/25 to-transparent" />
                      </motion.div>
                    </AnimatePresence>

                    <div className="relative z-10 flex h-full flex-col justify-between p-5">
                      <span className="inline-flex w-fit rounded-full bg-[#58D8FF]/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#58D8FF] backdrop-blur-xs">
                        Up Next
                      </span>
                      <Link
                        href={
                          secondaryCreator
                            ? `/creators/${secondaryCreator.slug}`
                            : "/creators"
                        }
                        className="block group"
                      >
                        <p className="font-heading text-lg font-bold group-hover:text-[#58D8FF] transition-colors">
                          {secondaryCreator?.name ?? "MR JUNIOR"}
                        </p>
                        <p className="text-xs text-white/75">
                          {secondaryCreator?.short_tagline ??
                            "Gaming & Entertainment"}
                        </p>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — INTRODUCTION */}
      <section className="relative overflow-hidden bg-[#EEF4FF]/65 py-20 lg:py-24 border-y border-[#17243B]/5">
        <div className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-5"
            >
              <Badge>Who We Are</Badge>
              <h2 className="font-heading text-3xl font-bold text-[#07152F] sm:text-4xl lg:text-5xl leading-tight">
                More Than an Agency. A Creator Ecosystem.
              </h2>
              <p className="text-base leading-relaxed text-[#17243B]/80 sm:text-lg">
                imPACT connects Nepal&apos;s digital creators, brands, and
                audiences through structured talent management, strategic brand
                partnerships, hands-on production support, and original
                entertainment initiatives.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 font-heading text-sm font-bold text-[#1746E8] hover:text-[#07152F] transition-colors"
                >
                  Read Our Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {[
                {
                  num: "01",
                  title: "Creators & Digital Talent",
                  desc: "Dedicated management, planning, and deal support so creators can focus on what they do best.",
                },
                {
                  num: "02",
                  title: "Brands & Businesses",
                  desc: "Credible creator-led campaigns designed to reach the right audiences authentically.",
                },
                {
                  num: "03",
                  title: "Communities & Audiences",
                  desc: "Collaborative entertainment, live moments, and content built for real engagement.",
                },
              ].map((pillar, idx) => (
                <motion.div
                  key={pillar.num}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="flex items-start gap-4 rounded-2xl border border-[#17243B]/10 bg-white/95 p-5 shadow-2xs hover:border-[#1746E8]/40 transition-colors"
                >
                  <span className="font-heading text-sm font-bold text-[#1746E8] bg-[#EEF4FF] px-3 py-1.5 rounded-lg">
                    {pillar.num}
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#07152F]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#17243B]/75">
                      {pillar.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — OUR SERVICES */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#EEF4FF]/35 to-white py-20 lg:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-45" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[620px] -translate-x-1/2 rounded-full bg-[#1746E8]/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
            <div className="max-w-2xl space-y-3">
              <Badge>What We Do</Badge>
              <h2 className="font-heading text-3xl font-bold text-[#07152F] sm:text-4xl">
                End-to-End Creator &amp; Brand Capabilities
              </h2>
            </div>
            <Link
              href="/services"
              className={cn(buttonVariants({ variant: "outline", size: "md" }))}
            >
              Explore All Services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, idx) => {
              const Icon =
                (service.icon_name && SERVICE_ICONS[service.icon_name]) ||
                Sparkles;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group relative overflow-hidden flex flex-col justify-between rounded-3xl border border-[#17243B]/10 bg-gradient-to-b from-white to-[#EEF4FF]/30 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1746E8] hover:shadow-xl hover:shadow-[#1746E8]/10"
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF4FF] text-[#1746E8] transition-all duration-300 group-hover:bg-[#1746E8] group-hover:text-white group-hover:scale-105">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 font-heading text-xl font-bold text-[#07152F]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#17243B]/75">
                      {service.short_description}
                    </p>
                  </div>
                  <Link
                    href={`/services#${service.slug}`}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1746E8] group-hover:translate-x-1 transition-transform"
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4 — OUR CREATOR NETWORK */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EEF4FF] via-white to-[#EEF4FF]/70 py-20 lg:py-28 border-y border-[#17243B]/5">
        <div className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-55" />
        <div className="pointer-events-none absolute -right-20 top-12 h-80 w-80 rounded-full bg-[#58D8FF]/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
            <div className="max-w-2xl space-y-3">
              <Badge>Our Creator Network</Badge>
              <h2 className="font-heading text-3xl font-bold text-[#07152F] sm:text-4xl">
                Different Voices. One Growing Network.
              </h2>
            </div>
            <Link
              href="/creators"
              className={cn(buttonVariants({ variant: "primary", size: "md" }))}
            >
              View Full Directory
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {orderedCreators.slice(0, 5).map((creator, idx) => (
              <CreatorCard key={creator.id} creator={creator} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — FOR BRANDS */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07152F] via-[#0B1E45] to-[#07152F] py-20 lg:py-28 text-white">
        <div className="pointer-events-none absolute inset-0 bg-dot-pattern-light opacity-35" />
        <div className="pointer-events-none absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#1746E8]/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <Badge
                variant="cyan"
                className="bg-[#58D8FF]/15 text-[#58D8FF] border-[#58D8FF]/30"
              >
                For Brands
              </Badge>
              <h2 className="font-heading text-3xl font-bold sm:text-4xl lg:text-5xl leading-tight">
                The Right Creators. The Right Audience. Real Impact.
              </h2>
              <p className="text-base leading-relaxed text-white/75 sm:text-lg">
                We help brands move beyond one-off placements to build credible,
                culturally relevant creator partnerships across Nepal.
              </p>
              <div className="pt-2">
                <Link
                  href="/for-brands"
                  className={cn(buttonVariants({ variant: "cyan", size: "lg" }))}
                >
                  Start a Brand Partnership
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {BRAND_FORMATS.map((format, idx) => (
                <motion.div
                  key={format}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xs transition-all hover:border-[#58D8FF]/50 hover:bg-white/10"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#58D8FF]" />
                  <span className="font-heading text-base font-semibold text-white">
                    {format}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — FOR CREATORS */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#EEF4FF] via-[#EEF4FF] to-white p-8 sm:p-12 lg:p-16 border border-[#1746E8]/15">
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#58D8FF]/20 blur-3xl" />
            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 space-y-5">
                <Badge>For Creators</Badge>
                <h2 className="font-heading text-3xl font-bold text-[#07152F] sm:text-4xl leading-tight">
                  Your Talent Deserves Bigger Opportunities.
                </h2>
                <p className="text-base leading-relaxed text-[#17243B]/80">
                  Whether you&apos;re growing your channel or ready to scale
                  brand collaborations, imPACT gives you structured support
                  without losing your creative independence.
                </p>
                <div className="pt-2">
                  <Link
                    href="/for-creators"
                    className={cn(
                      buttonVariants({ variant: "primary", size: "lg" })
                    )}
                  >
                    Join Our Creator Network
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-3">
                {CREATOR_BENEFITS.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-3.5 rounded-2xl bg-white p-4 shadow-2xs border border-[#17243B]/5 hover:border-[#1746E8]/30 transition-colors"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1746E8] text-white">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-[#17243B]">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — HOW WE WORK */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#EEF4FF]/40 to-white py-20 lg:py-24 border-t border-[#17243B]/5">
        <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-14">
            <Badge>How We Work</Badge>
            <h2 className="font-heading text-3xl font-bold text-[#07152F] sm:text-4xl">
              From First Brief to Final Impact
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group relative rounded-3xl border border-[#17243B]/10 bg-gradient-to-b from-white to-[#EEF4FF]/30 p-6 hover:border-[#1746E8] hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-2xl font-bold text-[#1746E8]">
                      {step.number}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#1746E8] group-hover:bg-[#1746E8] group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-[#07152F]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#17243B]/75">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8 — CLOSING CTA */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-[#07152F] via-[#0E2452] to-[#1746E8] px-8 py-16 text-center text-white sm:px-14 lg:py-20">
            <div className="pointer-events-none absolute inset-0 bg-dot-pattern-light opacity-30" />
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#58D8FF]/20" />
            <div className="pointer-events-none absolute -left-16 -bottom-16 h-60 w-60 rounded-full border border-white/10" />

            <div className="relative z-10 mx-auto max-w-2xl space-y-6">
              <h2 className="font-heading text-3xl font-bold sm:text-4xl lg:text-5xl">
                Let&apos;s Build Something Meaningful.
              </h2>
              <p className="text-base text-white/80 sm:text-lg">
                Partner with Nepal&apos;s creator alliance or apply to join our
                growing roster of digital talent.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <Link
                  href="/for-brands"
                  className={cn(
                    buttonVariants({ variant: "cyan", size: "lg" })
                  )}
                >
                  Collaborate With Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/for-creators"
                  className={cn(
                    buttonVariants({ variant: "outlineLight", size: "lg" })
                  )}
                >
                  Join imPACT
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
