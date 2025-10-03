import { useState } from "react";
import { ThinkingErrorCard } from "@/components/thinking-error-card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";

const THINKING_PATTERNS = [
  {
    type: "error" as const,
    title: "All-or-Nothing Thinking",
    description: "Viewing situations in black-and-white categories, with no middle ground.",
    example: "If I'm not perfect, I'm a complete failure.",
  },
  {
    type: "positive" as const,
    title: "Balanced Thinking",
    description: "Recognizing that most situations exist on a spectrum with many possibilities.",
    example: "I can do well at some things and struggle with others. That's part of being human.",
  },
  {
    type: "error" as const,
    title: "Catastrophizing",
    description: "Expecting the worst possible outcome and magnifying potential negative consequences.",
    example: "If I make one mistake at work, I'll definitely get fired.",
  },
  {
    type: "positive" as const,
    title: "Realistic Perspective",
    description: "Considering multiple outcomes and their actual likelihood based on evidence.",
    example: "Everyone makes mistakes. I can learn from this and improve.",
  },
  {
    type: "error" as const,
    title: "Mind Reading",
    description: "Assuming you know what others are thinking without evidence.",
    example: "They didn't respond to my message. They must hate me.",
  },
  {
    type: "positive" as const,
    title: "Evidence-Based Thinking",
    description: "Making judgments based on actual evidence rather than assumptions.",
    example: "They might be busy. I'll follow up if needed and see what they say.",
  },
  {
    type: "error" as const,
    title: "Should Statements",
    description: "Using rigid rules about how you or others 'should' behave, leading to guilt and frustration.",
    example: "I should always be productive. I shouldn't need rest.",
  },
  {
    type: "positive" as const,
    title: "Self-Compassion",
    description: "Treating yourself with the same kindness you'd offer a friend.",
    example: "It's okay to rest. Taking care of myself helps me be more effective.",
  },
];

export default function Library() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<"all" | "error" | "positive">("all");

  const filteredPatterns = THINKING_PATTERNS.filter((pattern) => {
    const matchesSearch = pattern.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pattern.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === "all" || pattern.type === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Pattern Library</h1>
        <p className="text-muted-foreground">
          Common thinking errors and healthy alternatives
        </p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search patterns..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
            data-testid="input-search"
          />
        </div>

        <div className="flex gap-2">
          <Badge
            variant={filter === "all" ? "default" : "outline"}
            className="cursor-pointer hover-elevate active-elevate-2"
            onClick={() => setFilter("all")}
            data-testid="filter-all"
          >
            All
          </Badge>
          <Badge
            variant={filter === "error" ? "default" : "outline"}
            className="cursor-pointer hover-elevate active-elevate-2"
            onClick={() => setFilter("error")}
            data-testid="filter-errors"
          >
            Thinking Errors
          </Badge>
          <Badge
            variant={filter === "positive" ? "default" : "outline"}
            className="cursor-pointer hover-elevate active-elevate-2"
            onClick={() => setFilter("positive")}
            data-testid="filter-positive"
          >
            Positive Attitudes
          </Badge>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filteredPatterns.map((pattern, index) => (
          <ThinkingErrorCard key={index} {...pattern} />
        ))}
      </div>

      {filteredPatterns.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No patterns found matching your search.</p>
        </div>
      )}
    </div>
  );
}
