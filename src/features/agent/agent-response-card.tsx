import { ConfidenceBadge } from "./confidence-badge";
import { MarkdownContent } from "@/components/ui/markdown-content";
import type { AgentResponse } from "@/types";

interface Props {
  result: AgentResponse;
}

export function AgentResponseCard({ result }: Props): React.JSX.Element {
  return (
    <div className="space-y-3 rounded-2xl border border-white/20 bg-white/70 p-5 shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-[1.01]">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-gray-700">Response</span>
        <ConfidenceBadge confidence={result.confidence} />
        {result.escalated && (
          <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-medium text-orange-700">
            escalated
          </span>
        )}
      </div>
      <MarkdownContent content={result.response} />
    </div>
  );
}
