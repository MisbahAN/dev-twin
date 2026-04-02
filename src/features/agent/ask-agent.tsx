"use client";

import { useState, useEffect, type FormEvent } from "react";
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

  const targetName =
    members.find((m) => m.uid === targetUid)?.displayName ?? "the developer";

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
      <form onSubmit={handleSubmit} className="space-y-3">
        <select
          value={targetUid}
          onChange={(e) => setTargetUid(e.target.value)}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
        >
          {members.map((m) => (
            <option key={m.uid} value={m.uid}>
              {m.displayName} ({m.role})
            </option>
          ))}
        </select>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question…"
          required
          rows={3}
          className="w-full resize-none rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
        />
        <button
          type="submit"
          disabled={pending || !targetUid}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
        >
          {pending ? "Asking…" : "Ask agent"}
        </button>
      </form>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {result?.escalated && <EscalationBanner targetName={targetName} />}
      {result && <AgentResponseCard result={result} />}
    </div>
  );
}
