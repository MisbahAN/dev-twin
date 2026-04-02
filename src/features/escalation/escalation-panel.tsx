"use client";

import { useContext, useEffect, useRef } from "react";
import { Bell, CheckCircle } from "lucide-react";
import { usePendingEscalations } from "./use-pending-escalations";
import { EscalationItem } from "./escalation-item";
import { SectionHeader } from "@/components/ui/section-header";
import { ToastContext } from "./toast-context";

interface Props {
  currentUid: string;
}

export function EscalationPanel({ currentUid }: Props): React.JSX.Element {
  const { escalations, loading } = usePendingEscalations(currentUid);
  const { addToast } = useContext(ToastContext);
  const prevIdsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (loading) return;
    const currentIds = new Set(escalations.map((e) => e.id));
    currentIds.forEach((id) => {
      if (!prevIdsRef.current.has(id)) {
        addToast("New escalation needs your review");
      }
    });
    prevIdsRef.current = currentIds;
  }, [escalations, loading, addToast]);

  return (
    <div>
      <SectionHeader
        icon={Bell}
        title="Needs your review"
        badge={escalations.length}
      />
      {loading && <p className="text-sm text-stone-400">Loading…</p>}
      {!loading && escalations.length === 0 && (
        <div className="flex flex-col items-center gap-2 py-6">
          <CheckCircle className="h-6 w-6 text-green-400" />
          <p className="text-sm italic text-stone-400">
            All caught up — no pending reviews
          </p>
        </div>
      )}
      <div className="space-y-3">
        {escalations.map((e) => (
          <EscalationItem key={e.id} interaction={e} />
        ))}
      </div>
    </div>
  );
}
