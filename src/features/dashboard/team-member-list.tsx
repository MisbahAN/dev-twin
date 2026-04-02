import type { User } from "@/types";

const roleBadgeClass: Record<string, string> = {
  intern: "bg-blue-100 text-blue-700",
  senior: "bg-purple-100 text-purple-700",
};

interface Props {
  members: User[];
  onSelect: (uid: string, displayName: string) => void;
}

export function TeamMemberList({
  members,
  onSelect,
}: Props): React.JSX.Element {
  return (
    <div className="space-y-2">
      {members.map((m) => (
        <button
          key={m.uid}
          onClick={() => onSelect(m.uid, m.displayName)}
          className="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3 text-left hover:bg-gray-50"
        >
          <div className="flex items-center gap-3">
            <span className="font-medium text-gray-900">{m.displayName}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-medium ${roleBadgeClass[m.role]}`}
            >
              {m.role}
            </span>
          </div>
          <span className="text-xs text-gray-400">View profile →</span>
        </button>
      ))}
    </div>
  );
}
