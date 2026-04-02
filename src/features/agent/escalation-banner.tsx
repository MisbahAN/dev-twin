import { AlertTriangle } from "lucide-react";

interface Props {
  targetName: string;
}

export function EscalationBanner({ targetName }: Props): React.JSX.Element {
  return (
    <div className="flex items-center gap-2 rounded-2xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm text-orange-800">
      <AlertTriangle className="h-4 w-4 shrink-0" />
      <span>
        This answer has been flagged for review by{" "}
        <span className="font-medium">{targetName}</span>.
      </span>
    </div>
  );
}
