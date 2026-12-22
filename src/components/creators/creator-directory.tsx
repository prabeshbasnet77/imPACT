"use client";

import { useMemo, useState } from "react";
import { Search, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { CreatorCard } from "@/components/creators/creator-card";
import { cn } from "@/lib/utils";
import type { Creator, CreatorCategory } from "@/types/database";

interface CreatorDirectoryProps {
  creators: Creator[];
  categories: CreatorCategory[];
}

export function CreatorDirectory({
  creators,
  categories,
}: CreatorDirectoryProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const orderedCreators = useMemo(() => {
    return [...creators].sort((a, b) => {
      if (a.slug === "jhapalish") return -1;
      if (b.slug === "jhapalish") return 1;
      return a.sort_order - b.sort_order;
    });
  }, [creators]);

  const filteredCreators = useMemo(() => {
    const query = search.trim().toLowerCase();
    return orderedCreators.filter((creator) => {
      const matchesName =
        !query ||
        creator.name.toLowerCase().includes(query) ||
        creator.bio.toLowerCase().includes(query) ||
        (creator.short_tagline?.toLowerCase().includes(query) ?? false);

      const matchesCategory =
        selectedCategory === "all" ||
        creator.categories?.some((cat) => cat.slug === selectedCategory);

      return matchesName && matchesCategory;
    });
  }, [orderedCreators, search, selectedCategory]);

  const getCategoryCount = (slug: string) =>
    orderedCreators.filter((c) => c.categories?.some((cat) => cat.slug === slug))
      .length;

  return (
    <div className="space-y-10">
      {/* Redesigned Floating Search & Filter Bar */}
      <div className="rounded-3xl border border-[#17243B]/10 bg-white p-5 sm:p-6 shadow-lg shadow-[#07152F]/5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1746E8]" />
            <Input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search creators by name or niche..."
              aria-label="Search creators by name"
              className="pl-11 bg-[#EEF4FF]/40 border-[#1746E8]/15 focus-visible:bg-white"
            />
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter creators by category"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
                selectedCategory === "all"
                  ? "bg-[#1746E8] text-white shadow-sm"
                  : "bg-[#EEF4FF]/70 text-[#17243B] hover:bg-[#EEF4FF] hover:text-[#1746E8]"
              )}
            >
              All ({orderedCreators.length})
            </button>
            {categories.map((cat) => {
              const count = getCategoryCount(cat.slug);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
                    selectedCategory === cat.slug
                      ? "bg-[#1746E8] text-white shadow-sm"
                      : "bg-[#EEF4FF]/70 text-[#17243B] hover:bg-[#EEF4FF] hover:text-[#1746E8]"
                  )}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#17243B]/55">
        <span>
          Showing {filteredCreators.length}{" "}
          {filteredCreators.length === 1 ? "Creator" : "Creators"}
        </span>
        {selectedCategory !== "all" && (
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className="text-[#1746E8] hover:underline cursor-pointer"
          >
            Clear category filter
          </button>
        )}
      </div>

      {/* Grid or Empty State */}
      {filteredCreators.length > 0 ? (
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCreators.map((creator, idx) => (
            <CreatorCard key={creator.id} creator={creator} index={idx} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#17243B]/20 bg-[#EEF4FF]/30 px-6 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF4FF] text-[#1746E8]">
            <Users className="h-6 w-6" />
          </div>
          <h3 className="mt-4 font-heading text-lg font-bold text-[#07152F]">
            No creators found
          </h3>
          <p className="mt-1.5 max-w-md text-sm text-[#17243B]/70">
            Try clearing your search query or switching to another content
            category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedCategory("all");
            }}
            className="mt-5 rounded-full bg-[#1746E8] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1238BD] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
