"use client";

interface Props {
  targetName: string;
}

export function TypingIndicator({
  targetName,
}: Props): React.JSX.Element {
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-1">
        <span
          className="h-2 w-2 animate-bounce rounded-full bg-orange-400"
          style={{ animationDelay: "0ms" }}
        />
        <span
          className="h-2 w-2 animate-bounce rounded-full bg-orange-400"
          style={{ animationDelay: "150ms" }}
        />
        <span
          className="h-2 w-2 animate-bounce rounded-full bg-orange-400"
          style={{ animationDelay: "300ms" }}
        />
      </div>
      <span className="text-sm italic text-gray-500">
        {targetName}&apos;s agent is thinking...
      </span>
    </div>
  );
}
