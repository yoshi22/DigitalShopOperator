import { generateText } from "ai";
import { createAnthropic } from "@ai-sdk/anthropic";

// Use Vercel AI Gateway in production (set via ANTHROPIC_API_KEY env)
const anthropic = createAnthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const MODEL = "claude-sonnet-4-6";

/**
 * Generate text using Claude via Vercel AI Gateway
 * @param {string} prompt
 * @param {{ maxTokens?: number }} options
 * @returns {{ text: string, usage: object }}
 */
export async function generate(prompt, { maxTokens = 500 } = {}) {
  const result = await generateText({
    model: anthropic(MODEL),
    prompt,
    maxTokens,
  });
  return {
    text:   result.text.trim(),
    usage:  result.usage,
    model:  MODEL,
  };
}
