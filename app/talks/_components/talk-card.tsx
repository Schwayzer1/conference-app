import type { Talk } from "@prisma/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type TalkCardProps = {
  talk: Talk;
  onTagClick?: (tag: string) => void;
  onClick?: () => void;
};

export default function TalkCard({ talk, onTagClick, onClick }: TalkCardProps) {
  return (
    <Card
      className={onClick ? "group cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md" : "transition-all duration-200"}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (!onClick) return;
        if (e.key === "Enter" || e.key === " ") onClick();
      }}
    >
      <CardHeader className="space-y-1">
        <CardTitle className="text-base">{talk.title}</CardTitle>
        <div className="text-sm text-muted-foreground">
          {talk.speaker} • {talk.conference} • {talk.year} • {talk.duration}m
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="line-clamp-2 text-sm">{talk.description}</p>

        <div className="flex flex-wrap gap-2">
          {talk.tags.map((tg) => (
            <Badge
              key={tg}
              variant="secondary"
              className="cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                onTagClick?.(tg);
              }}
            >
              {tg}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
