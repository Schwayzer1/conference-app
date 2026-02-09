"use client";

import {
  use,
  useDeferredValue,
  useMemo,
  useOptimistic,
  useTransition,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Talk } from "@prisma/client";
import TalkCard from "./talk-card";
import FiltersPanel from "./filters-panel";
import PaginationControls from "./pagination-controls";
import { Button } from "@/components/ui/button";


type TalksResult = {
  items: Talk[];
  total: number;
  totalPages: number;
  page: number;
  pageSize: number;
};

type FilterOptions = {
  years: number[];
  conferences: string[];
  speakers: string[];
  tags: string[];
};

export default function TalksClient({
  talksPromise,
  filtersPromise,
}: {
  talksPromise: Promise<TalksResult>;
  filtersPromise: Promise<FilterOptions>;
}) {
  const router = useRouter();
  const sp = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const talks = use(talksPromise);
  const opts = use(filtersPromise);
  const q = sp.get("q") ?? "";
  const deferredQ = useDeferredValue(q);

  const year = sp.get("year") ?? "";
  const conference = sp.get("conference") ?? "";
  const speaker = sp.get("speaker") ?? "";
  const tag = sp.get("tag") ?? "";
  const page = Number(sp.get("page") ?? "1") || 1;

  const [optimistic, setOptimistic] = useOptimistic(
    { q, year, conference, speaker, tag, page },
    (
      prev,
      next: Partial<{
        q: string;
        year: string;
        conference: string;
        speaker: string;
        tag: string;
        page: number;
      }>
    ) => ({
      q: next.q ?? prev.q,
      year: next.year ?? prev.year,
      conference: next.conference ?? prev.conference,
      speaker: next.speaker ?? prev.speaker,
      tag: next.tag ?? prev.tag,
      page: next.page ?? prev.page,
    })
  );

  const effectiveQ = deferredQ;
  const pushParams = (patch: Partial<typeof optimistic>) => {
  const params = new URLSearchParams(sp.toString());

  const apply = (k: string, v: string) => {
    if (!v) params.delete(k);
    else params.set(k, v);
  };

  const nextQ = patch.q ?? effectiveQ;

  apply("q", nextQ);
  apply("year", patch.year ?? optimistic.year);
  apply("conference", patch.conference ?? optimistic.conference);
  apply("speaker", patch.speaker ?? optimistic.speaker);
  apply("tag", patch.tag ?? optimistic.tag);

  // filtre değişince page 1'e dön
  if (patch.page != null) {
    params.set("page", String(patch.page));
  } else if (
    patch.q != null ||
    patch.year != null ||
    patch.conference != null ||
    patch.speaker != null ||
    patch.tag != null
  ) {
    params.set("page", "1");
  }


  startTransition(() => {
    setOptimistic(patch);
    router.push(`/talks?${params.toString()}`);
  });
};

  /**
   * useMemo: render sırasında her seferinde string birleştirmeyi azaltır.
  */
  const headerInfo = useMemo(() => {
    const parts: string[] = [];
    if (optimistic.year) parts.push(`Year: ${optimistic.year}`);
    if (optimistic.conference) parts.push(`Conf: ${optimistic.conference}`);
    if (optimistic.speaker) parts.push(`Speaker: ${optimistic.speaker}`);
    if (optimistic.tag) parts.push(`Tag: ${optimistic.tag}`);
    return parts.join(" • ");
  }, [optimistic]);


  const resetFilters = () => {
  startTransition(() => {
    setOptimistic({
      q: "",
      year: "",
      conference: "",
      speaker: "",
      tag: "",
      page: 1,
    });

    router.push("/talks");
  });
};

  return (
    <div className="space-y-4">

      {/* Filter Card */}
      <FiltersPanel
      value={{ q, year, conference, speaker, tag }}
      options={opts}
      isPending={isPending}
      isSearching={q !== deferredQ}
      headerInfo={headerInfo}
      total={talks.total}
      shown={talks.items.length}
      page={talks.page}
      totalPages={talks.totalPages}
      onChange={(patch) => {
        pushParams(patch);
      }}
      onReset={resetFilters}
      />

      {/* Talks list */}
      {talks.items.length === 0 ? (
      <div className="rounded-xl border p-8 text-center">
        <div className="text-lg font-semibold">No talks found</div>
        <p className="mt-2 text-sm text-muted-foreground">
          Try adjusting filters or clearing the search query.
        </p>

        <div className="mt-4 flex justify-center">
          <Button variant="outline" onClick={resetFilters} disabled={isPending} className="cursor-pointer">
            Clear filters
          </Button>
        </div>
      </div>
    ) : (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {talks.items.map((t) => (
          <TalkCard
            key={t.id}
            talk={t}
            onTagClick={(tg) => pushParams({ tag: tg })}
            onClick={() => {
              const returnTo = `/talks?${sp.toString()}`;
              startTransition(() => {
                router.push(
                  `/talks/${t.id}?returnTo=${encodeURIComponent(returnTo)}`
                );
              });
            }}
          />
        ))}
      </div>
    )}

      {/* Pagination controls */}
      <PaginationControls
      page={page}
      totalPages={talks.totalPages}
      isPending={isPending}
      onPageChange={(next) => pushParams({ page: next })}
      />
    </div>
  );
}
