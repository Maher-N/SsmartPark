/**
 * ChildFoundContext — Smart Park global lost-child state
 *
 * • Persists to localStorage so the banner survives page close / refresh
 * • Broadcasts across tabs via the "storage" event
 * • Fires a Web Notification (if permission granted) when markFound() is called
 */

import {
  createContext, useContext, useState, useEffect,
  useCallback, type ReactNode,
} from "react";

/* ── Shape ────────────────────────────────────────────── */
export interface ChildFoundState {
  active: boolean;       // an alert is in-flight
  found: boolean;        // child has been located
  dismissed: boolean;    // parent tapped X on the global banner
  childName: string;
  caseNumber: string;
  foundLocation: string;
}

interface ChildFoundContextType {
  state: ChildFoundState;
  startAlert: () => void;           // called when form is submitted
  markFound: () => void;            // called when "child located" fires
  dismissBanner: () => void;        // X on global banner
  resetAlert: () => void;           // after reunion confirmed
}

/* ── Defaults ─────────────────────────────────────────── */
const STORAGE_KEY = "sp_child_found_v1";

const DEFAULT: ChildFoundState = {
  active: false,
  found: false,
  dismissed: false,
  childName: "Ali Mohamed",
  caseNumber: "SP-2024-0847",
  foundLocation: "Main Fountain, Zone C",
};

/* ── Context ──────────────────────────────────────────── */
const ChildFoundContext = createContext<ChildFoundContextType | null>(null);

/* ── Provider ─────────────────────────────────────────── */
export function ChildFoundProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ChildFoundState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...DEFAULT, ...JSON.parse(raw) } : DEFAULT;
    } catch {
      return DEFAULT;
    }
  });

  /* Persist on every change */
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  /* Cross-tab sync — handles app being opened in a new tab/window */
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY || !e.newValue) return;
      try {
        setState(prev => ({ ...prev, ...JSON.parse(e.newValue!) }));
      } catch { /* ignore */ }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  /* ── Request notification permission on mount ─────────── */
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  /* ── Helpers ──────────────────────────────────────────── */
  const startAlert = useCallback(() => {
    setState(prev => ({ ...prev, active: true, found: false, dismissed: false }));
  }, []);

  const markFound = useCallback(() => {
    setState(prev => ({ ...prev, found: true, dismissed: false }));

    /* Web Notification — visible even if the user has switched tabs */
    if ("Notification" in window && Notification.permission === "granted") {
      try {
        const n = new Notification("🎉 Ali has been found! — Smart Park", {
          body: "Security is waiting at Main Fountain, Zone C. Tap to get directions.",
          icon: "/favicon.ico",
          tag: "sp-child-found",
          requireInteraction: true,
        });
        /* Clicking the OS notification focuses the tab */
        n.onclick = () => {
          window.focus();
          n.close();
        };
      } catch { /* Safari may throw on icon, ignore */ }
    }
  }, []);

  const dismissBanner = useCallback(() => {
    setState(prev => ({ ...prev, dismissed: true }));
  }, []);

  const resetAlert = useCallback(() => {
    setState(DEFAULT);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <ChildFoundContext.Provider
      value={{ state, startAlert, markFound, dismissBanner, resetAlert }}
    >
      {children}
    </ChildFoundContext.Provider>
  );
}

/* ── Hook ─────────────────────────────────────────────── */
export function useChildFound() {
  const ctx = useContext(ChildFoundContext);
  if (!ctx) throw new Error("useChildFound must be used inside <ChildFoundProvider>");
  return ctx;
}
