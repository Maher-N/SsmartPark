/**
 * TicketQRScreen — Full-screen QR code for gate entry
 * Features: large QR, dynamic refresh indicator, brightness note,
 * navigate to entrance, show all tickets, anti-fraud copy,
 * offline availability, ticket validity timer
 */

import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import {
  ArrowLeft, Navigation, Ticket, Wifi, WifiOff,
  Sun, Shield, Clock, Users, MapPin, Calendar,
  RotateCcw,
} from "lucide-react";
import { TICKETS } from "../data/ticketsData";
import { TicketQRCode } from "../components/TicketQRCode";

const BLUE = "#001081";
const MINT = "#1FED93";

export function TicketQRScreen() {
  const navigate  = useNavigate();
  const location  = useLocation();

  const {
    ticketId   = "family-zone",
    bookingRef = "SP-20240001",
    date       = "Today",
    time       = "4:00 PM",
    guests     = 3,
  } = location.state || {};

  const ticket = TICKETS.find((t) => t.id === ticketId) ?? TICKETS[0];

  const [secondsLeft, setSecondsLeft] = useState(30);
  const [isOnline,    setIsOnline]    = useState(true);
  const [refreshing,  setRefreshing]  = useState(false);

  /* ── Countdown to QR refresh ─────────────────────────── */
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setRefreshing(true);
          setTimeout(() => setRefreshing(false), 600);
          return 30;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  /* ── Simulate connectivity ───────────────────────────── */
  useEffect(() => {
    const handler = () => setIsOnline(navigator.onLine);
    window.addEventListener("online",  handler);
    window.addEventListener("offline", handler);
    return () => {
      window.removeEventListener("online",  handler);
      window.removeEventListener("offline", handler);
    };
  }, []);

  return (
    <div
      className="flex flex-col min-h-full"
      style={{
        background: `linear-gradient(180deg, ${BLUE} 0%, #0A0F50 100%)`,
        fontFamily: "Inter, sans-serif",
      }}
    >

      {/* ══ HEADER ══════════════════════════════════════════ */}
      <div
        className="shrink-0 flex items-center justify-between px-4 pt-4 pb-3"
        style={{ position: "sticky", top: 0, zIndex: 20 }}
      >
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="flex items-center justify-center"
          style={{
            width: 44, height: 44,
            background: "rgba(255,255,255,0.12)",
            border: "1px solid rgba(255,255,255,0.2)",
            cursor: "pointer",
            borderRadius: 7,
          }}
        >
          <ArrowLeft size={20} color="white" aria-hidden="true" />
        </button>

        <div className="text-center">
          <h1
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: "white",
              margin: 0,
              fontFamily: "Readex Pro, Inter, sans-serif",
            }}
          >
            Entry Ticket
          </h1>
          <p style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", margin: 0 }}>
            Show this at the gate
          </p>
        </div>

        {/* Connectivity indicator */}
        <div className="flex items-center justify-center" style={{ width: 44 }}>
          {isOnline
            ? <Wifi size={18} color={MINT} aria-label="Online" />
            : <WifiOff size={18} color="#FCA5A5" aria-label="Offline — ticket available offline" />}
        </div>
      </div>

      {/* ── Brightness + status bar ─────────────────────── */}
      <div
        className="flex items-center justify-center gap-2 mx-4 mb-4 px-4 py-2"
        style={{
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: 7,
        }}
      >
        <Sun size={14} color={MINT} aria-hidden="true" />
        <span style={{ fontSize: 12, fontWeight: 500, color: "rgba(255,255,255,0.85)" }}>
          Brightness auto-set to maximum for scanning
        </span>
      </div>

      {/* ══ MAIN QR CARD ════════════════════════════════════ */}
      <div className="px-4 flex-1 flex flex-col" style={{ overflowY: "auto", paddingBottom: 120 }}>
        <div
          style={{
            background: "white",
            borderRadius: 14,
            overflow: "hidden",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
          }}
        >
          {/* VALID header strip */}
          <div
            className="flex items-center justify-between px-5 py-3"
            style={{ background: "#E9FDF4" }}
          >
            <div className="flex items-center gap-2">
              <div
                aria-hidden="true"
                style={{
                  width: 9, height: 9, borderRadius: "50%",
                  background: "#10774A",
                  boxShadow: "0 0 8px rgba(16,119,74,0.7)",
                  animation: "qrPulse 2s infinite",
                }}
              />
              <span style={{ fontSize: 12, fontWeight: 800, color: "#10774A", letterSpacing: "0.6px" }}>
                VALID TICKET
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Shield size={12} color="#10774A" aria-hidden="true" />
              <span style={{ fontSize: 11, fontWeight: 600, color: "#10774A" }}>Verified</span>
            </div>
          </div>

          {/* Experience name */}
          <div className="px-5 pt-4 pb-3">
            <p
              style={{
                fontSize: 18,
                fontWeight: 800,
                color: BLUE,
                margin: 0,
                fontFamily: "Readex Pro, Inter, sans-serif",
              }}
            >
              {ticket.title}
            </p>
            <p style={{ fontSize: 13, color: "#9CA3AF", margin: "4px 0 0" }}>
              Smart Park · Visitor Experience
            </p>
          </div>

          {/* QR code area */}
          <div
            className="flex flex-col items-center py-5 px-5"
          >
            <div
              style={{
                width: 230,
                height: 230,
                background: refreshing ? "#F9FAFB" : "white",
                border: "3px solid #EAEDF7",
                borderRadius: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "opacity 0.3s ease",
                opacity: refreshing ? 0.5 : 1,
                position: "relative",
              }}
              aria-label={`QR code for ${ticket.title} — Booking ${bookingRef}`}
            >
              <TicketQRCode size={204} color={BLUE} />
              {refreshing && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "rgba(255,255,255,0.6)",
                    borderRadius: 11,
                  }}
                  aria-hidden="true"
                >
                  <RotateCcw size={28} color={BLUE} style={{ animation: "spin 0.6s linear infinite" }} />
                </div>
              )}
            </div>

            {/* Refresh timer */}
            <div className="flex items-center gap-2 mt-3">
              <div
                style={{
                  width: 6, height: 6, borderRadius: "50%",
                  background: secondsLeft > 10 ? MINT : "#F59E0B",
                  boxShadow: secondsLeft > 10
                    ? `0 0 6px ${MINT}`
                    : "0 0 6px #F59E0B",
                  animation: "qrPulse 1.5s infinite",
                }}
                aria-hidden="true"
              />
              <span style={{ fontSize: 11, color: "#6B7280" }}>
                Refreshes in{" "}
                <strong style={{ color: secondsLeft > 10 ? "#10774A" : "#D97706" }}>
                  {secondsLeft}s
                </strong>
                {" "}· Anti-fraud dynamic QR
              </span>
            </div>
          </div>

          {/* Booking reference */}
          <div
            className="flex items-center justify-center mx-5 mb-4 py-2"
            style={{ background: "#F0F2FA", borderRadius: 7 }}
          >
            <span style={{ fontSize: 14, fontWeight: 800, color: BLUE, letterSpacing: "2px" }}>
              {bookingRef}
            </span>
          </div>

          {/* Ticket details grid */}
          <div
            className="grid grid-cols-2 gap-0"
            style={{ borderTop: "1px dashed #EAEDF7" }}
          >
            {[
              { icon: <Calendar size={14} color="#9CA3AF" />, label: "Date", value: date },
              { icon: <Clock size={14} color="#9CA3AF" />, label: "Time", value: time },
              { icon: <Users size={14} color="#9CA3AF" />, label: "Guests", value: `${guests} guest${guests !== 1 ? "s" : ""}` },
              { icon: <MapPin size={14} color="#9CA3AF" />, label: "Zone", value: ticket.zone },
            ].map(({ icon, label, value }, i) => (
              <div
                key={label}
                style={{
                  padding: "12px 16px",
                  borderRight: i % 2 === 0 ? "1px solid #F0F2FA" : "none",
                  borderBottom: i < 2 ? "1px solid #F0F2FA" : "none",
                }}
              >
                <div className="flex items-center gap-1.5 mb-0.5">
                  {icon}
                  <span style={{ fontSize: 10, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.4px", fontWeight: 700 }}>
                    {label}
                  </span>
                </div>
                <p style={{ fontSize: 13, fontWeight: 700, color: "#212121", margin: 0 }}>{value}</p>
              </div>
            ))}
          </div>

          {/* Offline note */}
          {!isOnline && (
            <div
              className="flex items-center gap-2 mx-4 mb-3 px-3 py-2"
              style={{ background: "#FFF9E6", borderRadius: 7 }}
            >
              <WifiOff size={13} color="#D97706" aria-hidden="true" />
              <span style={{ fontSize: 11, color: "#D97706", fontWeight: 500 }}>
                Offline mode · This ticket is saved locally
              </span>
            </div>
          )}
        </div>

        {/* Navigate to entrance */}
        <button
          type="button"
          onClick={() => navigate("/navigation")}
          aria-label="Navigate to the entrance gate with AR"
          className="w-full flex items-center gap-3 px-4 mt-4 transition-transform active:scale-[0.98]"
          style={{
            height: 56,
            background: "rgba(255,255,255,0.12)",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: 7,
            cursor: "pointer",
          }}
        >
          <div
            style={{ width: 36, height: 36, background: MINT, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
            aria-hidden="true"
          >
            <Navigation size={18} color={BLUE} />
          </div>
          <div className="flex-1 text-left">
            <p style={{ fontSize: 14, fontWeight: 700, color: "white", margin: 0 }}>Navigate to Entrance</p>
            <p style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", margin: 0 }}>
              AR arrows will guide you to {ticket.zone}
            </p>
          </div>
        </button>

        {/* Show all tickets */}
        <button
          type="button"
          onClick={() => navigate("/tickets/my")}
          aria-label="View all my tickets"
          className="w-full flex items-center justify-center gap-2 mt-3"
          style={{ height: 44, background: "transparent", border: "none", cursor: "pointer" }}
        >
          <Ticket size={14} color="rgba(255,255,255,0.7)" aria-hidden="true" />
          <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>
            Show all tickets
          </span>
        </button>
      </div>

      <style>{`
        @keyframes qrPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.3); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
