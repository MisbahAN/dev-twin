import Anthropic from "@anthropic-ai/sdk";

export function getAnthropicClient(): Anthropic {
  const apiKey = process.env.DEV_TWIN_ANTHROPIC_KEY;
  if (!apiKey) {
    throw new Error(
      "DEV_TWIN_ANTHROPIC_KEY is not set. Check .env.local."
    );
  }
  return new Anthropic({ apiKey });
}
