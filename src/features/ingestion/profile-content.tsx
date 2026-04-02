import { Database, Layers, RefreshCw, AlignLeft } from "lucide-react";
import { formatRelativeTime } from "@/lib/format-time";
import type { DeveloperProfile } from "@/types";

interface Props {
  profile: DeveloperProfile;
}

export function ProfileContent({ profile }: Props): React.JSX.Element {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-stone-400">
          <Database className="h-3.5 w-3.5" />Sources
        </p>
        <div className="flex flex-wrap gap-1">
          {profile.sources.map((s) => (
            <span key={s} className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs text-orange-700">
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-8">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-stone-400">
            <Layers className="h-3.5 w-3.5" />Context chunks
          </p>
          <p className="mt-1 text-2xl font-semibold text-stone-900">
            {profile.contextChunks.length}
          </p>
        </div>
        <div>
          <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-stone-400">
            <RefreshCw className="h-3.5 w-3.5" />Last updated
          </p>
          <p className="mt-1 text-sm text-stone-700">
            {formatRelativeTime(profile.lastUpdated)}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-stone-400">
          <AlignLeft className="h-3.5 w-3.5" />Recent context
        </p>
        {profile.contextChunks.slice(0, 3).map((chunk, i) => (
          <div key={i} className="rounded-xl border border-white/30 bg-white/40 p-3 shadow-sm">
            <p className="mb-1 text-xs text-orange-500">{chunk.source}</p>
            <p className="line-clamp-2 text-sm text-stone-700">{chunk.text}</p>
          </div>
        ))}
      </div>

      <p className="text-xs text-stone-400">
        Context is automatically synced from Slack, ADO, and other connected sources.
      </p>
    </div>
  );
}
