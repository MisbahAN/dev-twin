"use client";

import { useState } from "react";
import { ConfidenceBadge } from "@/features/agent/confidence-badge";
import { approveEscalation, overrideEscalation } from "./escalation-actions";
import type { Interaction } from "@/types";

interface Props {
  interaction: Interaction;
}

export function EscalationItem({ interaction }: Props): React.JSX.Element {
  const [overrideMode, setOverrideMode] = useState(false);
  const [overrideText, setOverrideText] = useState("");
  const [pending, setPending] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  async function run(action: () => Promise<void>): Promise<void> {
    setActionError(null);
    setPending(true);
    try { await action(); } catch { setActionError("Action failed. Try again."); } finally { setPending(false); }
  }

  return (
    <div className="space-y-3 rounded-lg border border-yellow-200 bg-yellow-50 p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium text-gray-900">{interaction.question}</p>
        <ConfidenceBadge confidence={interaction.confidence} />
      </div>
      <p className="text-sm leading-relaxed text-gray-600">{interaction.response}</p>
      {overrideMode ? (
        <div className="space-y-2">
          <textarea
            value={overrideText}
            onChange={(e) => setOverrideText(e.target.value)}
            placeholder="Type your answer…"
            rows={3}
            className="w-full resize-none rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
          <div className="flex gap-2">
            <button
              onClick={() => run(() => overrideEscalation(interaction.id, overrideText.trim()))}
              disabled={pending || !overrideText.trim()}
              className="rounded-md bg-gray-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-gray-800 disabled:opacity-50"
            >
              {pending ? "Saving…" : "Save override"}
            </button>
            <button
              onClick={() => setOverrideMode(false)}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex gap-2">
          <button
            onClick={() => run(() => approveEscalation(interaction.id))}
            disabled={pending}
            className="rounded-md bg-gray-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-gray-800 disabled:opacity-50"
          >
            {pending ? "Saving…" : "Approve"}
          </button>
          <button
            onClick={() => setOverrideMode(true)}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
          >
            Override
          </button>
        </div>
      )}
      {actionError && <p className="text-xs text-red-600">{actionError}</p>}
    </div>
  );
}
