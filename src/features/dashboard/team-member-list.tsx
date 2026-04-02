import type { User } from "@/types";

const roleBadgeClass: Record<string, string> = {
  intern: "bg-blue-100 text-blue-700",
  senior: "bg-orange-100 text-orange-700",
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
    <div className="flex flex-wrap gap-4">
      {members.map((m) => (
        <div
          key={m.uid}
          className="flex flex-col items-center gap-3 rounded-2xl border border-white/20 bg-white/70 p-5 shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-[1.01] hover:shadow-xl"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-lg font-semibold text-orange-600">
            {m.displayName.charAt(0).toUpperCase()}
          </div>
          <div className="text-center">
            <p className="font-medium text-gray-900">{m.displayName}</p>
            <span className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${roleBadgeClass[m.role] ?? "bg-gray-100 text-gray-600"}`}>
              {m.role}
            </span>
          </div>
          <button
            onClick={() => onSelect(m.uid, m.displayName)}
            className="rounded-xl border border-orange-300 px-3 py-1.5 text-xs font-medium text-orange-600 transition-all duration-200 hover:bg-orange-50"
          >
            View profile
          </button>
        </div>
      ))}
    </div>
  );
}
