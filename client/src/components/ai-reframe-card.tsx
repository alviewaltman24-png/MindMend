import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, ThumbsUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface AIReframeCardProps {
  originalThought: string;
  thinkingError: string;
  reframedThought: string;
  onAccept?: () => void;
}

export function AIReframeCard({
  originalThought,
  thinkingError,
  reframedThought,
  onAccept,
}: AIReframeCardProps) {
  return (
    <Card className="p-6 bg-card border-l-2 border-l-ring">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-ring" />
          <h4 className="font-semibold text-sm">AI Suggestion</h4>
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Original thought:</p>
            <p className="text-sm italic border-l-2 border-destructive pl-3 py-1">
              {originalThought}
            </p>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">Identified pattern:</p>
            <Badge variant="destructive" className="text-xs">
              {thinkingError}
            </Badge>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">Reframed thought:</p>
            <p className="text-sm border-l-2 border-chart-2 pl-3 py-1">
              {reframedThought}
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          className="w-full"
          onClick={() => {
            onAccept?.();
            console.log("AI suggestion accepted");
          }}
          data-testid="button-accept-reframe"
        >
          <ThumbsUp className="mr-2 h-4 w-4" />
          This helps
        </Button>
      </div>
    </Card>
  );
}
