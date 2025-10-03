import { JournalPrompt } from "../journal-prompt";

export default function JournalPromptExample() {
  return (
    <div className="max-w-2xl">
      <JournalPrompt
        prompt="What situation or thought is troubling you right now?"
        stepNumber={1}
        totalSteps={4}
        onNext={(response) => console.log("Response:", response)}
      />
    </div>
  );
}
