"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { schemes } from "../data/schemes";

const STORAGE_KEY = "govguide_seen_scheme_ids";

type NotificationContextValue = {
  notifyNewSchemes: (newCount: number, schemeNames: string[]) => void;
  dismissNotification: () => void;
};

const NotificationContext = createContext<NotificationContextValue | null>(null);

export function useNotifications() {
  const ctx = useContext(NotificationContext);
  if (!ctx) return { notifyNewSchemes: () => {}, dismissNotification: () => {} };
  return ctx;
}

export function NotificationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const schemeIds = schemes.map((s) => s.id);
  const [toast, setToast] = useState<{
    count: number;
    newIds: string[];
  } | null>(null);

  const dismissNotification = useCallback(() => {
    setToast(null);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(schemeIds));
    } catch {
      // ignore
    }
  }, [schemeIds]);

  const notifyNewSchemes = useCallback((newCount: number, schemeNames: string[]) => {
    setToast((t) => (t ? t : { count: newCount, newIds: schemeNames }));
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const seen: string[] = raw ? JSON.parse(raw) : [];
      const seenSet = new Set(seen);
      const newIds = schemeIds.filter((id) => !seenSet.has(id));
      // Only notify when there are new schemes AND user has visited before (has seen some)
      if (newIds.length > 0 && seen.length > 0) {
        setToast({
          count: newIds.length,
          newIds: newIds.slice(0, 5),
        });
      }
      // First-time visitor: seed stored ids so future new schemes trigger notification
      if (seen.length === 0 && schemeIds.length > 0) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(schemeIds));
      }
    } catch {
      // ignore
    }
  }, [schemeIds]);

  return (
    <NotificationContext.Provider value={{ notifyNewSchemes, dismissNotification }}>
      {children}
      {toast && (
        <Toast
          count={toast.count}
          onDismiss={dismissNotification}
        />
      )}
    </NotificationContext.Provider>
  );
}

function Toast({
  count,
  onDismiss,
}: {
  count: number;
  onDismiss: () => void;
}) {
  return (
    <div
      role="alert"
      className="fixed bottom-6 right-6 z-50 flex max-w-sm flex-col gap-2 rounded-2xl border border-emerald-500/40 bg-slate-900/95 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-50">
              {count} new scheme{count !== 1 ? "s" : ""} added
            </p>
            <p className="text-xs text-slate-300">
              Check the Updates section for recently added schemes.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          className="shrink-0 rounded-full p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          aria-label="Dismiss"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <a
        href="#updates"
        className="text-xs font-medium text-cyan-400 hover:text-cyan-300"
        onClick={onDismiss}
      >
        View updates →
      </a>
    </div>
  );
}
