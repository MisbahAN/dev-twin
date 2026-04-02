import type { Timestamp } from "firebase/firestore";

export type UserRole = "intern" | "senior" | "qa";

export interface User {
  uid: string;
  role: UserRole;
  displayName: string;
  email: string;
  createdAt: Timestamp;
}

export interface ContextChunk {
  text: string;
  source: string;
  timestamp: string;
}

export interface DeveloperProfile {
  displayName: string;
  sources: string[];
  contextChunks: ContextChunk[];
  lastUpdated: Timestamp;
}

export type InteractionStatus = "resolved" | "escalated" | "overridden";

export interface Interaction {
  id: string;
  fromUser: string;
  toProfile: string;
  question: string;
  response: string;
  confidence: number;
  escalated: boolean;
  humanOverride: string | null;
  parentInteractionId: string | null;
  status: InteractionStatus;
  createdAt: Timestamp;
}

export interface AgentResponse {
  response: string;
  confidence: number;
  escalated: boolean;
  id: string;
}
