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
      <div className="relative z-10 h-full w-full max-w-md overflow-y-auto bg-white/90 p-6 shadow-2xl backdrop-blur-md">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-serif text-xl font-semibold text-gray-900">{displayName}</h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-orange-300 text-orange-500 transition-all duration-200 hover:bg-orange-50"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {loading && <p className="text-sm text-gray-400">Loading…</p>}
        {!loading && !profile && (
          <p className="text-sm text-gray-400">No profile data found.</p>
        )}
        {profile && <ProfileContent profile={profile} />}
      </div>
    </div>
  );
}
