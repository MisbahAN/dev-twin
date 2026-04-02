import { ConfidenceBadge } from "@/features/agent/confidence-badge";
import type { Interaction } from "@/types";

interface Props {
  interaction: Interaction;
  currentUid: string;
}

export function InteractionCard({
  interaction,
  currentUid,
}: Props): React.JSX.Element {
  const isAsker = interaction.fromUser === currentUid;
  const direction = isAsker ? "You asked" : "Asked to your agent";

  return (
    <div className="space-y-2 rounded-lg border border-gray-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400">{direction}</span>
        <ConfidenceBadge confidence={interaction.confidence} />
      </div>
      <p className="text-sm font-medium text-gray-900">{interaction.question}</p>
      <p className="text-sm leading-relaxed text-gray-600">
        {interaction.response}
      </p>
      {interaction.escalated && (
        <span className="inline-block rounded-full bg-orange-100 px-2 py-0.5 text-xs font-medium text-orange-700">
          escalated
        </span>
      )}
    </div>
  );
}
