import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle } from "lucide-react";

interface ThinkingErrorCardProps {
  type: "error" | "positive";
  title: string;
  description: string;
  example: string;
}

export function ThinkingErrorCard({
  type,
  title,
  description,
  example,
}: ThinkingErrorCardProps) {
  return (
    <Card className="p-4 hover-elevate">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            {type === "error" ? (
              <AlertCircle className="h-4 w-4 text-destructive" />
            ) : (
              <CheckCircle className="h-4 w-4 text-chart-2" />
            )}
            <h4 className="font-semibold text-sm">{title}</h4>
          </div>
          <Badge variant={type === "error" ? "destructive" : "outline"} className="text-xs">
            {type === "error" ? "Thinking Error" : "Positive Attitude"}
          </Badge>
        </div>

        <p className="text-sm text-muted-foreground">{description}</p>

        <div className="pt-2 border-t">
          <p className="text-xs text-muted-foreground mb-1">Example:</p>
          <p className="text-sm italic">{example}</p>
        </div>
      </div>
    </Card>
  );
}
