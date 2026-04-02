"use client";

import { useEffect } from "react";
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
        className="absolute inset-0 bg-black/30"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">{displayName}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700"
            aria-label="Close"
          >
            ✕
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
