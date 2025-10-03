import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { EntryCard } from "@/components/entry-card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Search } from "lucide-react";
import type { JournalEntry } from "@shared/schema";

export default function History() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);

  const { data: entries = [], isLoading } = useQuery<JournalEntry[]>({
    queryKey: ["/api/journal-entries"],
  });

  const emotions = Array.from(new Set(entries.map(e => e.emotion)));

  const filteredEntries = entries.filter((entry) => {
    const matchesSearch = entry.responses.some(r => 
      r.toLowerCase().includes(searchTerm.toLowerCase())
    );
    const matchesEmotion = !selectedEmotion || entry.emotion === selectedEmotion;
    return matchesSearch && matchesEmotion;
  });

  const formatDate = (date: Date | string) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Journal History</h1>
        <p className="text-muted-foreground">
          {entries.length} {entries.length === 1 ? "entry" : "entries"} recorded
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

        {emotions.length > 0 && (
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
        )}
      </div>

      {isLoading ? (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">Loading entries...</p>
        </Card>
      ) : filteredEntries.length > 0 ? (
        <div className="space-y-4">
          {filteredEntries.map((entry) => (
            <EntryCard
              key={entry.id}
              id={entry.id}
              date={formatDate(entry.createdAt)}
              emotion={entry.emotion}
              intensity={entry.intensity}
              excerpt={entry.responses[0] || "No content yet"}
            />
          ))}
        </div>
      ) : (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">
            {entries.length === 0 
              ? "No entries yet. Start your first journal entry from the dashboard."
              : "No entries found matching your criteria."}
          </p>
        </Card>
      )}
    </div>
  );
}
