import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <PublicShell>
      <section className="flex min-h-[70vh] items-center justify-center bg-white px-4 py-24">
        <div className="mx-auto max-w-xl text-center space-y-6">
          <span className="inline-flex rounded-full bg-[#EEF4FF] px-4 py-1.5 font-heading text-sm font-bold text-[#1746E8]">
            404 — Page Not Found
          </span>
          <h1 className="font-heading text-4xl font-bold text-[#07152F] sm:text-5xl">
            This page doesn&apos;t exist.
          </h1>
          <p className="text-base text-[#17243B]/75">
            The link you followed may have moved or been removed. Return to the
            imPACT homepage or explore our creator directory.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/"
              className={cn(buttonVariants({ variant: "primary", size: "lg" }))}
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <Link
              href="/creators"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              Explore Creators
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
