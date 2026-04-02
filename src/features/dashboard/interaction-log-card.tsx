"use client";

import { useState } from "react";
import { ConfidenceBadge } from "@/features/agent/confidence-badge";
import { MarkdownContent } from "@/components/ui/markdown-content";
import { formatRelativeTime } from "@/lib/format-time";
import type { Interaction } from "@/types";

interface Props {
  interaction: Interaction;
  usersMap: Record<string, string>;
}

export function InteractionLogCard({
  interaction,
  usersMap,
}: Props): React.JSX.Element {
  const [expanded, setExpanded] = useState(false);
  const askerName = usersMap[interaction.fromUser] ?? "Unknown";
  const targetName = usersMap[interaction.toProfile] ?? "Unknown";

  return (
    <div className="space-y-2 rounded-lg border border-gray-200 bg-white p-4">
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs text-gray-500">
          <span className="font-medium text-gray-700">{askerName}</span>
          {" → "}
          <span className="font-medium text-gray-700">{targetName}</span>
          {"'s agent"}
        </span>
        <div className="flex shrink-0 items-center gap-2">
          <ConfidenceBadge confidence={interaction.confidence} />
          {interaction.escalated && (
            <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs font-medium text-orange-700">
              escalated
            </span>
          )}
          <span className="text-xs text-gray-400">
            {formatRelativeTime(interaction.createdAt)}
          </span>
        </div>
      </div>
      <p className="line-clamp-2 text-sm font-medium text-gray-900">
        {interaction.question}
      </p>
      <div className={expanded ? "" : "line-clamp-3"}>
        <MarkdownContent content={interaction.response} />
      </div>
      <button
        onClick={() => setExpanded((v) => !v)}
        className="text-xs text-gray-400 hover:text-gray-700"
      >
        {expanded ? "Show less ↑" : "Show more ↓"}
      </button>
    </div>
  );
}
