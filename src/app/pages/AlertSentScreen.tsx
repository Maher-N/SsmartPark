/**
 * AlertSentScreen — Emergency Alert Confirmation
 * Step 3 of the Lost Child flow.
 *
 * After 8 s the status auto-advances:
 *   Alert Received → Team Dispatched → Searching Area → ✅ Child Located
 * A green notification banner appears, then the parent taps "See Details"
 * → navigates to /emergency/child-found
 */

import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { Phone, CheckCircle, Circle, Loader, Home, Bell, Baby } from "lucide-react";
import { EdsButton } from "../components/EdsButton";
import { useChildFound } from "../context/ChildFoundContext";

const BLUE  = "#001081";
const MINT  = "#1FED93";
const FONT  = "Inter, sans-serif";
const FONT_HEAD = "Readex Pro, Inter, sans-serif";

type StepStatus = "done" | "active" | "pending";

interface Step {
  id: number;
  label: string;
  time: string | null;
  status: StepStatus;
  badge?: string;
}

const INITIAL_STEPS: Step[] = [
  { id: 1, label: "Alert Received",  time: "9:41 AM", status: "done" },
  { id: 2, label: "Team Dispatched", time: "9:41 AM", status: "done" },
  { id: 3, label: "Searching Area",  time: null,      status: "active", badge: "In progress" },
  { id: 4, label: "Child Located",   time: null,      status: "pending" },
];

const FOUND_STEPS: Step[] = [
  { id: 1, label: "Alert Received",  time: "9:41 AM", status: "done" },
  { id: 2, label: "Team Dispatched", time: "9:41 AM", status: "done" },
  { id: 3, label: "Searching Area",  time: "9:43 AM", status: "done" },
  { id: 4, label: "Child Located",   time: "9:49 AM", status: "done", badge: "Found!" },
];

