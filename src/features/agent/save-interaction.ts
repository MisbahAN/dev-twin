import { collection, addDoc, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { COLLECTIONS } from "@/lib/constants";
import type { InteractionStatus } from "@/types";

interface SaveParams {
  fromUser: string;
  toProfile: string;
  question: string;
  response: string;
  confidence: number;
  escalated: boolean;
  parentInteractionId: string | null;
}

export async function saveInteraction(params: SaveParams): Promise<string> {
  const status: InteractionStatus = params.escalated ? "escalated" : "resolved";
  const ref = await addDoc(collection(db, COLLECTIONS.INTERACTIONS), {
    fromUser: params.fromUser,
    toProfile: params.toProfile,
    question: params.question,
    response: params.response,
    confidence: params.confidence,
    escalated: params.escalated,
    humanOverride: null,
    parentInteractionId: params.parentInteractionId,
    status,
    createdAt: Timestamp.now(),
  });
  return ref.id;
}
