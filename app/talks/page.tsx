import { Suspense } from "react";
import { getFilterOptions, getTalks } from "@/lib/talks";

import { Skeleton } from "@/components/ui/skeleton";
import TalksClient from "./_components/talks-client";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type SP = Record<string, string | string[] | undefined>;

// searchParams'ten gelen değerler string veya string[] olabileceği için yardımcı bir fonksiyonla tek bir string değere indiriyoruz, eğer array ise ilk elemanı alıyoruz 
function pick(sp: SP, key: string) {
  const v = sp[key];
  return Array.isArray(v) ? v[0] : v;
}

export default async function TalksPage({
  searchParams,
}: {
  searchParams: Promise<SP>;
}) {
  const sp = await searchParams;

  const q = pick(sp, "q") ?? "";
  const year = pick(sp, "year") ?? "";
  const conference = pick(sp, "conference") ?? "";
  const speaker = pick(sp, "speaker") ?? "";
  const tag = pick(sp, "tag") ?? "";
  const page = Number(pick(sp, "page") ?? "1") || 1;

  // talks ve filtreleme seçeneklerini paralel olarak talkları çekiyoruz
  const talksPromise = getTalks({
    q: q || undefined,
    year: year ? Number(year) : undefined,
    conference: conference || undefined,
    speaker: speaker || undefined,
    tag: tag || undefined,
    page,
    pageSize: 6,
  });

  const filtersPromise = getFilterOptions();

  return (
    <main className="mx-auto max-w-6xl p-4 ">
       <div className="mb-6 flex items-center justify-between">
      
      {/* back button */}
      <Button
        asChild
        variant="ghost"
        size="sm"
        className="gap-2"
      >
        <Link href="/">
          ← Home
        </Link>
      </Button>

    </div>

    {/* title */}
    <div className="mb-6">
      <h1 className="text-2xl font-semibold">Conference Talks</h1>
      <p className="text-sm text-muted-foreground">
        URL-based filters, server pagination, smooth transitions.
      </p>
    </div>

      <Suspense fallback={<PageSkeleton />}>
        <TalksClient talksPromise={talksPromise} filtersPromise={filtersPromise} />
      </Suspense>
    </main>
  );
}

function PageSkeleton() {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border p-4">
        <Skeleton className="h-10 w-full" />
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-32 w-full rounded-xl" />
        ))}
      </div>
    </div>
  );
}
