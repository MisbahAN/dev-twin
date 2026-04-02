import type { LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  title: string;
  description?: string;
  badge?: number;
}

export function SectionHeader({
  icon: Icon,
  title,
  description,
  badge,
}: Props): React.JSX.Element {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-2">
        <Icon className="h-5 w-5 text-orange-500" />
        <h2 className="font-serif text-xl font-bold text-stone-800">{title}</h2>
        {badge !== undefined && badge > 0 && (
          <span className="rounded-full bg-orange-500 px-2.5 py-0.5 text-xs font-bold text-white">
            {badge}
          </span>
        )}
      </div>
      <div className="mt-1 h-0.5 w-12 rounded-full bg-gradient-to-r from-orange-400 to-amber-400" />
      {description && (
        <p className="mt-2 text-sm text-stone-500">{description}</p>
      )}
    </div>
  );
}
