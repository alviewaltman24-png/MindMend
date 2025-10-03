import { useState } from "react";
import { EntryCard } from "@/components/entry-card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";

const MOCK_ENTRIES = [
  {
    id: "1",
    date: "Oct 3, 2025",
    emotion: "hopeful",
    intensity: 6,
    excerpt: "Today I noticed myself starting to catastrophize again, but I caught it early. Instead of spiraling, I reminded myself that one setback doesn't define my entire future...",
  },
  {
    id: "2",
    date: "Oct 2, 2025",
    emotion: "anxious",
    intensity: 7,
    excerpt: "Had a difficult conversation with my manager about my performance. I kept thinking that one mistake would ruin everything, but I'm learning to challenge that thought...",
  },
  {
    id: "3",
    date: "Oct 1, 2025",
    emotion: "calm",
    intensity: 4,
    excerpt: "Practiced recognizing my all-or-nothing thinking patterns. Starting to notice when I catastrophize situations and trying to find middle ground...",
  },
  {
    id: "4",
    date: "Sep 30, 2025",
    emotion: "frustrated",
    intensity: 8,
    excerpt: "Feeling overwhelmed by work deadlines. I'm noticing I keep telling myself I 'should' be able to handle everything perfectly, which just adds more pressure...",
  },
  {
    id: "5",
    date: "Sep 29, 2025",
    emotion: "grateful",
    intensity: 5,
    excerpt: "Taking time to acknowledge small wins today. I finished a project I've been avoiding, and instead of moving immediately to the next task, I let myself feel good about it...",
  },
];

export default function History() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);

  const emotions = Array.from(new Set(MOCK_ENTRIES.map(e => e.emotion)));

  const filteredEntries = MOCK_ENTRIES.filter((entry) => {
    const matchesSearch = entry.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEmotion = !selectedEmotion || entry.emotion === selectedEmotion;
    return matchesSearch && matchesEmotion;
  });

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Journal History</h1>
        <p className="text-muted-foreground">
          {MOCK_ENTRIES.length} entries recorded
        </p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search entries..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
            data-testid="input-search-history"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge
            variant={!selectedEmotion ? "default" : "outline"}
            className="cursor-pointer hover-elevate active-elevate-2"
            onClick={() => setSelectedEmotion(null)}
            data-testid="filter-all-emotions"
          >
            All
          </Badge>
          {emotions.map((emotion) => (
            <Badge
              key={emotion}
              variant={selectedEmotion === emotion ? "default" : "outline"}
              className="cursor-pointer hover-elevate active-elevate-2"
              onClick={() => setSelectedEmotion(emotion)}
              data-testid={`filter-emotion-${emotion}`}
            >
              {emotion}
            </Badge>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredEntries.map((entry) => (
          <EntryCard key={entry.id} {...entry} />
        ))}
      </div>

      {filteredEntries.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No entries found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
