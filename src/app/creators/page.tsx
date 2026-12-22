import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { CreatorDirectory } from "@/components/creators/creator-directory";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getCategories, getCreators } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Creators",
  description:
    "Explore the imPACT creator roster across Gaming, IRL, Entertainment, Humour, and Just Chatting in Nepal.",
};

export const revalidate = 60;

export default async function CreatorsPage() {
  const [creators, categories] = await Promise.all([
    getCreators(),
    getCategories(),
  ]);

  return (
    <PublicShell>
      {/* Redesigned Dark Editorial Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07152F] via-[#0E2452] to-[#1746E8] pt-16 pb-28 text-white lg:pt-24 lg:pb-32">
        <div className="pointer-events-none absolute inset-0 bg-dot-pattern-light opacity-40" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#58D8FF]/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-5">
              <Badge
                variant="cyan"
                className="bg-[#58D8FF]/15 text-[#58D8FF] border-[#58D8FF]/30"
              >
                <Sparkles className="mr-1.5 h-3 w-3" />
                imPACT Talent Roster
              </Badge>
              <h1 className="font-heading text-4xl font-bold sm:text-5xl lg:text-6xl leading-[1.08]">
                Different Voices. One Growing Network.
              </h1>
              <p className="text-base text-white/80 sm:text-lg">
                Meet Nepal&apos;s creators across Gaming, IRL, Entertainment,
                Humour, and Just Chatting—ready for authentic brand
                collaborations.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/for-brands"
                className={cn(buttonVariants({ variant: "cyan", size: "lg" }))}
              >
                Partner With Talent
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/for-creators"
                className={cn(
                  buttonVariants({ variant: "outlineLight", size: "lg" })
                )}
              >
                Join Network
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Directory overlapping hero */}
      <section className="relative -mt-14 bg-gradient-to-b from-transparent via-[#EEF4FF]/35 to-white pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CreatorDirectory creators={creators} categories={categories} />
        </div>
      </section>
    </PublicShell>
  );
}
