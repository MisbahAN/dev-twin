"use client";

import { AuthGuard } from "@/features/auth/auth-guard";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { useAuth } from "@/hooks/use-auth";
import { ToastProvider } from "@/features/escalation/toast-context";
import { ToastContainer } from "@/features/escalation/toast-container";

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
      <ToastProvider>
        <div className="relative min-h-screen bg-gradient-to-br from-orange-50 via-amber-50/25 to-rose-50">
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-orange-200/30 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-amber-200/20 blur-3xl" />
          <div className="pointer-events-none absolute right-20 top-1/2 h-72 w-72 rounded-full bg-rose-200/20 blur-3xl" />
          <div className="relative z-10">
            <DashboardHeader displayName={resolvedName} role={resolvedRole} />
            <div className="mx-auto w-full max-w-5xl px-6 py-8">
              {children}
            </div>
          </div>
          <ToastContainer />
        </div>
      </ToastProvider>
    </AuthGuard>
  );
}
