"use client";

import { useState } from "react";

interface PrevContext {
  question: string;
  answer: string;
  interactionId: string;
}

interface FollowUpState {
  prevContext: PrevContext | null;
  startFollowUp: (ctx: PrevContext) => void;
  clearFollowUp: () => void;
}

export function useFollowUp(): FollowUpState {
  const [prevContext, setPrevContext] = useState<PrevContext | null>(null);

  function startFollowUp(ctx: PrevContext): void {
    setPrevContext(ctx);
  }

  function clearFollowUp(): void {
    setPrevContext(null);
  }

  return { prevContext, startFollowUp, clearFollowUp };
}
