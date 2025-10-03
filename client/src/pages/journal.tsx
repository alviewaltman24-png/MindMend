import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { JournalPrompt } from "@/components/journal-prompt";
import { AIReframeCard } from "@/components/ai-reframe-card";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Loader2 } from "lucide-react";
import { Link, useLocation } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { JournalEntry } from "@shared/schema";

const PROMPTS = [
  "What situation or thought is troubling you right now?",
  "What emotions are you experiencing? Describe them in detail.",
  "What automatic thoughts came up? Write them exactly as they appeared.",
  "Looking back, can you identify any thinking patterns or errors in these thoughts?",
];

export default function Journal() {
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const [responses, setResponses] = useState<string[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<{
    thinkingError: string;
    reframedThought: string;
  } | null>(null);
  const [currentEntryId, setCurrentEntryId] = useState<string | null>(null);

  const { data: entries = [] } = useQuery<JournalEntry[]>({
    queryKey: ["/api/journal-entries"],
  });

  const updateEntryMutation = useMutation({
    mutationFn: async (data: { emotion: string; intensity: number; responses: string[] }) => {
      return await apiRequest("/api/journal-entries", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: (data: JournalEntry) => {
      queryClient.invalidateQueries({ queryKey: ["/api/journal-entries"] });
      setCurrentEntryId(data.id);
    },
  });

  const analyzeThoughtMutation = useMutation({
    mutationFn: async (thought: string) => {
      return await apiRequest("/api/analyze-thought", {
        method: "POST",
        body: JSON.stringify({ thought }),
      });
    },
    onSuccess: (data) => {
      setAiAnalysis({
        thinkingError: data.thinkingError,
        reframedThought: data.reframedThought,
      });
    },
  });

  const saveAISuggestionMutation = useMutation({
    mutationFn: async (data: {
      entryId: string;
      originalThought: string;
      thinkingError: string;
      reframedThought: string;
    }) => {
      return await apiRequest("/api/ai-suggestions", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
  });

  const latestEntry = entries[0];

  const handleNext = (response: string) => {
    const newResponses = [...responses, response];
    setResponses(newResponses);
    
    if (currentStep === PROMPTS.length) {
      const emotion = latestEntry?.emotion || "neutral";
      const intensity = latestEntry?.intensity || 5;
      
      updateEntryMutation.mutate({
        emotion,
        intensity,
        responses: newResponses,
      });

      const mainThought = newResponses[2] || newResponses[0];
      if (mainThought) {
        analyzeThoughtMutation.mutate(mainThought);
      }
      
      setIsComplete(true);
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setResponses(responses.slice(0, -1));
    }
  };

  const handleAcceptSuggestion = () => {
    if (aiAnalysis && currentEntryId) {
      saveAISuggestionMutation.mutate({
        entryId: currentEntryId,
        originalThought: responses[2] || responses[0],
        thinkingError: aiAnalysis.thinkingError,
        reframedThought: aiAnalysis.reframedThought,
      });
    }
  };

  if (isComplete) {
    return (
      <div className="max-w-2xl mx-auto p-6 space-y-6">
        <Card className="p-8 text-center border-l-2 border-l-chart-2">
          <CheckCircle className="h-12 w-12 text-chart-2 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Entry complete</h2>
          <p className="text-muted-foreground mb-6">
            You've completed this reflection exercise. Well done.
          </p>
          <div className="flex gap-3 justify-center">
            <Button
              variant="outline"
              onClick={() => {
                setCurrentStep(1);
                setResponses([]);
                setIsComplete(false);
                setAiAnalysis(null);
                setCurrentEntryId(null);
              }}
              data-testid="button-new-entry"
            >
              Start new entry
            </Button>
            <Button asChild data-testid="button-view-history">
              <Link href="/history">View history</Link>
            </Button>
          </div>
        </Card>

        {analyzeThoughtMutation.isPending && (
          <Card className="p-8 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-ring mx-auto mb-4" />
            <p className="text-sm text-muted-foreground">
              Analyzing your thought patterns...
            </p>
          </Card>
        )}

        {aiAnalysis && (
          <AIReframeCard
            originalThought={responses[2] || responses[0]}
            thinkingError={aiAnalysis.thinkingError}
            reframedThought={aiAnalysis.reframedThought}
            onAccept={handleAcceptSuggestion}
          />
        )}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-2">Rational Self-Analysis</h1>
        <p className="text-muted-foreground">
          Work through these prompts at your own pace
        </p>
      </div>

      <JournalPrompt
        prompt={PROMPTS[currentStep - 1]}
        stepNumber={currentStep}
        totalSteps={PROMPTS.length}
        onNext={handleNext}
        onBack={currentStep > 1 ? handleBack : undefined}
      />
    </div>
  );
}
