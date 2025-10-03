import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";

const EMOTIONS = {
  positive: ["calm", "hopeful", "grateful", "content", "proud", "relieved"],
  neutral: ["uncertain", "confused", "numb", "tired", "restless"],
  negative: ["anxious", "frustrated", "angry", "sad", "overwhelmed", "lonely"],
};

interface EmotionCheckInProps {
  onComplete?: (emotion: string, intensity: number) => void;
}

export function EmotionCheckIn({ onComplete }: EmotionCheckInProps) {
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const [intensity, setIntensity] = useState([5]);

  const handleComplete = () => {
    if (selectedEmotion) {
      onComplete?.(selectedEmotion, intensity[0]);
      console.log("Emotion check-in completed:", { emotion: selectedEmotion, intensity: intensity[0] });
    }
  };

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">How are you feeling?</h3>
      
      <div className="space-y-6">
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">Select what resonates</p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(EMOTIONS).map(([category, emotions]) =>
              emotions.map((emotion) => (
                <Badge
                  key={emotion}
                  variant={selectedEmotion === emotion ? "default" : "outline"}
                  className="cursor-pointer hover-elevate active-elevate-2"
                  onClick={() => setSelectedEmotion(emotion)}
                  data-testid={`badge-emotion-${emotion}`}
                >
                  {emotion}
                </Badge>
              ))
            )}
          </div>
        </div>

        {selectedEmotion && (
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <p className="text-sm text-muted-foreground">Intensity</p>
              <span className="text-sm font-medium">{intensity[0]}/10</span>
            </div>
            <Slider
              value={intensity}
              onValueChange={setIntensity}
              max={10}
              min={1}
              step={1}
              data-testid="slider-intensity"
            />
          </div>
        )}

        <Button
          onClick={handleComplete}
          disabled={!selectedEmotion}
          className="w-full"
          data-testid="button-complete-checkin"
        >
          Continue
        </Button>
      </div>
    </Card>
  );
}
