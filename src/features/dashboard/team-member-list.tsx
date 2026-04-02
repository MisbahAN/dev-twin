import type { User } from "@/types";

const roleBadgeClass: Record<string, string> = {
  intern: "bg-orange-100 text-orange-700",
  senior: "bg-purple-100 text-purple-700",
  qa: "bg-teal-100 text-teal-700",
};

interface Props {
  members: User[];
  onSelect: (uid: string, displayName: string) => void;
  onAsk?: (uid: string) => void;
}

export function TeamMemberList({
  members,
  onSelect,
  onAsk,
}: Props): React.JSX.Element {
  return (
    <div className="flex gap-4 overflow-x-auto pb-2">
      {members.map((m) => (
        <div
          key={m.uid}
          className="flex w-48 shrink-0 flex-col items-center gap-2.5 rounded-2xl border border-white/40 bg-white/50 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.06)] backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:shadow-xl"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-amber-500 text-lg font-bold text-white shadow-md">
            {m.displayName.charAt(0).toUpperCase()}
          </div>
          <p className="text-sm font-medium text-stone-800">{m.displayName}</p>
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${roleBadgeClass[m.role] ?? "bg-stone-100 text-stone-600"}`}>
            {m.role}
          </span>
          <button
            onClick={() => onAsk ? onAsk(m.uid) : onSelect(m.uid, m.displayName)}
            className="text-xs font-medium text-orange-500 transition-colors duration-150 hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:rounded"
          >
            Ask agent &rarr;
          </button>
        </div>
      ))}
    </div>
  );
}
