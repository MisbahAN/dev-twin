"use client";

import { usePendingEscalations } from "./use-pending-escalations";
import { EscalationItem } from "./escalation-item";

interface Props {
  currentUid: string;
}

export function EscalationPanel({ currentUid }: Props): React.JSX.Element {
  const { escalations, loading } = usePendingEscalations(currentUid);

  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        <h2 className="text-lg font-semibold text-gray-900">
          Needs your review
        </h2>
        {escalations.length > 0 && (
          <span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">
            {escalations.length}
          </span>
        )}
      </div>
      {loading && <p className="text-sm text-gray-400">Loading…</p>}
      {!loading && escalations.length === 0 && (
        <p className="text-sm text-gray-400">No pending escalations.</p>
      )}
      <div className="space-y-3">
        {escalations.map((e) => (
          <EscalationItem key={e.id} interaction={e} />
        ))}
      </div>
    </div>
  );
}
