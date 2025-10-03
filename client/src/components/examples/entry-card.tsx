import { EntryCard } from "../entry-card";

export default function EntryCardExample() {
  return (
    <div className="max-w-md space-y-4">
      <EntryCard
        id="1"
        date="Oct 2, 2025"
        emotion="anxious"
        intensity={7}
        excerpt="Today I had a difficult conversation with my manager about my performance. I kept thinking that one mistake would..."
        onClick={() => console.log("Entry opened")}
      />
      <EntryCard
        id="2"
        date="Oct 1, 2025"
        emotion="calm"
        intensity={4}
        excerpt="Practiced recognizing my all-or-nothing thinking patterns. Starting to notice when I catastrophize situations..."
        onClick={() => console.log("Entry opened")}
      />
    </div>
  );
}
