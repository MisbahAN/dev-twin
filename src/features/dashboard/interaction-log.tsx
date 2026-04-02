"use client";

import { useState } from "react";
import { useInteractions } from "@/hooks/use-interactions";
import { InteractionLogCard } from "./interaction-log-card";
import type { Interaction } from "@/types";

type Filter = "all" | "by-me" | "to-me";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "by-me", label: "Asked by me" },
  { value: "to-me", label: "Asked to my agent" },
];

interface Props {
  currentUid: string;
  usersMap: Record<string, string>;
}

function applyFilter(
  interactions: Interaction[],
  filter: Filter,
  uid: string
): Interaction[] {
  if (filter === "by-me") return interactions.filter((i) => i.fromUser === uid);
  if (filter === "to-me") return interactions.filter((i) => i.toProfile === uid);
  return interactions;
}

export function InteractionLog({
  currentUid,
  usersMap,
}: Props): React.JSX.Element {
  const [filter, setFilter] = useState<Filter>("all");
  const { interactions, loading, error } = useInteractions(currentUid);
  const filtered = applyFilter(interactions, filter, currentUid);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-150 ease-out-quart focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 ${
              filter === f.value
                ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-sm"
                : "bg-white/50 text-stone-600 hover:bg-white/70"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      {loading && <p className="text-sm text-stone-400">Loading…</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}
      {!loading && !error && filtered.length === 0 && (
        <p className="text-sm text-stone-400">No interactions yet.</p>
      )}
      <div className="space-y-3">
        {filtered.map((i) => (
          <InteractionLogCard key={i.id} interaction={i} usersMap={usersMap} />
        ))}
      </div>
    </div>
  );
}
