import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "lucide-react";

interface EntryCardProps {
  id: string;
  date: string;
  emotion: string;
  intensity: number;
  excerpt: string;
  onClick?: () => void;
}

export function EntryCard({
  date,
  emotion,
  intensity,
  excerpt,
  onClick,
}: EntryCardProps) {
  return (
    <Card
      className="p-4 cursor-pointer hover-elevate active-elevate-2"
      onClick={() => {
        onClick?.();
        console.log("Entry clicked");
      }}
      data-testid="card-entry"
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {emotion}
            </Badge>
            <span className="text-xs text-muted-foreground">{intensity}/10</span>
          </div>
        </div>

        <p className="text-sm line-clamp-3">{excerpt}</p>
      </div>
    </Card>
  );
}
