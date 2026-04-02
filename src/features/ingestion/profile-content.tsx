import { formatRelativeTime } from "@/lib/format-time";
import type { DeveloperProfile } from "@/types";

interface Props {
  profile: DeveloperProfile;
}

export function ProfileContent({ profile }: Props): React.JSX.Element {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
          Sources
        </p>
        <div className="flex flex-wrap gap-1">
          {profile.sources.map((s) => (
            <span
              key={s}
              className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            Context chunks
          </p>
          <p className="text-2xl font-semibold text-gray-900">
            {profile.contextChunks.length}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            Last updated
          </p>
          <p className="mt-0.5 text-sm text-gray-700">
            {formatRelativeTime(profile.lastUpdated)}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
          Recent context
        </p>
        {profile.contextChunks.slice(0, 3).map((chunk, i) => (
          <div key={i} className="rounded-md bg-gray-50 p-3">
            <p className="mb-1 text-xs text-gray-400">{chunk.source}</p>
            <p className="line-clamp-2 text-sm text-gray-700">{chunk.text}</p>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-400">
        Context is automatically synced from Slack, ADO, and other connected
        sources.
      </p>
    </div>
  );
}
