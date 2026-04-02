import type { LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function ComingSoonCard({
  icon: Icon,
  title,
  description,
}: Props): React.JSX.Element {
  return (
    <div className="relative rounded-2xl border border-white/20 bg-white/70 p-5 opacity-60 shadow-lg backdrop-blur-md">
      <span className="absolute right-3 top-3 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
        Coming Soon
      </span>
      <Icon className="mb-3 h-6 w-6 text-gray-400" />
      <h3 className="font-medium text-gray-900">{title}</h3>
      <p className="mt-1 text-sm text-gray-500">{description}</p>
    </div>
  );
}
