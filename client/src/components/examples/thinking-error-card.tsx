import { ThinkingErrorCard } from "../thinking-error-card";

export default function ThinkingErrorCardExample() {
  return (
    <div className="max-w-md space-y-4">
      <ThinkingErrorCard
        type="error"
        title="Catastrophizing"
        description="Expecting the worst possible outcome, magnifying potential negative consequences."
        example="If I make one mistake at work, I'll definitely get fired and never find another job."
      />
      <ThinkingErrorCard
        type="positive"
        title="Realistic Thinking"
        description="Viewing situations objectively, considering multiple outcomes without jumping to extremes."
        example="Everyone makes mistakes sometimes. I can learn from this and do better next time."
      />
    </div>
  );
}
