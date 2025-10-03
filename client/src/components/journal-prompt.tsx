import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

interface JournalPromptProps {
  prompt: string;
  stepNumber: number;
  totalSteps: number;
  onNext?: (response: string) => void;
  onBack?: () => void;
}

export function JournalPrompt({
  prompt,
  stepNumber,
  totalSteps,
  onNext,
  onBack,
}: JournalPromptProps) {
  const [response, setResponse] = useState("");

  const handleNext = () => {
    onNext?.(response);
    console.log(`Step ${stepNumber} response:`, response);
  };

  return (
    <Card className="p-6 border-l-2 border-l-ring">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            Step {stepNumber} of {totalSteps}
          </span>
          <div className="flex gap-1">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className={`h-1 w-8 rounded-full ${
                  i < stepNumber ? "bg-ring" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>

        <h3 className="text-base font-medium">{prompt}</h3>

        <Textarea
          value={response}
          onChange={(e) => setResponse(e.target.value)}
          placeholder="Write your thoughts here..."
          className="min-h-[150px] resize-none text-base"
          data-testid="textarea-journal-response"
        />

        <div className="flex justify-between gap-2">
          {stepNumber > 1 && (
            <Button
              variant="outline"
              onClick={onBack}
              data-testid="button-back"
            >
              Back
            </Button>
          )}
          <Button
            onClick={handleNext}
            disabled={!response.trim()}
            className="ml-auto"
            data-testid="button-next"
          >
            {stepNumber === totalSteps ? "Complete" : "Next"}
            <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
