import Link from "next/link";

import { Suspense } from "react";


import { Card, CardContent, CardHeader} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { TalkDetailCard } from "./_components/talk-detail-card";

type SP = Record<string, string | string[] | undefined>;

function pick(sp: SP, key: string) {
  const v = sp[key];
  return Array.isArray(v) ? v[0] : v;
}

export default async function TalkDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<SP>;
}) {
  const { id } = await params;
  const sp = await searchParams;

// returnTo yoksa default listeye dön
  const returnTo = pick(sp, "returnTo") ?? "/talks";

  return (
    <main className="mx-auto max-w-3xl p-4">
      <div className="mb-4">
        <Button asChild variant="ghost">
          <Link href={returnTo}>← Back to list</Link>
        </Button>
      </div>
      
       {/* detay sayfasını suspense ile sarmalıyoruz, böylece talk detayları yüklenene kadar skeleton gösteriyoruz */}
      <Suspense fallback={<DetailSkeleton />}>
        <TalkDetailCard id={id} />
      </Suspense>
    </main>
  );
}


function DetailSkeleton() {
  return (
    <Card>
      <CardHeader className="space-y-2">
        <Skeleton className="h-7 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </CardHeader>
      <CardContent className="space-y-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-11/12" />
        <Skeleton className="h-4 w-10/12" />
        <div className="flex gap-2">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-16" />
        </div>
        <Skeleton className="h-10 w-32" />
      </CardContent>
    </Card>
  );
}
