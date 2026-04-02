"use client";

import { Bell } from "lucide-react";
import { usePendingEscalations } from "./use-pending-escalations";
import { EscalationItem } from "./escalation-item";
import { SectionHeader } from "@/components/ui/section-header";

interface Props {
  currentUid: string;
}

export function EscalationPanel({ currentUid }: Props): React.JSX.Element {
  const { escalations, loading } = usePendingEscalations(currentUid);

  return (
    <div>
      <SectionHeader
        icon={Bell}
        title="Needs your review"
        badge={escalations.length}
      />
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
