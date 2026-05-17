/**
 * EmergencyScreen — Report Emergency
 * WCAG 2.1 AA Compliant
 * ✅ Sticky header — stays anchored while content scrolls
 * ✅ Back button touch target ≥ 44×44 px
 * ✅ All buttons have aria-label
 * ✅ Type cards route directly to dedicated emergency forms
 * ✅ EDS colour tokens throughout
 */

import { useNavigate } from "react-router";
import { ChevronLeft, Navigation, UserX, HeartPulse, Flame, ShieldAlert, Car, HelpCircle } from "lucide-react";
import { MiniMap } from "../components/MiniMap";

const emergencyTypes = [
  { id: "lost-child", label: "Lost Child", icon: UserX,       color: "#D32F2F", bg: "#FDECEA" },
  { id: "medical",    label: "Medical",    icon: HeartPulse,  color: "#0277BD", bg: "#E3F2FD" },
  { id: "fire",       label: "Fire",       icon: Flame,       color: "#E65100", bg: "#FFF3E0" },
  { id: "security",   label: "Security",   icon: ShieldAlert, color: "#5E35B1", bg: "#EDE7F6" },
  { id: "accident",   label: "Accident",   icon: Car,         color: "#B77B00", bg: "#FFF8E1" },
  { id: "other",      label: "Other",      icon: HelpCircle,  color: "#42566B", bg: "#F3F5F8" },
] as const;

export function EmergencyScreen() {
  const navigate  = useNavigate();

  return (
    <div className="flex flex-col min-h-full" style={{ background: "#F7F8FC", fontFamily: "Inter, sans-serif" }}>

      {/* ── Sticky Header ─────────────────────────────── */}
      <div
        className="shrink-0"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          background: "white",
          borderBottom: "1px solid #E6E8E8",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        }}
      >
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => navigate("/")}
            aria-label="Go back to home screen"
            className="flex items-center justify-center"
            style={{
              width: 44,
              height: 44,
              background: "#F2F2F2",
              border: "none",
              cursor: "pointer",
              flexShrink: 0,
              borderRadius: 7,
            }}
          >
            <ChevronLeft size={20} color="#212121" aria-hidden="true" />
          </button>
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 700, color: "#212121", margin: 0, lineHeight: 1.3 }}>
              Report Emergency
            </h1>
            <p style={{ fontSize: 12, color: "#6B7280", margin: 0, lineHeight: 1.3 }}>
              Zone B — Rose Garden
            </p>
          </div>
        </div>
      </div>

      {/* ── Scrollable Body ───────────────────────────── */}
      <div className="flex-1 px-4 pt-5 pb-6">

        {/* Location card */}
        <div
          className="overflow-hidden mb-5"
          style={{ background: "white", boxShadow: "0 2px 10px rgba(0,0,0,0.07)", border: "1px solid #F0F2FA", borderRadius: 16 }}
        >
          <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: "1px solid #F0F2FA" }}>
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center rounded-lg" style={{ width: 32, height: 32, background: "#E7E9F6" }}>
                <Navigation size={15} color="#001081" aria-hidden="true" />
              </div>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#212121" }}>Your location</span>
            </div>
            <span
              className="px-3 py-1 rounded-full"
              style={{ background: "#E7E9F6", fontSize: 12, fontWeight: 600, color: "#001081" }}
            >
              Zone B
            </span>
          </div>
          <div className="p-3">
            <MiniMap height={110} zoneBadge="Rose Garden" />
          </div>
        </div>

        {/* Emergency type selector */}
        <p style={{ fontSize: 15, fontWeight: 700, color: "#212121", marginBottom: 14, marginTop: 0 }}>
          What's your emergency?
        </p>
        <p style={{ fontSize: 12, color: "#6B7280", marginTop: -8, marginBottom: 14, lineHeight: 1.5 }}>
          Tap an emergency type to open its action form.
        </p>

        <div
          className="grid grid-cols-3 gap-3 mb-5"
          role="list"
          aria-label="Emergency report options"
        >
          {emergencyTypes.map(({ id, label, icon: Icon, color, bg }) => {
            return (
              <button
                key={id}
                type="button"
                role="listitem"
                aria-label={`Open ${label} emergency form`}
                onClick={() => {
                  if (id === "lost-child") {
                    navigate("/emergency/lost-child");
                    return;
                  }
                  navigate(`/emergency/report/${id}`);
                }}
                className="flex flex-col items-center gap-2 py-4 px-2 transition-all"
                style={{
                  background: "white",
                  border: `1.5px solid ${color}50`,
                  borderRadius: 7,
                  boxShadow: "0 2px 10px rgba(0,0,0,0.07)",
                  cursor: "pointer",
                  minHeight: 88,
                }}
              >
                <div
                  className="flex items-center justify-center rounded-xl"
                  style={{ width: 44, height: 44, background: bg }}
                  aria-hidden="true"
                >
                  <Icon size={22} color={color} strokeWidth={1.8} />
                </div>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color,
                    fontFamily: "Inter, sans-serif",
                    lineHeight: 1.3,
                  }}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>

        <p
          className="text-center mt-3"
          role="note"
          style={{ fontSize: 11, color: "#6B7280", lineHeight: 1.5 }}
        >
          You will complete an incident form before dispatch is triggered
        </p>
      </div>
    </div>
  );
}
