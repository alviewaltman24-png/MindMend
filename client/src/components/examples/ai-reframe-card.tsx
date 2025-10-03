import { AIReframeCard } from "../ai-reframe-card";

export default function AIReframeCardExample() {
  return (
    <div className="max-w-2xl">
      <AIReframeCard
        originalThought="I failed this test, so I'm completely useless and will never succeed at anything."
        thinkingError="All-or-Nothing Thinking"
        reframedThought="This test didn't go well, but it's one moment in time. I can identify what went wrong, learn from it, and prepare better for the next one."
        onAccept={() => console.log("Accepted")}
      />
    </div>
  );
}
