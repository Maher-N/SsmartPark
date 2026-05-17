/**
 * ParkingScreen — King Salman Park EDS
 *
 * Two-step parking navigation flow using the full EDS colour palette:
 *   Space Blue #001081 · Vibrancy Blue #525DC1 · Neon Mint #1FED93
 *   App BG #F0F2FA · Cards white · Neutrals #6B7280
 *
 *   View 1 — Floor plan map  : EDS light mode, level tabs, spot grid, blue route
 *   View 2 — AR Live view    : real garage photo + EDS navy overlay cards
 *
 * Route: /parking
 */

import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ChevronLeft, Navigation, MapPin,
  SortDesc, Clock, Car,
} from "lucide-react";
import { MapDirectionsScreen } from "../components/screens/MapDirectionsScreen";
import { ARLiveScreen } from "../components/screens/ARLiveScreen";

/* ── Figma-imported assets ─────────────────────────────── */
import imgUserAvatar from "../../imports/BookingDetails/af79f02954a07dc50b2a27b53b40ec2439cb6919.png";
import imgCarTopDown from "../../imports/BookingDetails/001989ef5d4f9ccb1c931e9aedccec850c8ed23a.png";

/* ── EDS colour tokens ─────────────────────────────────── */
const BLUE      = "#001081";   // Primary 1 — Space Blue
const PURPLE    = "#525DC1";   // Primary 2 — Vibrancy Blue
const MINT      = "#1FED93";   // Secondary 2 — Neon Mint
const LINK_WATER = "#C2C7E9";  // Secondary 1
const APP_BG    = "#F0F2FA";   // App background
const CARD_TINT = "#EEF0FB";   // Card hover / tint
const BORDER    = "#E8EAF6";   // Subtle borders
const TEXT_HI   = "#212121";   // High-emphasis text
const TEXT_LO   = "#6B7280";   // Low-emphasis text
const FONT      = "Inter, sans-serif";
const FONT_HEAD = "Readex Pro, Inter, sans-serif";

/* ── Floor levels ──────────────────────────────────────── */
const LEVELS = ["G", "B1", "B2", "B3"] as const;
type Level = typeof LEVELS[number];

/* ── Spot data per level ───────────────────────────────── */
const LEVEL_SPOTS: Record<Level, number[]> = {
  G:  [10, 11, 12, 13, 14],
  B1: [199, 200, 201, 202, 203],
  B2: [250, 251, 252, 253, 254],
  B3: [300, 301, 302, 303, 304],
};
const TARGET_SPOTS: Record<Level, number> = { G: 12, B1: 202, B2: 252, B3: 302 };

