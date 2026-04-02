"use client";

import { useContext } from "react";
import { Bell } from "lucide-react";
import { ToastContext } from "./toast-context";

export function ToastContainer(): React.JSX.Element {
  const { toasts, removeToast } = useContext(ToastContext);

  if (toasts.length === 0) return <></>;

  return (
    <div className="fixed right-4 top-4 z-50 flex flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={
            "animate-in slide-in-from-right fade-in " +
            "rounded-2xl border border-white/20 border-l-4 " +
            "border-l-orange-500 bg-white/70 px-4 py-3 " +
            "shadow-lg backdrop-blur-md " +
            "flex items-center gap-3 min-w-[280px] max-w-sm"
          }
          role="alert"
        >
          <Bell className="h-5 w-5 shrink-0 text-orange-500" />
          <p className="text-sm font-medium text-gray-800">
            {toast.message}
          </p>
          <button
            onClick={() => removeToast(toast.id)}
            className="ml-auto text-gray-400 hover:text-gray-600"
            aria-label="Dismiss"
          >
            &times;
          </button>
        </div>
      ))}
    </div>
  );
}
