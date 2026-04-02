"use client";

import { useState, useEffect, type FormEvent } from "react";
import { AskAgentForm } from "./ask-agent-form";
import { AgentResponseCard } from "./agent-response-card";
import { EscalationBanner } from "./escalation-banner";
import type { AgentResponse, User } from "@/types";

interface Props {
  members: User[];
  currentUid: string;
}

export function AskAgent({ members, currentUid }: Props): React.JSX.Element {
  const [question, setQuestion] = useState("");
  const [targetUid, setTargetUid] = useState(members[0]?.uid ?? "");
  const [result, setResult] = useState<AgentResponse | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { setTargetUid(members[0]?.uid ?? ""); }, [members]);

  const targetName = members.find((m) => m.uid === targetUid)?.displayName ?? "the developer";

  async function handleSubmit(e: FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    setError(null);
    setResult(null);
    setPending(true);
    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, targetUserId: targetUid, askingUserId: currentUid }),
      });
      if (!res.ok) throw new Error((await res.json() as { error: string }).error);
      setResult(await res.json() as AgentResponse);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="space-y-4">
      <AskAgentForm
        members={members}
        targetUid={targetUid}
        question={question}
        pending={pending}
        onTargetChange={setTargetUid}
        onQuestionChange={setQuestion}
        onSubmit={handleSubmit}
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      {result?.escalated && <EscalationBanner targetName={targetName} />}
      {result && <AgentResponseCard result={result} />}
    </div>
  );
}