export function AlertSentScreen() {
  const navigate = useNavigate();
  const { state: cfState, markFound } = useChildFound();

  const [steps,      setSteps]      = useState<Step[]>(INITIAL_STEPS);
  const [childFound, setChildFound] = useState(cfState.found);
  const [pulse,      setPulse]      = useState(false);
  const [showBanner, setShowBanner] = useState(cfState.found);

  /* Pulse animation */
  useEffect(() => {
    const t = setInterval(() => setPulse(p => !p), 900);
    return () => clearInterval(t);
  }, []);

  /* If already found (returning to this screen), restore found state */
  useEffect(() => {
    if (cfState.found) {
      setSteps(FOUND_STEPS);
      setChildFound(true);
      setShowBanner(true);
    }
  }, [cfState.found]);

  /* Auto-advance: after 8 s flip all steps to done */
  useEffect(() => {
    if (cfState.found) return; // already found, skip timer
    const t = setTimeout(() => {
      setSteps(FOUND_STEPS);
      setChildFound(true);
      setShowBanner(true);
      markFound(); // → writes to context + localStorage + fires Web Notification
    }, 8000);
    return () => clearTimeout(t);
  }, [cfState.found, markFound]);

  return (
    <div
      className="flex flex-col min-h-full"
      style={{ background: "#F7F8FC", fontFamily: FONT }}
    >

      {/* ── Sticky Space Blue header ─────────────── */}
      <div
        className="shrink-0"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          background: BLUE,
          boxShadow: "0 2px 12px rgba(0,0,0,0.18)",
        }}
      >
        <div className="flex items-center gap-3 px-4 pt-4 pb-4">
          <button
            type="button"
            onClick={() => navigate("/")}
            aria-label="Return to home screen"
            className="flex items-center justify-center shrink-0"
            style={{
              width: 40, height: 40,
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.22)",
              cursor: "pointer",
              borderRadius: 7,
            }}
          >
            <Home size={18} color="white" aria-hidden="true" />
          </button>
          <div className="flex-1">
            <p style={{ fontSize: 11, color: "rgba(255,255,255,0.65)", margin: 0 }}>Smart Park · Emergency</p>
            <h1 style={{ fontSize: 20, fontWeight: 800, color: "white", margin: 0, lineHeight: 1.2, fontFamily: FONT_HEAD }}>
              Alert Status
            </h1>
          </div>
          {/* Case number pill */}
          <div
            className="flex items-center px-2.5 py-1.5"
            style={{ background: "rgba(255,255,255,0.12)", borderRadius: 7, border: "1px solid rgba(255,255,255,0.18)" }}
          >
            <span style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.85)", letterSpacing: "0.5px" }}>
              SP-2024-0847
            </span>
          </div>
        </div>
      </div>

      {/* ── "Child Found" notification banner ─── */}
      {showBanner && (
        <div
          role="alert"
          aria-live="assertive"
          className="mx-4 mt-3 flex items-center gap-3 px-4 py-3"
          style={{
            background: "#525DC1",
            borderRadius: 7,
            boxShadow: `0 4px 20px rgba(82,93,193,0.35)`,
            animation: "slideDown 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
          }}
        >
          <div
            style={{
              width: 36, height: 36, borderRadius: "50%",
              background: "rgba(255,255,255,0.18)",
              border: "1.5px solid rgba(255,255,255,0.30)",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}
            aria-hidden="true"
          >
            <Bell size={18} color="white" />
          </div>
          <div className="flex-1 min-w-0">
            <p style={{ fontSize: 13, fontWeight: 800, color: "white", margin: 0, fontFamily: FONT_HEAD }}>
              🎉 Ali has been found!
            </p>
            <p style={{ fontSize: 11, color: "rgba(255,255,255,0.75)", margin: "1px 0 0" }}>
              Security is waiting at Main Fountain, Zone C
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/emergency/child-found")}
            aria-label="See details about your found child"
            style={{
              height: 32, padding: "0 12px",
              background: "white", border: "none", borderRadius: 7,
              cursor: "pointer", flexShrink: 0,
            }}
          >
            <span style={{ fontSize: 11, fontWeight: 700, color: "#525DC1" }}>See Details</span>
          </button>
        </div>
      )}

      {/* ── Confirmation Hero ─────────────────── */}
      <div
        className="w-full flex flex-col items-center px-5 pt-8 pb-7 relative overflow-hidden shrink-0"
        style={{ background: "white", borderBottom: "1px solid #F0F2FA", marginTop: showBanner ? 8 : 0 }}
      >
        {/* Pulsing icon */}
        <div
          aria-hidden="true"
          className="relative flex items-center justify-center mb-5"
          style={{
            width: 88, height: 88, borderRadius: "50%",
            background: childFound
              ? `linear-gradient(135deg, #00A86B, #1FED93)`
              : (pulse
                ? "linear-gradient(135deg, #D32F2F, #B71C1C)"
                : "linear-gradient(135deg, #C62828, #D32F2F)"),
            boxShadow: childFound
              ? `0 0 0 ${pulse ? 16 : 8}px rgba(31,237,147,0.16), 0 8px 24px rgba(0,168,107,0.4)`
              : `0 0 0 ${pulse ? 16 : 8}px rgba(211,47,47,0.14), 0 8px 24px rgba(211,47,47,0.4)`,
            transition: "all 0.5s ease",
          }}
        >
          {childFound ? (
            <CheckCircle size={36} color="white" strokeWidth={2} aria-label="Child found" />
          ) : (
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="white" strokeWidth="2" fill="none" />
              <circle cx="12" cy="9" r="2.5" fill="white" />
            </svg>
          )}
        </div>

        <h1 style={{ fontSize: 26, fontWeight: 800, color: childFound ? "#00A86B" : "#212121", marginBottom: 8, textAlign: "center", fontFamily: FONT_HEAD }}>
          {childFound ? "Child Located! 🎉" : "Alert Sent!"}
        </h1>
        <p
          className="text-center"
          style={{ fontSize: 13, color: "#59595C", maxWidth: 260, lineHeight: 1.6, margin: 0 }}
        >
          {childFound
            ? "Our security team has found Ali Mohamed near the Main Fountain in Zone C. Head there now to reunite."
            : "Your emergency has been received. Our security team is dispatched immediately."}
        </p>
      </div>

      {/* ── Scrollable Content ─────────────────── */}
      <div className="flex-1 px-4 pt-5 pb-4">

        {/* Live status timeline */}
        <div
          className="px-5 py-4 mb-4"
          style={{ background: "white", boxShadow: "0 2px 10px rgba(0,0,0,0.07)", border: "1px solid #F0F2FA", borderRadius: 7 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div
              aria-hidden="true"
              className="w-2.5 h-2.5 rounded-full"
              style={{
                background: childFound ? MINT : (pulse ? "#D32F2F" : "#FFB300"),
                transition: "background 0.5s",
              }}
            />
            <p style={{ fontSize: 14, fontWeight: 700, color: "#212121", margin: 0 }}>Live Status</p>
            {childFound && (
              <span
                className="ml-auto px-2 py-0.5 rounded-full"
                style={{ background: "#E6FDF4", fontSize: 10, fontWeight: 700, color: "#00A86B" }}
              >
                Case Resolved
              </span>
            )}
          </div>

          <ol className="flex flex-col gap-0" aria-label="Emergency response status">
            {steps.map((step, i) => {
              const isLast = i === steps.length - 1;
              return (
                <li key={step.id} className="flex gap-3">
                  {/* Timeline track */}
                  <div className="flex flex-col items-center" style={{ width: 28 }}>
                    <div
                      className="flex items-center justify-center rounded-full shrink-0"
                      aria-label={
                        step.status === "done"   ? `${step.label} — completed` :
                        step.status === "active" ? `${step.label} — in progress` :
                        `${step.label} — pending`
                      }
                      style={{
                        width: 28, height: 28,
                        background:
                          step.status === "done"   ? (step.id === 4 && childFound ? "#E6FDF4" : "#E9FDF4") :
                          step.status === "active" ? "#FFF8E1" : "#F2F2F2",
                        border: `2px solid ${
                          step.status === "done"   ? (step.id === 4 && childFound ? MINT : "#00C853") :
                          step.status === "active" ? "#FFB300" : "#D1D4D4"
                        }`,
                      }}
                    >
                      {step.status === "done" ? (
                        <CheckCircle
                          size={14}
                          color={step.id === 4 && childFound ? MINT : "#00C853"}
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                      ) : step.status === "active" ? (
                        <Loader
                          size={13}
                          color="#FFB300"
                          strokeWidth={2.5}
                          aria-hidden="true"
                          style={{ animation: "spin 1.5s linear infinite" }}
                        />
                      ) : (
                        <Circle size={12} color="#D1D4D4" strokeWidth={2} aria-hidden="true" />
                      )}
                    </div>
                    {!isLast && (
                      <div
                        aria-hidden="true"
                        style={{
                          width: 2, flex: 1, minHeight: 20,
                          marginTop: 2, marginBottom: 2,
                          background: step.status === "done" ? (step.id === 3 && childFound ? MINT : "#00C853") : "#E6E8E8",
                          borderRadius: 1,
                        }}
                      />
                    )}
                  </div>

                  {/* Label row */}
                  <div
                    className="flex items-center justify-between flex-1"
                    style={{ paddingBottom: isLast ? 0 : 18, paddingTop: 4 }}
                    aria-hidden="true"
                  >
                    <p style={{
                      fontSize: 13,
                      fontWeight: step.status === "pending" ? 400 : 600,
                      color: step.status === "pending" ? "#9CA3AF" : (step.id === 4 && childFound ? "#00A86B" : "#212121"),
                      margin: 0,
                    }}>
                      {step.label}
                    </p>
                    <div className="flex items-center gap-2">
                      {step.badge && (
                        <span
                          className="px-2 py-0.5 rounded-full"
                          style={{
                            background: step.id === 4 && childFound ? "#E6FDF4" : "#FFF8E1",
                            fontSize: 10, fontWeight: 700,
                            color: step.id === 4 && childFound ? "#00A86B" : "#7A5500",
                          }}
                        >
                          {step.badge}
                        </span>
                      )}
                      <span style={{ fontSize: 11, color: "#9CA3AF" }}>
                        {step.time ?? "—"}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

      </div>

      {/* ── Sticky bottom CTAs ── */}
      <div
        style={{
          position: "sticky",
          bottom: 0,
          background: "white",
          borderTop: "1px solid #F0F2FA",
          padding: "12px 16px 20px",
          display: "flex",
          flexDirection: "column",
          gap: 8,
          zIndex: 10,
          boxShadow: "0 -4px 16px rgba(0,0,0,0.08)",
        }}
      >
        {/* CTA: See details if child found, else Call Security */}
        {childFound ? (
          <EdsButton
            variant="success"
            onClick={() => navigate("/emergency/child-found")}
            aria-label="See where your child is and reunite"
            leftIcon={<Baby size={18} color="white" strokeWidth={2} />}
          >
            Reunite with Ali →
          </EdsButton>
        ) : (
          <EdsButton
            variant="success"
            aria-label="Call Security Center — tap to call"
            leftIcon={<Phone size={20} color="white" strokeWidth={2.5} />}
          >
            Call Security Center
          </EdsButton>
        )}

        {!childFound && (
          <p
            role="note"
            className="text-center"
            style={{ fontSize: 11, color: "#6B7280", lineHeight: 1.5, margin: 0 }}
          >
            Do not leave the area. Security will contact you.
          </p>
        )}

        {/* Return home */}
        <EdsButton
          variant="ghost"
          onClick={() => navigate("/")}
          aria-label="Return to home screen"
          leftIcon={<Home size={16} color="#525DC1" />}
        >
          Return to Home
        </EdsButton>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}