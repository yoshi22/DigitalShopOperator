import { generateText } from "ai";
import { createAnthropic } from "@ai-sdk/anthropic";

// Use Vercel AI Gateway in production (set via ANTHROPIC_API_KEY env)
const anthropic = createAnthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const MODEL = "claude-sonnet-4-6";

type GenerateOptions = {
  maxTokens?: number;
};

export async function generate(prompt: string, { maxTokens = 500 }: GenerateOptions = {}) {
  const result = await generateText({
    model: anthropic(MODEL),
    prompt,
    maxOutputTokens: maxTokens,
  });
  return {
    text:   result.text.trim(),
    usage:  result.usage,
    model:  MODEL,
  };
}