/* ═══════════════════════════════════════════════════════
   VIEW 1 — EDS Floor-Plan Map
═══════════════════════════════════════════════════════ */
function ParkingMapView({
  activeLevel,
  onLevelChange,
  onLiveView,
  onStart,
  onBack,
}: {
  activeLevel: Level;
  onLevelChange: (l: Level) => void;
  onLiveView: () => void;
  onStart: () => void;
  onBack: () => void;
}) {
  const spots      = LEVEL_SPOTS[activeLevel];
  const targetSpot = TARGET_SPOTS[activeLevel];

  return (
    <div className="flex flex-col h-full" style={{ background: APP_BG, fontFamily: FONT }}>

      {/* ── EDS Header (Space Blue, same as all screens) ── */}
      <div
        className="shrink-0 px-4 pt-4 pb-3"
        style={{ background: BLUE }}
      >
        <div className="flex items-center gap-3 mb-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            style={{
              width: 38, height: 38,
              borderRadius: 7,
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.20)",
              cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <ChevronLeft size={18} color="white" />
          </button>
          <div className="flex-1">
            <p style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", margin: 0 }}>Smart Park</p>
            <h1 style={{ fontSize: 20, fontWeight: 800, color: "white", margin: 0, fontFamily: FONT_HEAD, lineHeight: 1.2 }}>
              Parking Navigation
            </h1>
          </div>
          {/* User avatar */}
          <div
            style={{
              width: 40, height: 40, borderRadius: "50%", overflow: "hidden",
              border: `2.5px solid ${MINT}`,
              flexShrink: 0,
            }}
            aria-label="Your profile"
          >
            <img
              src={imgUserAvatar}
              alt="Profile"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>

        {/* Route origin → destination card */}
        <div
          className="flex items-center gap-3 px-3 py-2.5"
          style={{
            background: "rgba(255,255,255,0.10)",
            borderRadius: 10,
            border: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          {/* Icons column */}
          <div className="flex flex-col items-center gap-1" aria-hidden="true">
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: MINT, boxShadow: `0 0 6px ${MINT}` }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              {[0,1,2].map(i => <div key={i} style={{ width: 2, height: 3, borderRadius: 1, background: "rgba(255,255,255,0.40)" }} />)}
            </div>
            <MapPin size={12} color="rgba(255,255,255,0.7)" />
          </div>
          {/* Labels */}
          <div className="flex-1 flex flex-col gap-1.5">
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", margin: 0 }}>Your location · {activeLevel} Level</p>
            <div style={{ height: 1, background: "rgba(255,255,255,0.12)" }} aria-hidden="true" />
            <p style={{ fontSize: 13, fontWeight: 700, color: "white", margin: 0 }}>
              Park3, Green Zone — Lot {targetSpot}
            </p>
          </div>
          {/* Swap */}
          <button
            type="button"
            aria-label="Swap route direction"
            style={{ background: "none", border: "none", cursor: "pointer", padding: 4, flexShrink: 0 }}
          >
            <SortDesc size={18} color="rgba(255,255,255,0.55)" />
          </button>
        </div>
      </div>

      {/* ── Stat chips ── */}
      <div
        className="shrink-0 flex items-center gap-2 px-4 py-3"
        style={{ background: "white", borderBottom: `1px solid ${BORDER}` }}
      >
        {[
          { icon: <Clock size={13} color={BLUE} />,      label: "10 min",  sub: "Walk" },
          { icon: <MapPin size={13} color={BLUE} />,     label: "550 m",   sub: "Distance" },
          { icon: <Car size={13} color={BLUE} />,        label: `Lot ${targetSpot}`, sub: `${activeLevel} Level` },
        ].map(({ icon, label, sub }) => (
          <div
            key={sub}
            className="flex items-center gap-2 flex-1 px-3 py-2"
            style={{ background: CARD_TINT, borderRadius: 8, border: `1px solid ${BORDER}` }}
          >
            {icon}
            <div>
              <p style={{ fontSize: 13, fontWeight: 700, color: BLUE, margin: 0, lineHeight: 1.2 }}>{label}</p>
              <p style={{ fontSize: 10, color: TEXT_LO, margin: 0 }}>{sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Map + level selector ── */}
      <div className="flex-1 relative overflow-hidden">

        {/* Level selector sidebar */}
        <div
          className="absolute left-0 top-0 bottom-0 flex flex-col items-center py-4 gap-2 z-10"
          style={{
            width: 56,
            background: "white",
            borderRight: `1px solid ${BORDER}`,
          }}
          role="tablist"
          aria-label="Parking floor levels"
        >
          <p style={{ fontSize: 9, fontWeight: 700, color: TEXT_LO, letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: 4 }}>Level</p>
          {LEVELS.map(level => {
            const active = level === activeLevel;
            return (
              <button
                key={level}
                role="tab"
                type="button"
                onClick={() => onLevelChange(level)}
                aria-selected={active}
                aria-label={`Floor ${level}`}
                style={{
                  width: 40, height: 40,
                  borderRadius: 8,
                  background: active ? BLUE : CARD_TINT,
                  border: active ? "none" : `1.5px solid ${BORDER}`,
                  color: active ? "white" : PURPLE,
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "all 0.18s ease",
                  fontFamily: FONT,
                }}
              >
                {level}
              </button>
            );
          })}
        </div>

        {/* Floor plan canvas */}
        <div
          className="absolute"
          style={{ left: 56, top: 0, right: 0, bottom: 0, background: APP_BG }}
          role="img"
          aria-label={`Parking floor plan, level ${activeLevel}. Your car is in spot ${targetSpot}.`}
        >
          {/* Top wall / ramp header */}
          <div
            style={{
              height: 52,
              background: CARD_TINT,
              borderBottom: `2px solid ${BORDER}`,
              display: "flex",
              alignItems: "center",
              paddingLeft: 16,
              gap: 8,
            }}
            aria-hidden="true"
          >
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: PURPLE }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: PURPLE, letterSpacing: "0.5px" }}>
              LEVEL {activeLevel} · ZONE B
            </span>
          </div>

          {/* Spot rows */}
          {spots.map((spot) => {
            const isTarget = spot === targetSpot;
            return (
              <div
                key={spot}
                className="flex items-center"
                style={{
                  height: 68,
                  borderBottom: `1px solid ${BORDER}`,
                  background: isTarget ? `${BLUE}06` : "transparent",
                  position: "relative",
                }}
              >
                {/* Spot number */}
                <div
                  style={{
                    width: 80,
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRight: `1px solid ${BORDER}`,
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      fontSize: 20,
                      fontWeight: 700,
                      color: isTarget ? BLUE : LINK_WATER,
                      fontFamily: FONT,
                    }}
                  >
                    {spot}
                  </span>
                </div>

                {/* Spot bay */}
                <div
                  style={{
                    flex: 1,
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                  }}
                >
                  {isTarget ? (
                    <>
                      {/* Target highlight band */}
                      <div
                        style={{
                          position: "absolute",
                          inset: 6,
                          borderRadius: 8,
                          border: `2px dashed ${BLUE}40`,
                          background: `${BLUE}06`,
                        }}
                        aria-hidden="true"
                      />
                      {/* Car image */}
                      <img
                        src={imgCarTopDown}
                        alt="Your car at this spot"
                        style={{
                          width: 44,
                          height: 80,
                          objectFit: "contain",
                          transform: "rotate(90deg)",
                          position: "relative",
                          zIndex: 1,
                          filter: "drop-shadow(0 2px 4px rgba(0,16,129,0.18))",
                        }}
                      />
                      {/* "Your spot" badge */}
                      <div
                        style={{
                          position: "absolute",
                          right: 12,
                          top: "50%",
                          transform: "translateY(-50%)",
                          background: BLUE,
                          borderRadius: 6,
                          padding: "3px 8px",
                        }}
                        aria-hidden="true"
                      >
                        <span style={{ fontSize: 10, fontWeight: 700, color: MINT }}>Your spot</span>
                      </div>
                    </>
                  ) : (
                    <span style={{ fontSize: 11, color: LINK_WATER, fontWeight: 500 }}>Available</span>
                  )}
                </div>
              </div>
            );
          })}

          {/* Route line — Neon Mint dashes (right edge) */}
          <svg
            style={{ position: "absolute", top: 0, right: 8, width: 24, height: "100%", pointerEvents: "none" }}
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            {/* Dashed line from avatar area down to target row */}
            <line
              x1="12" y1="0" x2="12" y2="100%"
              stroke={MINT}
              strokeWidth="3.5"
              strokeDasharray="9 6"
              strokeLinecap="round"
            />
            {/* Waypoint dot */}
            <circle cx="12" cy="282" r="6" fill={BLUE} />
            <circle cx="12" cy="282" r="3" fill={MINT} />
          </svg>

          {/* Lot pin badge (right column) */}
          <div
            style={{
              position: "absolute",
              right: 36,
              top: 282,
              transform: "translateY(-50%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
            aria-hidden="true"
          >
            <div
              style={{
                background: BLUE,
                borderRadius: "50% 50% 50% 0",
                transform: "rotate(-45deg)",
                width: 36,
                height: 36,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 4px 12px rgba(0,16,129,0.30)`,
              }}
            >
              <MapPin size={16} color={MINT} style={{ transform: "rotate(45deg)" }} />
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom action bar ── */}
      <div
        className="shrink-0 px-4 pt-4 pb-4"
        style={{
          background: "white",
          borderTop: `1px solid ${BORDER}`,
          boxShadow: "0 -4px 16px rgba(0,16,129,0.06)",
        }}
      >
        <div className="flex gap-3">
          {/* Direction — primary EDS CTA */}
          <button
            type="button"
            onClick={onStart}
            aria-label="Get directions to parking spot"
            style={{
              flex: 1,
              height: 52,
              borderRadius: 7,
              background: BLUE,
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <Navigation size={17} color={MINT} aria-hidden="true" />
            <span style={{ fontSize: 15, fontWeight: 700, color: "white", fontFamily: FONT_HEAD }}>Direction</span>
          </button>

          {/* Live view — outlined secondary */}
          <button
            type="button"
            onClick={onLiveView}
            aria-label="Open AR live view"
            style={{
              flex: 1,
              height: 52,
              borderRadius: 7,
              background: "white",
              border: `1.5px solid ${BLUE}`,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            {/* Camera icon */}
            <svg width="18" height="18" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <rect x="2" y="5" width="18" height="14" rx="3" stroke={BLUE} strokeWidth="1.7" />
              <circle cx="11" cy="12" r="3.5" stroke={BLUE} strokeWidth="1.7" />
              <path d="M8 5 L9.5 2.5 H12.5 L14 5" stroke={BLUE} strokeWidth="1.7" strokeLinejoin="round" />
              <circle cx="17" cy="8" r="1" fill={BLUE} />
            </svg>
            <span style={{ fontSize: 15, fontWeight: 700, color: BLUE, fontFamily: FONT_HEAD }}>Live view</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   Main ParkingScreen
═══════════════════════════════════════════════════════ */
export function ParkingScreen() {
  const navigate = useNavigate();
  const [view, setView]           = useState<"map" | "directions" | "ar-live">("map");
  const [activeLevel, setLevel]   = useState<Level>("B1");

  return (
    <div className="h-full flex flex-col" style={{ background: APP_BG }}>
      {view === "map" && (
        <ParkingMapView
          activeLevel={activeLevel}
          onLevelChange={setLevel}
          onLiveView={() => setView("ar-live")}
          onStart={() => setView("directions")}
          onBack={() => navigate(-1)}
        />
      )}
      {view === "directions" && (
        <MapDirectionsScreen onBack={() => setView("map")} embedded />
      )}
      {view === "ar-live" && (
        <ARLiveScreen onClose={() => setView("map")} embedded />
      )}
    </div>
  );
}