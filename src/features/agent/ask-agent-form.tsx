"use client";

import type { FormEvent } from "react";
import { Brain, Send } from "lucide-react";
import { SuggestionChips } from "./suggestion-chips";
import type { User } from "@/types";

interface Props {
  members: User[];
  targetUid: string;
  targetName: string;
  question: string;
  pending: boolean;
  onTargetChange: (uid: string) => void;
  onQuestionChange: (q: string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export function AskAgentForm({
  members, targetUid, targetName, question, pending,
  onTargetChange, onQuestionChange, onSubmit,
}: Props): React.JSX.Element {
  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="relative">
        <Brain className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
        <select
          value={targetUid}
          onChange={(e) => onTargetChange(e.target.value)}
          className="w-full rounded-xl border border-white/40 bg-white/60 py-2 pl-10 pr-3 text-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200"
        >
          {members.map((m) => (
            <option key={m.uid} value={m.uid}>
              {m.displayName} ({m.role})
            </option>
          ))}
        </select>
      </div>
      <textarea
        value={question}
        onChange={(e) => onQuestionChange(e.target.value)}
        placeholder="Ask a question..."
        required
        rows={3}
        className="w-full resize-none rounded-xl border border-white/40 bg-white/60 px-3 py-2 text-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200"
      />
      <SuggestionChips
        targetName={targetName}
        onSelect={onQuestionChange}
      />
      <button
        type="submit"
        disabled={pending || !targetUid}
        className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-sm font-medium text-white shadow-md transition-all duration-150 ease-out-quart hover:from-orange-600 hover:to-amber-600 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
      >
        <Send className="h-4 w-4" />
        {pending ? "Asking..." : "Ask agent"}
      </button>
    </form>
  );
}
