import type { InteractionStatus } from "@/types";

interface Props {
  status: InteractionStatus;
}

const STATUS_STYLES: Record<InteractionStatus, string> = {
  resolved: "bg-green-100 text-green-800",
  escalated: "bg-amber-100 text-amber-700",
  overridden: "bg-blue-100 text-blue-700",
};

export function StatusBadge({ status }: Props): React.JSX.Element {
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}
