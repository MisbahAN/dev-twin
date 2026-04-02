import { NextResponse } from "next/server";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { COLLECTIONS, CONFIDENCE_THRESHOLD } from "@/lib/constants";
import { getAnthropicClient } from "@/lib/anthropic";
import { buildSystemPrompt } from "@/features/agent/build-prompt";
import { saveInteraction } from "@/features/agent/save-interaction";
import type { DeveloperProfile } from "@/types";

interface RequestBody {
  question: string;
  targetUserId: string;
  askingUserId: string;
  previousContext?: { question: string; answer: string } | null;
  parentInteractionId?: string | null;
}

export async function POST(req: Request): Promise<NextResponse> {
  try {
    const {
      question, targetUserId, askingUserId,
      previousContext = null, parentInteractionId = null,
    }: RequestBody = await req.json();

    const [profileSnap, userSnap] = await Promise.all([
      getDoc(doc(db, COLLECTIONS.DEVELOPER_PROFILES, targetUserId)),
      getDoc(doc(db, COLLECTIONS.USERS, targetUserId)),
    ]);
    if (!profileSnap.exists() || !userSnap.exists()) {
      return NextResponse.json({ error: "Profile not found" }, { status: 404 });
    }

    const profile = profileSnap.data() as DeveloperProfile;
    const displayName = userSnap.data().displayName as string;
    const systemPrompt = buildSystemPrompt(displayName, profile.contextChunks);

    const msg = await getAnthropicClient().messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: systemPrompt,
      messages: [
        ...(previousContext ? [
          { role: "user" as const, content: previousContext.question },
          { role: "assistant" as const, content: JSON.stringify({ answer: previousContext.answer, confidence: 1.0 }) },
        ] : []),
        { role: "user" as const, content: question },
      ],
    });

    const firstBlock = msg.content[0];
    const rawText = firstBlock?.type === "text" ? firstBlock.text : "";
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json({ error: "Malformed LLM response" }, { status: 500 });
    }

    const { answer, confidence } = JSON.parse(jsonMatch[0]) as {
      answer: string;
      confidence: number;
    };
    const escalated = confidence < CONFIDENCE_THRESHOLD;

    const id = await saveInteraction({
      fromUser: askingUserId, toProfile: targetUserId,
      question, response: answer, confidence, escalated,
      parentInteractionId,
    });

    return NextResponse.json({ response: answer, confidence, escalated, id });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
