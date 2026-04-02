"use client";

import { useState } from "react";
import { MessageSquare, Clock, AlertTriangle } from "lucide-react";
import { ConfidenceBadge } from "@/features/agent/confidence-badge";
import { MarkdownContent } from "@/components/ui/markdown-content";
import { formatRelativeTime } from "@/lib/format-time";
import type { Interaction } from "@/types";

interface Props {
  interaction: Interaction;
  usersMap: Record<string, string>;
}

function Avatar({ name, variant }: { name: string; variant: "from" | "to" }): React.JSX.Element {
  const cls = variant === "from" ? "bg-orange-100 text-orange-600" : "bg-blue-100 text-blue-600";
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
    <div className="space-y-3 rounded-2xl border border-white/20 bg-white/70 p-5 shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-[1.01]">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4 shrink-0 text-orange-400" />
          <Avatar name={askerName} variant="from" />
          <span className="text-xs font-medium text-gray-700">{askerName}</span>
          <span className="text-xs text-gray-400">→</span>
          <Avatar name={targetName} variant="to" />
          <span className="text-xs font-medium text-gray-700">{targetName}&apos;s agent</span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <ConfidenceBadge confidence={interaction.confidence} />
          {interaction.escalated && (
            <span className="flex items-center gap-1 rounded-full bg-orange-100 px-2 py-0.5 text-xs font-medium text-orange-700">
              <AlertTriangle className="h-3 w-3" />escalated
            </span>
          )}
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <Clock className="h-3 w-3" />{formatRelativeTime(interaction.createdAt)}
          </span>
        </div>
      </div>
      <p className="text-sm font-medium text-gray-900">{interaction.question}</p>
      <div className={expanded ? "" : "line-clamp-3"}>
        <MarkdownContent content={interaction.response} />
      </div>
      <button
        onClick={() => setExpanded((v) => !v)}
        className="text-xs text-orange-500 transition-colors hover:text-orange-700"
      >
        {expanded ? "Show less ↑" : "Show more ↓"}
      </button>
    </div>
  );
}
