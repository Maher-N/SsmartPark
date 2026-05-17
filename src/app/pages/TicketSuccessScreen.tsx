/**
 * TicketSuccessScreen — Step 3 of 3: Purchase confirmed
 * Features: animated QR code, Apple Wallet, calendar, share,
 * smart reminder setup, AR navigation, continue exploring
 */

import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import {
  CheckCircle2, Calendar, Share2, Navigation, Bell,
  Ticket, ChevronRight, QrCode, MapPin, Clock, Users,
} from "lucide-react";
import { TICKETS } from "../data/ticketsData";
import { TicketQRCode } from "../components/TicketQRCode";

const BLUE  = "#001081";
const MINT  = "#1FED93";

export function TicketSuccessScreen() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    ticketId   = "ar-garden",
    date       = "Tue, May 20",
    time       = "6:30 PM",
    guests     = 2,
    total      = 0,
    payMethod  = "apple",
  } = location.state || {};

  const ticket   = TICKETS.find((t) => t.id === ticketId) ?? TICKETS[0];
  const bookingRef = `SP-${Date.now().toString().slice(-8)}`;

  const [visible, setVisible] = useState(false);
  const [reminderSet, setReminderSet] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <div
      className="flex flex-col min-h-full"
      style={{
        background: "linear-gradient(180deg, #E9FDF4 0%, #F0FFF8 45%, #F0F2FA 100%)",
        fontFamily: "Inter, sans-serif",
      }}
    >

      {/* ══ SUCCESS HEADER ══════════════════════════════════ */}
      <div
        className="shrink-0 flex flex-col items-center px-5 pt-10 pb-4"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(-20px)",
          transition: "opacity 0.5s ease, transform 0.5s ease",
        }}
      >
        {/* Animated check icon */}
        <div
          className="flex items-center justify-center mb-4"
          style={{
            width: 80, height: 80,
            background: MINT,
            borderRadius: "50%",
            boxShadow: `0 12px 32px rgba(31,237,147,0.40)`,
          }}
          aria-hidden="true"
        >
          <CheckCircle2 size={42} color={BLUE} strokeWidth={2.5} />
        </div>

        <h1
          style={{
            fontSize: 26,
            fontWeight: 800,
            color: BLUE,
            margin: "0 0 6px",
            fontFamily: "Readex Pro, Inter, sans-serif",
            textAlign: "center",
          }}
        >
          Your ticket is ready!
        </h1>
        <p style={{ fontSize: 14, color: "#10774A", margin: 0, textAlign: "center", lineHeight: 1.5 }}>
          Booking confirmed · Ref: <strong>{bookingRef}</strong>
        </p>
      </div>

      {/* ══ SCROLLABLE CONTENT ══════════════════════════════ */}
      <div
        className="flex-1 px-4 pb-36"
        style={{
          overflowY: "auto",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.6s ease 0.15s, transform 0.6s ease 0.15s",
        }}
      >

        {/* ── QR Ticket Card ──────────────────────────────── */}
        <div
          style={{
            background: "white",
            borderRadius: 14,
            border: `2px solid ${MINT}`,
            boxShadow: `0 8px 28px rgba(0,16,129,0.12)`,
            overflow: "hidden",
            marginBottom: 12,
          }}
        >
          {/* Top section */}
          <div className="flex flex-col items-center py-6 px-5">
            <p
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: BLUE,
                margin: "0 0 16px",
                textTransform: "uppercase",
                letterSpacing: "0.8px",
              }}
            >
              Smart Park · Digital Ticket
            </p>

            {/* QR code */}
            <div
              style={{
                width: 192,
                height: 192,
                background: "white",
                border: "3px solid #EAEDF7",
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 12,
              }}
              aria-label="QR code for gate entry"
            >
              <TicketQRCode size={168} color={BLUE} />
            </div>

            {/* Booking ref */}
            <div
              className="flex items-center gap-2 px-5 py-2"
              style={{ background: "#EEF0FB", borderRadius: 7, marginBottom: 4 }}
            >
              <span style={{ fontSize: 15, fontWeight: 800, color: BLUE, letterSpacing: "1.5px" }}>
                {bookingRef}
              </span>
            </div>
            <p style={{ fontSize: 11, color: "#9CA3AF", margin: 0 }}>Dynamic QR · Updates every 30 seconds</p>
          </div>

          {/* Ticket info */}
          <div
            style={{
              borderTop: "1px dashed #EAEDF7",
              padding: "14px 20px",
              background: "#F9FAFB",
            }}
          >
            <p style={{ fontSize: 16, fontWeight: 700, color: BLUE, margin: "0 0 8px" }}>
              {ticket.title}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { icon: <Calendar size={13} color="#9CA3AF" />, label: date },
                { icon: <Clock size={13} color="#9CA3AF" />, label: time },
                { icon: <Users size={13} color="#9CA3AF" />, label: `${guests} guest${guests !== 1 ? "s" : ""}` },
                { icon: <MapPin size={13} color="#9CA3AF" />, label: ticket.zone },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-1.5">
                  {icon}
                  <span style={{ fontSize: 12, color: "#374151", fontWeight: 500 }}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* VALID badge strip */}
          <div
            className="flex items-center justify-center gap-2 py-2"
            style={{ background: "#E9FDF4" }}
          >
            <div
              style={{ width: 8, height: 8, borderRadius: "50%", background: "#10774A", boxShadow: "0 0 6px #10774A" }}
              aria-hidden="true"
            />
            <span style={{ fontSize: 12, fontWeight: 700, color: "#10774A", letterSpacing: "0.5px" }}>
              TICKET VALID · Show at entrance gate
            </span>
          </div>
        </div>

        {/* ── Action buttons ──────────────────────────────── */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          {/* Apple Wallet */}
          <button
            type="button"
            aria-label="Add to Apple Wallet"
            className="flex flex-col items-center justify-center gap-2 transition-transform active:scale-[0.97]"
            style={{
              height: 72,
              background: "white",
              borderRadius: 7,
              border: "1.5px solid #EAEDF7",
              boxShadow: "0 2px 8px rgba(0,16,129,0.06)",
              cursor: "pointer",
            }}
          >
            <div
              style={{ width: 32, height: 22, background: "#000", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center" }}
              aria-hidden="true"
            >
              <span style={{ fontSize: 7, fontWeight: 800, color: "white" }}>Wallet</span>
            </div>
            <span style={{ fontSize: 11, fontWeight: 600, color: BLUE }}>Add to Wallet</span>
          </button>

          {/* Calendar */}
          <button
            type="button"
            aria-label="Add to calendar"
            className="flex flex-col items-center justify-center gap-2 transition-transform active:scale-[0.97]"
            style={{
              height: 72,
              background: "white",
              borderRadius: 7,
              border: "1.5px solid #EAEDF7",
              boxShadow: "0 2px 8px rgba(0,16,129,0.06)",
              cursor: "pointer",
            }}
          >
            <Calendar size={22} color={BLUE} aria-hidden="true" />
            <span style={{ fontSize: 11, fontWeight: 600, color: BLUE }}>Add to Calendar</span>
          </button>

          {/* Share */}
          <button
            type="button"
            aria-label="Share ticket"
            className="flex flex-col items-center justify-center gap-2 transition-transform active:scale-[0.97]"
            style={{
              height: 72,
              background: "white",
              borderRadius: 7,
              border: "1.5px solid #EAEDF7",
              boxShadow: "0 2px 8px rgba(0,16,129,0.06)",
              cursor: "pointer",
            }}
          >
            <Share2 size={22} color={BLUE} aria-hidden="true" />
            <span style={{ fontSize: 11, fontWeight: 600, color: BLUE }}>Share Ticket</span>
          </button>

          {/* AR Navigate */}
          <button
            type="button"
            onClick={() => navigate("/navigation")}
            aria-label="Navigate to entrance with AR"
            className="flex flex-col items-center justify-center gap-2 transition-transform active:scale-[0.97]"
            style={{
              height: 72,
              background: BLUE,
              borderRadius: 7,
              border: "none",
              boxShadow: "0 4px 14px rgba(0,16,129,0.28)",
              cursor: "pointer",
            }}
          >
            <Navigation size={22} color={MINT} aria-hidden="true" />
            <span style={{ fontSize: 11, fontWeight: 600, color: "white" }}>Navigate</span>
          </button>
        </div>

        {/* ── Smart Reminder ──────────────────────────────── */}
        <button
          type="button"
          onClick={() => setReminderSet(!reminderSet)}
          aria-pressed={reminderSet}
          aria-label={reminderSet ? "Smart reminder is on" : "Set a smart reminder"}
          className="w-full flex items-center gap-3 transition-transform active:scale-[0.99]"
          style={{
            background: reminderSet
              ? "linear-gradient(135deg, #EEF0FB 0%, #E8EAF6 100%)"
              : "white",
            border: reminderSet ? `1.5px solid #C2C7E9` : "1.5px solid #EAEDF7",
            borderRadius: 7,
            padding: "14px 16px",
            cursor: "pointer",
            marginBottom: 12,
            boxShadow: "0 2px 8px rgba(0,16,129,0.06)",
          }}
        >
          <div
            style={{
              width: 40, height: 40,
              background: reminderSet ? BLUE : "#EEF0FB",
              borderRadius: 7,
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}
            aria-hidden="true"
          >
            <Bell size={18} color={reminderSet ? MINT : BLUE} />
          </div>
          <div className="flex-1 text-left">
            <p style={{ fontSize: 13, fontWeight: 700, color: BLUE, margin: 0 }}>
              {reminderSet ? "Smart reminder is set ✓" : "Set a smart reminder"}
            </p>
            <p style={{ fontSize: 11, color: "#9CA3AF", margin: "2px 0 0" }}>
              {reminderSet
                ? `You'll be notified 1 hour before: ${time}`
                : "Get crowd level, weather & AR route alerts"}
            </p>
          </div>
          {!reminderSet && (
            <ChevronRight size={16} color="#C2C7E9" aria-hidden="true" />
          )}
        </button>

        {/* ── My Tickets shortcut ─────────────────────────── */}
        <button
          type="button"
          onClick={() => navigate("/tickets/my")}
          aria-label="View all my tickets"
          className="w-full flex items-center gap-3 transition-transform active:scale-[0.99]"
          style={{
            background: "white",
            border: "1.5px solid #EAEDF7",
            borderRadius: 7,
            padding: "14px 16px",
            cursor: "pointer",
            marginBottom: 12,
            boxShadow: "0 2px 8px rgba(0,16,129,0.06)",
          }}
        >
          <div
            style={{ width: 40, height: 40, background: "#EEF0FB", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
            aria-hidden="true"
          >
            <Ticket size={18} color={BLUE} />
          </div>
          <div className="flex-1 text-left">
            <p style={{ fontSize: 13, fontWeight: 700, color: BLUE, margin: 0 }}>View My Tickets</p>
            <p style={{ fontSize: 11, color: "#9CA3AF", margin: "2px 0 0" }}>Manage all your bookings</p>
          </div>
          <ChevronRight size={16} color="#C2C7E9" aria-hidden="true" />
        </button>

        {/* Info note */}
        <p style={{ fontSize: 11, color: "#9CA3AF", textAlign: "center", lineHeight: 1.6 }}>
          Your ticket is available offline. Brightness will auto-increase when opened at the gate.
        </p>
      </div>

      {/* ══ STICKY FOOTER ═══════════════════════════════════ */}
      <div
        className="shrink-0 px-4 pt-4 pb-6"
        style={{
          position: "fixed",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "100%",
          maxWidth: 430,
          background: "white",
          borderTop: "1px solid #EAEDF7",
          boxShadow: "0 -4px 20px rgba(0,16,129,0.10)",
          zIndex: 20,
        }}
      >
        <button
          type="button"
          onClick={() => navigate("/")}
          aria-label="Continue exploring the park"
          className="w-full flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
          style={{
            height: 52,
            background: BLUE,
            border: "none",
            borderRadius: 7,
            cursor: "pointer",
          }}
        >
          <span style={{ fontSize: 15, fontWeight: 700, color: "white" }}>Continue Exploring</span>
          <ChevronRight size={18} color={MINT} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
