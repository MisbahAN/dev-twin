"use client";

import { useState } from "react";
import { Clock } from "lucide-react";
import { ConfidenceBadge } from "@/features/agent/confidence-badge";
import { StatusBadge } from "./status-badge";
import { MarkdownContent } from "@/components/ui/markdown-content";
import { formatRelativeTime } from "@/lib/format-time";
import type { Interaction } from "@/types";

interface Props {
  interaction: Interaction;
  usersMap: Record<string, string>;
}

function Avatar({ name, variant }: { name: string; variant: "from" | "to" }): React.JSX.Element {
  const cls = variant === "from"
    ? "bg-gradient-to-br from-orange-400 to-amber-500 text-white"
    : "bg-gradient-to-br from-blue-400 to-indigo-500 text-white";
  return (
    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${cls}`}>
      {name.charAt(0).toUpperCase()}
    </span>
  );
}

export function InteractionLogCard({ interaction, usersMap }: Props): React.JSX.Element {
  const [expanded, setExpanded] = useState(false);
  const askerName = usersMap[interaction.fromUser] ?? "?";
  const targetName = usersMap[interaction.toProfile] ?? "?";

  return (
    <div className="space-y-3 rounded-2xl border border-white/40 bg-white/50 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.06)] backdrop-blur-xl transition-all duration-150 ease-out-quart hover:bg-white/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Avatar name={askerName} variant="from" />
          <span className="text-sm font-medium text-stone-800">{askerName}</span>
          <span className="text-xs text-stone-400">&rarr;</span>
          <Avatar name={targetName} variant="to" />
          <span className="text-sm font-medium text-stone-800">{targetName}</span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <ConfidenceBadge confidence={interaction.confidence} />
          <StatusBadge status={interaction.status} />
          <span className="flex items-center gap-1 text-xs text-stone-400">
            <Clock className="h-3 w-3" />{formatRelativeTime(interaction.createdAt)}
          </span>
        </div>
      </div>
      <p className="text-sm font-medium text-stone-800">{interaction.question}</p>
      <div className={expanded ? "" : "line-clamp-3"}>
        <MarkdownContent content={interaction.humanOverride ?? interaction.response} />
      </div>
      <button
        onClick={() => setExpanded((v) => !v)}
        className="text-xs text-orange-500 transition-colors duration-150 hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
      >
        {expanded ? "Show less" : "Show more"}
      </button>
    </div>
  );
}
