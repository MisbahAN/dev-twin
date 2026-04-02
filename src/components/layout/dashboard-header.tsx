"use client";

import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { User, LogOut, BadgeCheck } from "lucide-react";
import { auth } from "@/lib/firebase";
import type { UserRole } from "@/types";

interface Props {
  displayName: string;
  role: UserRole;
}

const roleBadgeClass: Record<UserRole, string> = {
  intern: "bg-blue-100 text-blue-700",
  senior: "bg-orange-100 text-orange-700",
};

export function DashboardHeader({ displayName, role }: Props): React.JSX.Element {
  const router = useRouter();

  async function handleLogout(): Promise<void> {
    await signOut(auth);
    router.replace("/login");
  }

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between border-b border-white/20 bg-white/80 px-6 py-4 shadow-sm backdrop-blur-md">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100">
          <User className="h-4 w-4 text-orange-600" />
        </div>
        <span className="font-semibold text-gray-900">{displayName}</span>
        <span className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${roleBadgeClass[role]}`}>
          <BadgeCheck className="h-3 w-3" />
          {role}
        </span>
      </div>
      <button
        onClick={handleLogout}
        className="flex items-center gap-1.5 rounded-xl border border-orange-300 px-3 py-1.5 text-sm text-orange-600 transition-all duration-200 hover:bg-orange-50"
      >
        <LogOut className="h-3.5 w-3.5" />
        Sign out
      </button>
    </header>
  );
}
