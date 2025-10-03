import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmotionCheckIn } from "@/components/emotion-check-in";
import { EntryCard } from "@/components/entry-card";
import { PlusCircle } from "lucide-react";
import { Link, useLocation } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { JournalEntry } from "@shared/schema";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [showCheckIn, setShowCheckIn] = useState(false);

  const { data: entries = [], isLoading } = useQuery<JournalEntry[]>({
    queryKey: ["/api/journal-entries"],
  });

  const createEntryMutation = useMutation({
    mutationFn: async (data: { emotion: string; intensity: number }) => {
      return await apiRequest("/api/journal-entries", {
        method: "POST",
        body: JSON.stringify({
          emotion: data.emotion,
          intensity: data.intensity,
          responses: [],
        }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/journal-entries"] });
      setShowCheckIn(false);
      setLocation("/journal");
    },
  });

  const handleCheckInComplete = (emotion: string, intensity: number) => {
    createEntryMutation.mutate({ emotion, intensity });
  };

  const recentEntries = entries.slice(0, 3);

  const formatDate = (date: Date | string) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Welcome back</h1>
        <p className="text-muted-foreground">How are you feeling today?</p>
      </div>

      {!showCheckIn ? (
        <Card className="p-8 text-center">
          <h3 className="text-lg font-semibold mb-2">Start a check-in</h3>
          <p className="text-sm text-muted-foreground mb-6">
            Take a moment to reflect on your emotional state
          </p>
          <Button
            onClick={() => setShowCheckIn(true)}
            data-testid="button-start-checkin"
          >
            Begin check-in
          </Button>
        </Card>
      ) : (
        <EmotionCheckIn
          onComplete={handleCheckInComplete}
        />
      )}

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Recent reflections</h2>
          <Button variant="outline" size="sm" asChild>
            <Link href="/journal" data-testid="link-new-entry">
              <PlusCircle className="mr-2 h-4 w-4" />
              New entry
            </Link>
          </Button>
        </div>

        {isLoading ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">Loading entries...</p>
          </Card>
        ) : recentEntries.length > 0 ? (
          <>
            <div className="grid gap-4">
              {recentEntries.map((entry) => (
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
            <Button variant="ghost" className="w-full" asChild>
              <Link href="/history" data-testid="link-view-all">
                View all entries
              </Link>
            </Button>
          </>
        ) : (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">No entries yet. Start your first check-in above.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
