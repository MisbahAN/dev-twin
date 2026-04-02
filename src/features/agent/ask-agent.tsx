"use client";

import { useState, useEffect, type FormEvent } from "react";
import { CornerDownLeft } from "lucide-react";
import { AskAgentForm } from "./ask-agent-form";
import { AgentResponseCard } from "./agent-response-card";
import { EscalationBanner } from "./escalation-banner";
import { TypingIndicator } from "./typing-indicator";
import { useFollowUp } from "./use-follow-up";
import type { AgentResponse, User } from "@/types";

interface Props { members: User[]; currentUid: string; externalTargetUid?: string }

export function AskAgent({ members, currentUid, externalTargetUid }: Props): React.JSX.Element {
  const [question, setQuestion] = useState("");
  const [targetUid, setTargetUid] = useState(members[0]?.uid ?? "");
  const [result, setResult] = useState<AgentResponse | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { prevContext, startFollowUp, clearFollowUp } = useFollowUp();

  useEffect(() => { setTargetUid(members[0]?.uid ?? ""); }, [members]);
  useEffect(() => { if (externalTargetUid) setTargetUid(externalTargetUid); }, [externalTargetUid]);

  const targetName =
    members.find((m) => m.uid === targetUid)?.displayName ?? "the developer";

  async function handleSubmit(e: FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    setError(null); setResult(null); setPending(true);
    try {
      const body = {
        question, targetUserId: targetUid, askingUserId: currentUid,
        previousContext: prevContext
          ? { question: prevContext.question, answer: prevContext.answer }
          : null,
        parentInteractionId: prevContext?.interactionId ?? null,
      };
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error((await res.json() as { error: string }).error);
      const data = await res.json() as AgentResponse;
      setResult(data);
      clearFollowUp();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally { setPending(false); }
  }

  function handleFollowUp(): void {
    if (!result) return;
    startFollowUp({ question, answer: result.response, interactionId: result.id });
    setQuestion(""); setResult(null);
  }

  return (
    <div className="space-y-4">
      <AskAgentForm
        members={members} targetUid={targetUid} targetName={targetName}
        question={question} pending={pending}
        onTargetChange={setTargetUid} onQuestionChange={setQuestion}
        onSubmit={handleSubmit}
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      {pending && <TypingIndicator targetName={targetName} />}
      {result?.escalated && <EscalationBanner targetName={targetName} />}
      {result && <AgentResponseCard result={result} />}
      {result && (
        <button type="button" onClick={handleFollowUp}
          className="flex items-center gap-1 text-sm font-medium text-orange-600 transition-colors duration-150 hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300">
          <CornerDownLeft className="h-4 w-4" /> Follow up
        </button>
      )}
    </div>
  );
}
