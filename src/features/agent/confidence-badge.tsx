interface Props {
  confidence: number;
}

function badgeClass(confidence: number): string {
  if (confidence >= 0.7) return "bg-green-100 text-green-700";
  if (confidence >= 0.4) return "bg-yellow-100 text-yellow-700";
  return "bg-red-100 text-red-700";
}

export function ConfidenceBadge({ confidence }: Props): React.JSX.Element {
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-xs font-medium ${badgeClass(confidence)}`}
    >
      {Math.round(confidence * 100)}%
    </span>
  );
}
