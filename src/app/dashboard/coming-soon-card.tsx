interface Props {
  icon: React.ElementType;
  title: string;
  description: string;
}

export function ComingSoonCard({
  icon: Icon,
  title,
  description,
}: Props): React.JSX.Element {
  return (
    <div className="relative rounded-2xl border border-white/20 bg-white/30 p-5 shadow-sm backdrop-blur-md">
      <span className="absolute right-3 top-3 rounded-full bg-gray-100/80 px-2 py-0.5 text-xs text-stone-500">
        Coming Soon
      </span>
      <Icon className="mb-3 h-6 w-6 text-stone-400" />
      <h3 className="text-sm font-medium text-stone-400">{title}</h3>
      <p className="mt-1 text-sm text-stone-400">{description}</p>
    </div>
  );
}
