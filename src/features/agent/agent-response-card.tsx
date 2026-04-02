import { ConfidenceBadge } from "./confidence-badge";
import { MarkdownContent } from "@/components/ui/markdown-content";
import type { AgentResponse } from "@/types";

interface Props {
  result: AgentResponse;
}

export function AgentResponseCard({ result }: Props): React.JSX.Element {
  return (
    <div className="space-y-3 rounded-lg border border-gray-200 bg-white p-4">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-gray-700">Response</span>
        <ConfidenceBadge confidence={result.confidence} />
        {result.escalated && (
          <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs font-medium text-orange-700">
            escalated
          </span>
        )}
      </div>
      <MarkdownContent content={result.response} />
    </div>
  );
}
