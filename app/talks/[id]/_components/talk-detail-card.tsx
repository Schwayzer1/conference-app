import { notFound } from "next/navigation";
import { getTalkById } from "@/lib/talks";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toYouTubeEmbedUrl } from "@/lib/youtube-embed";


export async function TalkDetailCard({ id }: { id: string }) {
  const talk = await getTalkById(id);

  if (!talk) notFound();
  const embedUrl = toYouTubeEmbedUrl(talk.videoUrl);


  return (
    <Card>
      <CardHeader className="space-y-2">
        <CardTitle className="text-xl">{talk.title}</CardTitle>
        <div className="text-sm text-muted-foreground">
          {talk.speaker} • {talk.conference} • {talk.year} • {talk.duration}m
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm leading-relaxed">{talk.description}</p>

        <div className="flex flex-wrap gap-2">
          {talk.tags.map((tg) => (
            <Badge key={tg} variant="secondary">
              {tg}
            </Badge>
          ))}
        </div>

        {/* video part */}
        {embedUrl ? (
        <div className="space-y-2">
            <div className="text-sm font-medium">Video</div>

            <div className="relative overflow-hidden rounded-xl border">
            <div className="aspect-video w-full">
                <iframe
                className="h-full w-full"
                src={embedUrl}
                title={talk.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                />
            </div>
            </div>
        </div>
        ) : null}
      </CardContent>
    </Card>
  );
}