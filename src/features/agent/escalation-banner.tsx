interface Props {
  targetName: string;
}

export function EscalationBanner({ targetName }: Props): React.JSX.Element {
  return (
    <div className="rounded-md border border-yellow-200 bg-yellow-50 px-4 py-3 text-sm text-yellow-800">
      This answer has been flagged for review by{" "}
      <span className="font-medium">{targetName}</span>.
    </div>
  );
}
