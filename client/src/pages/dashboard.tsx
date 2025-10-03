import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmotionCheckIn } from "@/components/emotion-check-in";
import { EntryCard } from "@/components/entry-card";
import { PlusCircle } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  const [showCheckIn, setShowCheckIn] = useState(false);

  const recentEntries = [
    {
      id: "1",
      date: "Oct 2, 2025",
      emotion: "anxious",
      intensity: 7,
      excerpt: "Today I had a difficult conversation with my manager about my performance. I kept thinking that one mistake would ruin everything, but I'm learning to challenge that thought...",
    },
    {
      id: "2",
      date: "Oct 1, 2025",
      emotion: "calm",
      intensity: 4,
      excerpt: "Practiced recognizing my all-or-nothing thinking patterns. Starting to notice when I catastrophize situations and trying to find middle ground...",
    },
  ];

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
          onComplete={(emotion, intensity) => {
            console.log("Check-in complete:", { emotion, intensity });
            setShowCheckIn(false);
          }}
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

        <div className="grid gap-4">
          {recentEntries.map((entry) => (
            <EntryCard key={entry.id} {...entry} />
          ))}
        </div>

        {recentEntries.length > 0 && (
          <Button variant="ghost" className="w-full" asChild>
            <Link href="/history" data-testid="link-view-all">
              View all entries
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}
