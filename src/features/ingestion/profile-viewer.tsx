"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { useDeveloperProfile } from "./use-developer-profile";
import { ProfileContent } from "./profile-content";

interface Props {
  uid: string;
  displayName: string;
  onClose: () => void;
}

export function ProfileViewer({
  uid,
  displayName,
  onClose,
}: Props): React.JSX.Element {
  const { profile, loading } = useDeveloperProfile(uid);

  useEffect(() => {
    const handler = (e: KeyboardEvent): void => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 flex h-full w-full max-w-md flex-col overflow-y-auto bg-white/60 shadow-2xl backdrop-blur-2xl">
        <div className="h-1 w-full rounded-full bg-gradient-to-r from-orange-400 to-amber-400" />
        <div className="flex-1 p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold text-stone-800">{displayName}</h2>
            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 text-stone-500 transition-all duration-150 ease-out-quart hover:bg-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          {loading && <p className="text-sm text-stone-400">Loading…</p>}
          {!loading && !profile && (
            <p className="text-sm text-stone-400">No profile data found.</p>
          )}
          {profile && <ProfileContent profile={profile} />}
        </div>
      </div>
    </div>
  );
}
