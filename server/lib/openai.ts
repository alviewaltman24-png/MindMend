import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface ThinkingErrorAnalysis {
  thinkingError: string;
  reframedThought: string;
  explanation: string;
}

export async function analyzeThoughtPattern(
  thought: string
): Promise<ThinkingErrorAnalysis> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: `You are a cognitive behavioral therapy expert specializing in identifying thinking errors and suggesting healthier thought patterns.

Common thinking errors include:
- All-or-Nothing Thinking: Viewing situations in black-and-white categories
- Catastrophizing: Expecting the worst possible outcome
- Mind Reading: Assuming you know what others think without evidence
- Should Statements: Using rigid rules about how things 'should' be
- Overgeneralization: Drawing broad conclusions from single events
- Personalization: Blaming yourself for things outside your control
- Emotional Reasoning: Believing feelings reflect reality

Analyze the user's thought and respond with JSON in this exact format:
{
  "thinkingError": "Name of the specific thinking error",
  "reframedThought": "A healthier, more balanced alternative thought",
  "explanation": "Brief explanation of why this is a thinking error"
}`,
        },
        {
          role: "user",
          content: `Analyze this thought: "${thought}"`,
        },
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      thinkingError: result.thinkingError || "Cognitive Distortion",
      reframedThought: result.reframedThought || thought,
      explanation: result.explanation || "",
    };
  } catch (error: any) {
    console.error("OpenAI API error:", error);
    
    // Graceful fallback when OpenAI is unavailable or quota exceeded
    if (error?.status === 429 || error?.code === 'insufficient_quota') {
      return {
        thinkingError: "Cognitive Distortion",
        reframedThought: "This thought pattern may contain cognitive distortions. Try to identify specific thinking errors and consider more balanced perspectives.",
        explanation: "AI analysis is temporarily unavailable. Please review the pattern library for guidance on reframing your thoughts.",
      };
    }
    
    throw new Error("Failed to analyze thought pattern");
  }
}
