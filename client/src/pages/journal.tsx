import { useState } from "react";
import { JournalPrompt } from "@/components/journal-prompt";
import { AIReframeCard } from "@/components/ai-reframe-card";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { Link } from "wouter";

const PROMPTS = [
  "What situation or thought is troubling you right now?",
  "What emotions are you experiencing? Describe them in detail.",
  "What automatic thoughts came up? Write them exactly as they appeared.",
  "Looking back, can you identify any thinking patterns or errors in these thoughts?",
];

export default function Journal() {
  const [currentStep, setCurrentStep] = useState(1);
  const [responses, setResponses] = useState<string[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const handleNext = (response: string) => {
    setResponses([...responses, response]);
    
    if (currentStep === PROMPTS.length) {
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

        <AIReframeCard
          originalThought="I always mess things up. Nothing I do is ever good enough."
          thinkingError="All-or-Nothing Thinking"
          reframedThought="I've made some mistakes, but I've also had many successes. Not everything has to be perfect to be valuable."
        />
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
