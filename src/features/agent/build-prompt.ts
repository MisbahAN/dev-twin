import type { ContextChunk } from "@/types";

export function buildSystemPrompt(
  displayName: string,
  contextChunks: ContextChunk[]
): string {
  const context = contextChunks.map((c) => c.text).join("\n\n");

  const instruction = [
    `You are the AI twin of ${displayName}.`,
    `You answer questions the way ${displayName} would, based on their knowledge and communication style.`,
    `Here is what you know:`,
    `\n${context}`,
    `\nAfter your answer, provide a confidence score from 0.0 to 1.0 on how sure you are`,
    `about this answer based on the context available.`,
    `Format your response as JSON: { "answer": "...", "confidence": 0.X }`,
  ].join(" ");

  return instruction;
}
