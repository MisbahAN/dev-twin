"use client";

import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import type { UserRole } from "@/types";

interface Props {
  displayName: string;
  role: UserRole;
}

const roleBadgeClass: Record<UserRole, string> = {
  intern: "bg-blue-100 text-blue-700",
  senior: "bg-purple-100 text-purple-700",
};

export function DashboardHeader({ displayName, role }: Props): React.JSX.Element {
  const router = useRouter();

  async function handleLogout(): Promise<void> {
    await signOut(auth);
    router.replace("/login");
  }

  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
      <div className="flex items-center gap-3">
        <span className="font-semibold text-gray-900">{displayName}</span>
        <span
          className={`rounded-full px-2 py-0.5 text-xs font-medium ${roleBadgeClass[role]}`}
        >
          {role}
        </span>
      </div>
      <button
        onClick={handleLogout}
        className="text-sm text-gray-500 hover:text-gray-900"
      >
        Sign out
      </button>
    </header>
  );
}
