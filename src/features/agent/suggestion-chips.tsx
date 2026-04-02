"use client";

const SUGGESTIONS: Record<string, string[]> = {
  Sam: [
    "How do I set up my local dev environment?",
    "What's the PR approval process?",
    "How should I structure a new service?",
    "How do you approach debugging?",
  ],
  Misbah: [
    "What's the status on the API refactor?",
    "How did you fix the flaky CI test?",
    "What bugs are you working on?",
    "How does the repository pattern work here?",
  ],
};

interface Props {
  targetName: string;
  onSelect: (text: string) => void;
}

export function SuggestionChips({
  targetName,
  onSelect,
}: Props): React.JSX.Element | null {
  const chips = SUGGESTIONS[targetName];
  if (!chips) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {chips.map((chip) => (
        <button
          key={chip}
          type="button"
          onClick={() => onSelect(chip)}
          className="rounded-full border border-orange-200/50 bg-white/60 px-3 py-1 text-xs text-orange-600 transition-all duration-150 hover:bg-orange-50/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
        >
          {chip}
        </button>
      ))}
    </div>
  );
}
