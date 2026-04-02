"use client";

import { useInteractions } from "./use-interactions";
import { InteractionCard } from "./interaction-card";

interface Props {
  currentUid: string;
}

export function InteractionList({ currentUid }: Props): React.JSX.Element {
  const { interactions, loading, error } = useInteractions();

  if (loading) {
    return <p className="text-sm text-gray-400">Loading…</p>;
  }
  if (error) {
    return <p className="text-sm text-red-500">{error}</p>;
  }
  if (interactions.length === 0) {
    return <p className="text-sm text-gray-400">No interactions yet.</p>;
  }

  return (
    <div className="space-y-3">
      {interactions.map((i) => (
        <InteractionCard key={i.id} interaction={i} currentUid={currentUid} />
      ))}
    </div>
  );
}
