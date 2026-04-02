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
  intern: "bg-orange-100 text-orange-700",
  senior: "bg-purple-100 text-purple-700",
  qa: "bg-teal-100 text-teal-700",
};

export function DashboardHeader({ displayName, role }: Props): React.JSX.Element {
  const router = useRouter();

  async function handleLogout(): Promise<void> {
    await signOut(auth);
    router.replace("/login");
  }

  return (
    <header className="sticky top-3 z-40 mx-auto mt-3 flex w-fit items-center gap-4 rounded-full border border-white/30 bg-white/40 px-4 py-1.5 shadow-sm backdrop-blur-xl">
      <div className="flex items-center gap-2">
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-100">
          <User className="h-3 w-3 text-orange-600" />
        </div>
        <span className="text-xs font-medium text-stone-800">{displayName}</span>
        <span className={`flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-medium ${roleBadgeClass[role]}`}>
          <BadgeCheck className="h-2.5 w-2.5" />
          {role}
        </span>
      </div>
      <div className="h-3.5 w-px bg-stone-300/50" />
      <button
        onClick={handleLogout}
        className="flex items-center gap-1 rounded-md px-1.5 py-1 text-[11px] text-stone-500 transition-colors duration-150 ease-out-quart hover:text-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
      >
        <LogOut className="h-2.5 w-2.5" />
        Sign out
      </button>
    </header>
  );
}
