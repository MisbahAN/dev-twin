"use client";

import { AuthGuard } from "@/features/auth/auth-guard";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { useAuth } from "@/hooks/use-auth";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  const { displayName, role } = useAuth();
  const resolvedName = displayName ?? "";
  const resolvedRole = role ?? "intern";

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
        <DashboardHeader displayName={resolvedName} role={resolvedRole} />
        <div className="mx-auto w-full max-w-5xl px-6 py-8">
          {children}
        </div>
      </div>
    </AuthGuard>
  );
}
