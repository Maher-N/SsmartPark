/**
 * ChildFoundScreen — Smart Park EDS
 * Step 4 of the Lost Child flow.
 *
 * The parent sees:
 *   • "Your child has been found" celebration header
 *   • Child recap card (name, age, description)
 *   • "Found at" location with meeting instructions
 *   • Security officer card
 *   • Two CTAs: "Get Directions" and "Confirm Reunion →"
 *
 * Route: /emergency/child-found
 */

import { useNavigate } from "react-router";
import { useState } from "react";
import {
  MapPin, User, Shield, Phone, Navigation,
  ChevronLeft, CheckCircle2, Clock,
} from "lucide-react";
import { EdsButton } from "../components/EdsButton";

/* ── EDS tokens ────────────────────────────────────── */
const BLUE      = "#001081";
const PURPLE    = "#525DC1";
const MINT      = "#1FED93";
const GREEN     = "#00A86B";
const APP_BG    = "#F7F8FC";
const CARD_BG   = "#FFFFFF";
const BORDER    = "#F0F2FA";
const TEXT_HI   = "#212121";
const TEXT_LO   = "#6B7280";
const FONT      = "Inter, sans-serif";
const FONT_HEAD = "Readex Pro, Inter, sans-serif";

/* ── Section card wrapper ───────────────────────────── */
function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div
      style={{
        background: CARD_BG,
        borderRadius: 7,
        border: `1px solid ${BORDER}`,
        boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
        padding: "12px",
        marginBottom: 8,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ── Row with icon, label, value ────────────────────── */
function InfoRow({ icon, label, value, valueColor }: {
  icon: React.ReactNode; label: string; value: string; valueColor?: string;
}) {
  return (
    <div className="flex items-center gap-3 py-2.5" style={{ borderBottom: `1px solid ${BORDER}` }}>
      
      <div className="flex-1 min-w-0">
        <p style={{ fontSize: 11, color: TEXT_LO, margin: 0 }}>{label}</p>
        <p style={{ fontSize: 14, fontWeight: 600, color: valueColor ?? TEXT_HI, margin: "1px 0 0", fontFamily: FONT_HEAD }}>
          {value}
        </p>
      </div>
    </div>
  );
}

export function ChildFoundScreen() {
  const navigate = useNavigate();
  const [navigating, setNavigating] = useState(false);

  const handleGetDirections = () => {
    setNavigating(true);
    setTimeout(() => setNavigating(false), 2000);
  };

  return (
    <div
      className="flex flex-col min-h-full"
      style={{ background: APP_BG, fontFamily: FONT }}
    >

      {/* ── Header ──────────────────────────────── */}
      <div
        className="shrink-0 px-4 pt-3 pb-4 relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${GREEN} 0%, #00C87A 100%)` }}
      >
        {/* Decorative rings */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            right: -40, top: -40,
            width: 180, height: 180,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.08)",
            pointerEvents: "none",
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            right: 10, top: 10,
            width: 100, height: 100,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
            pointerEvents: "none",
          }}
        />

        {/* Back */}
        <button
          type="button"
          onClick={() => navigate("/emergency/sent")}
          aria-label="Back to alert status"
          style={{
            width: 38, height: 38, borderRadius: 7,
            background: "rgba(255,255,255,0.18)",
            border: "1px solid rgba(255,255,255,0.25)",
            cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            marginBottom: 10,
          }}
        >
          <ChevronLeft size={18} color="white" />
        </button>

        {/* Big checkmark badge */}
        <div className="flex items-center gap-3">
          <div
            style={{
              width: 62, height: 62, borderRadius: "50%",
              background: "rgba(255,255,255,0.20)",
              border: "3px solid rgba(255,255,255,0.55)",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}
            aria-hidden="true"
          >
            <CheckCircle2 size={32} color="white" strokeWidth={2} />
          </div>
          <div>
            <p
              style={{
                fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.75)",
                letterSpacing: "0.8px", margin: 0,
              }}
            >
              SMART PARK SECURITY
            </p>
            <h1
              style={{
                fontSize: 20, fontWeight: 900, color: "white",
                margin: "3px 0 0", lineHeight: 1.15, fontFamily: FONT_HEAD,
              }}
            >
              Your child has{"\n"}been found! 🎉
            </h1>
            <div className="flex items-center gap-1.5 mt-1.5">
              <Clock size={12} color="rgba(255,255,255,0.75)" aria-hidden="true" />
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.80)" }}>Found at 9:49 AM · Case SP-2024-0847</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Scrollable body ──────────────────────── */}
      <div className="flex-1 px-4 pt-3 pb-2">

        {/* ── Child details card ── */}
        <Card>
          <div className="flex items-center gap-2 mb-2">
            <User size={14} color={PURPLE} aria-hidden="true" />
            <span style={{ fontSize: 11, fontWeight: 700, color: PURPLE, letterSpacing: "0.4px", textTransform: "uppercase" }}>
              Child Details
            </span>
          </div>

          {/* Avatar + name row */}
          <div className="flex items-center gap-3 mb-2 pb-2" style={{ borderBottom: `1px solid ${BORDER}` }}>
            <div
              style={{
                width: 52, height: 52, borderRadius: "50%",
                background: "#EEF0FB",
                border: `2.5px solid ${PURPLE}`,
                flexShrink: 0,
                overflow: "hidden",
              }}
              aria-hidden="true"
            >
              <img
                src="https://images.unsplash.com/photo-1644966825640-bf597f873b89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGJveSUyMGNoaWxkJTIwcG9ydHJhaXQlMjBzbWlsaW5nfGVufDF8fHx8MTc3Njg1Mjg1NXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Ali Mohamed"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div>
              <p style={{ fontSize: 16, fontWeight: 800, color: BLUE, margin: 0, fontFamily: FONT_HEAD }}>
                Ali Mohamed
              </p>
              <p style={{ fontSize: 12, color: TEXT_LO, margin: "1px 0 0" }}>Male · 8 years old</p>
            </div>
            <div
              className="ml-auto px-2 py-1 rounded-full"
              style={{ background: "#E6FDF4", flexShrink: 0 }}
              aria-label="Child is safe"
            >
              <span style={{ fontSize: 11, fontWeight: 700, color: GREEN }}>Safe ✓</span>
            </div>
          </div>

          <div style={{ borderBottom: "none" }}>
            <InfoRow
              icon={<User size={14} color={PURPLE} />}
              label="Description"
              value="White T-shirt, blue jeans, white sneakers"
            />
          </div>
        </Card>

        {/* ── Found location card ── */}
        <Card>
          <div className="flex items-center gap-2 mb-2">
            <MapPin size={14} color={GREEN} aria-hidden="true" />
            <span style={{ fontSize: 11, fontWeight: 700, color: GREEN, letterSpacing: "0.4px", textTransform: "uppercase" }}>
              Found Location
            </span>
          </div>

          {/* Map placeholder */}
          <div
            className="relative overflow-hidden mb-2"
            style={{
              height: 90, borderRadius: 10,
              background: "linear-gradient(135deg, #D6E9C6, #C2D9B4)",
            }}
            role="img"
            aria-label="Map showing Main Fountain Area in Zone C"
          >
            <svg
              viewBox="0 0 300 100"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <rect width="300" height="100" fill="#D6E9C6" />
              <ellipse cx="150" cy="50" rx="60" ry="35" fill="#C6E8A8" opacity="0.7" />
              <path d="M 0 50 Q 80 40 150 50 Q 220 60 300 50" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" />
              <circle cx="150" cy="50" r="12" fill="#70B9E8" opacity="0.7" />
              <circle cx="150" cy="50" r="6" fill="#4AA0D5" />
              <text x="150" y="20" textAnchor="middle" fontSize="9" fill="#10774A" fontWeight="700" fontFamily="Inter,sans-serif">
                Zone C — Main Fountain Area
              </text>
            </svg>

            {/* Pin */}
            <div
              style={{
                position: "absolute",
                left: "50%", top: "50%",
                transform: "translate(-50%, -100%)",
                display: "flex", flexDirection: "column", alignItems: "center",
              }}
              aria-hidden="true"
            >
              <div
                style={{
                  width: 28, height: 28, borderRadius: "50% 50% 50% 0",
                  transform: "rotate(-45deg)",
                  background: GREEN,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: `0 4px 12px rgba(0,168,107,0.45)`,
                }}
              >
                <User size={12} color="white" style={{ transform: "rotate(45deg)" }} />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-0">
            <InfoRow
              icon={<MapPin size={14} color={GREEN} />}
              label="Exact location"
              value="Main Fountain Area, Zone C"
              valueColor={GREEN}
            />
            <div style={{ borderBottom: "none" }}>
              <InfoRow
                icon={<Navigation size={14} color={BLUE} />}
                label="From your last location"
                value="~320 m · 4 min walk"
                valueColor={BLUE}
              />
            </div>
          </div>
        </Card>

        {/* ── Security officer card ── */}
        <Card>
          <div className="flex items-center gap-2 mb-2">
            <Shield size={14} color={BLUE} aria-hidden="true" />
            <span style={{ fontSize: 11, fontWeight: 700, color: BLUE, letterSpacing: "0.4px", textTransform: "uppercase" }}>
              Security Officer
            </span>
          </div>

          <div className="flex items-center gap-3">
            
            <div className="flex-1">
              <p style={{ fontSize: 14, fontWeight: 700, color: BLUE, margin: 0, fontFamily: FONT_HEAD }}>
                Officer Khalid Al-Mansour
              </p>
              <p style={{ fontSize: 11, color: TEXT_LO, margin: "1px 0 0" }}>Smart Park Security · Badge #SP-047</p>
            </div>
            <button
              type="button"
              aria-label="Call Officer Khalid Al-Mansour"
              style={{
                width: 38, height: 38, borderRadius: 7,
                background: "#E6FDF4",
                border: `1.5px solid ${MINT}`,
                cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Phone size={15} color={GREEN} aria-hidden="true" />
            </button>
          </div>

          {/* Instruction banner */}
          <div
            className="mt-2 px-3 py-2.5"
            style={{
              background: "#EEF0FB",
              borderRadius: 7,
              border: `1px solid #C2C7E9`,
            }}
            role="note"
          >
            <div className="flex items-start gap-2">
              <MapPin size={13} color={BLUE} style={{ flexShrink: 0, marginTop: 1 }} aria-hidden="true" />
              <p style={{ fontSize: 12, color: BLUE, margin: 0, lineHeight: 1.5, fontWeight: 500 }}>
                Please head to the <strong>Main Fountain in Zone C</strong>. Show your ID and case number <strong>SP-2024-0847</strong> to the officer.
              </p>
            </div>
          </div>
        </Card>

      </div>

      {/* ── Sticky bottom CTAs ── */}
      <div
        style={{
          position: "sticky",
          bottom: 0,
          background: "white",
          borderTop: `1px solid ${BORDER}`,
          padding: "12px 16px 20px",
          display: "flex",
          flexDirection: "column",
          gap: 8,
          zIndex: 10,
          boxShadow: "0 -4px 16px rgba(0,0,0,0.08)",
        }}
      >
        <button
          type="button"
          onClick={handleGetDirections}
          aria-label="Get directions to Main Fountain, Zone C"
          style={{
            width: "100%",
            height: 52,
            borderRadius: 7,
            background: navigating ? "#EEF0FB" : BLUE,
            border: navigating ? `1.5px solid ${BLUE}` : "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            transition: "background 0.2s",
          }}
        >
          <Navigation size={17} color={navigating ? BLUE : "white"} aria-hidden="true" />
          <span style={{ fontSize: 15, fontWeight: 700, color: navigating ? BLUE : "white", fontFamily: FONT_HEAD }}>
            {navigating ? "Opening Navigation…" : "Get Directions"}
          </span>
        </button>

        <EdsButton
          variant="success"
          onClick={() => navigate("/emergency/reunion")}
          aria-label="Confirm I have collected my child"
          leftIcon={<CheckCircle2 size={19} color="white" strokeWidth={2.5} />}
        >
          I've Got Ali — Confirm Reunion
        </EdsButton>
      </div>
    </div>
  );
}