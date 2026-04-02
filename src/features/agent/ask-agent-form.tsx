"use client";

import type { FormEvent } from "react";
import { Brain, Send } from "lucide-react";
import type { User } from "@/types";

interface Props {
  members: User[];
  targetUid: string;
  question: string;
  pending: boolean;
  onTargetChange: (uid: string) => void;
  onQuestionChange: (q: string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export function AskAgentForm({
  members, targetUid, question, pending,
  onTargetChange, onQuestionChange, onSubmit,
}: Props): React.JSX.Element {
  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="relative">
        <Brain className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <select
          value={targetUid}
          onChange={(e) => onTargetChange(e.target.value)}
          className="w-full rounded-xl border border-gray-200 bg-white py-2 pl-10 pr-3 text-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200"
        >
          {members.map((m) => (
            <option key={m.uid} value={m.uid}>{m.displayName} ({m.role})</option>
          ))}
        </select>
      </div>
      <textarea
        value={question}
        onChange={(e) => onQuestionChange(e.target.value)}
        placeholder="Ask a question…"
        required
        rows={3}
        className="w-full resize-none rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200"
      />
      <button
        type="submit"
        disabled={pending || !targetUid}
        className="flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2 text-sm font-medium text-white shadow-md transition-all duration-200 hover:bg-orange-600 hover:shadow-xl disabled:opacity-50"
      >
        <Send className="h-4 w-4" />
        {pending ? "Asking…" : "Ask agent"}
      </button>
    </form>
  );
}
