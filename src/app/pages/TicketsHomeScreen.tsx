/**
 * TicketsHomeScreen — Smart Park Tickets Hub
 * Entry point for the full tickets feature:
 * - Active ticket quick-access
 * - AI-powered recommendations
 * - Category browsing
 * - My Tickets management shortcut
 */

import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft, Bell, ChevronRight, MapPin, Star, Clock, Users,
  Ticket, Zap, QrCode, CalendarDays, TrendingUp, Sparkles,
} from "lucide-react";
import { TICKETS, CATEGORIES, BADGE_COLORS } from "../data/ticketsData";
import { useNotifications } from "../context/NotificationsContext";
import { RiyalSign } from "../components/RiyalSign";

/* ── Brand tokens ───────────────────────────────────────── */
const BLUE = "#001081";
const MINT = "#1FED93";
const BG   = "#F0F2FA";

/* ── Small badge chip ───────────────────────────────────── */
function Badge({ label }: { label: string }) {
  const style = BADGE_COLORS[label] ?? { bg: "#F0F2FA", text: "#374151" };
  return (
    <span
      style={{
        fontSize: 10,
        fontWeight: 700,
        padding: "2px 7px",
        borderRadius: 20,
        background: style.bg,
        color: style.text,
        whiteSpace: "nowrap",
        fontFamily: "Inter, sans-serif",
        letterSpacing: "0.2px",
      }}
    >
      {label}
    </span>
  );
}

/* ── Ticket card for home featured list ─────────────────── */
function FeaturedTicketCard({ ticket, onPress }: {
  ticket: typeof TICKETS[0];
  onPress: () => void;
}) {
  const availColor =
    ticket.availability === "limited" ? "#D97706"
    : ticket.availability === "sold-out" ? "#DC2626"
    : "#10774A";

  return (
    <button
      type="button"
      onClick={onPress}
      aria-label={`${ticket.title} — ${ticket.price > 0 ? ticket.price + " SAR" : "Free"}`}
      className="w-full text-left transition-transform active:scale-[0.99]"
      style={{
        background: "white",
        border: "1.5px solid #EAEDF7",
        borderRadius: 7,
        boxShadow: "0 2px 10px rgba(0,16,129,0.07)",
        overflow: "hidden",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Hero image */}
      <div style={{ position: "relative", height: 140, flexShrink: 0 }}>
        <img
          src={ticket.image}
          alt={ticket.title}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.55) 100%)",
          }}
        />
        {/* Category tag */}
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            background: "rgba(0,16,129,0.85)",
            backdropFilter: "blur(6px)",
            borderRadius: 5,
            padding: "3px 8px",
          }}
        >
          <span style={{ fontSize: 10, fontWeight: 700, color: "white", letterSpacing: "0.3px" }}>
            {ticket.category.toUpperCase()}
          </span>
        </div>
        {/* Price badge */}
        <div
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            background: ticket.price === 0 ? MINT : "white",
            borderRadius: 5,
            padding: "3px 9px",
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 800, color: BLUE, display: "inline-flex", alignItems: "center", gap: 2 }}>
            {ticket.price === 0 ? "Free" : <><RiyalSign size={11} color="blue" />{ticket.price}</>}
          </span>
        </div>
        {/* Rating */}
        <div
          className="flex items-center gap-1"
          style={{
            position: "absolute",
            bottom: 10,
            right: 10,
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(4px)",
            borderRadius: 5,
            padding: "2px 7px",
          }}
        >
          <Star size={10} color="#FCD34D" fill="#FCD34D" aria-hidden="true" />
          <span style={{ fontSize: 11, fontWeight: 700, color: "white" }}>{ticket.rating}</span>
        </div>
      </div>

      {/* Card body */}
      <div style={{ padding: "12px 14px 14px" }}>
        <p style={{ fontSize: 15, fontWeight: 700, color: BLUE, margin: "0 0 4px", lineHeight: 1.3 }}>
          {ticket.title}
        </p>

        {/* Badges */}
        {ticket.badges.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {ticket.badges.map((b) => <Badge key={b} label={b} />)}
          </div>
        )}

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <MapPin size={11} color="#9CA3AF" aria-hidden="true" />
            <span style={{ fontSize: 11, color: "#6B7280" }}>{ticket.zone}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={11} color="#9CA3AF" aria-hidden="true" />
            <span style={{ fontSize: 11, color: "#6B7280" }}>{ticket.duration}</span>
          </div>
          {ticket.seatsLeft && (
            <span style={{ fontSize: 11, fontWeight: 600, color: availColor }}>
              {ticket.seatsLeft} left
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

/* ── Main screen ─────────────────────────────────────────── */
export function TicketsHomeScreen() {
  const navigate = useNavigate();
  const { toggle } = useNotifications();
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredTickets = activeCategory === "all"
    ? TICKETS
    : TICKETS.filter((t) => t.category === activeCategory);

  return (
    <div className="flex flex-col min-h-full" style={{ background: BG, fontFamily: "Inter, sans-serif" }}>

      {/* ══ HEADER ══════════════════════════════════════════ */}
      <div
        className="shrink-0"
        style={{
          background: `linear-gradient(135deg, ${BLUE} 0%, #525DC1 100%)`,
          position: "sticky",
          top: 0,
          zIndex: 20,
        }}
      >
        <div className="flex items-center justify-between px-5 py-4">
          <button
            type="button"
            onClick={() => navigate("/")}
            aria-label="Back to home"
            className="flex items-center justify-center"
            style={{
              width: 44, height: 44,
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.25)",
              cursor: "pointer",
              borderRadius: 7,
            }}
          >
            <ArrowLeft size={20} color="white" aria-hidden="true" />
          </button>

          <div className="flex-1 text-center">
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", margin: 0 }}>Smart Park</p>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: "white", margin: 0, fontFamily: "Readex Pro, Inter, sans-serif" }}>
              Tickets
            </h1>
          </div>

          <button
            type="button"
            onClick={toggle}
            aria-label="Notifications"
            className="flex items-center justify-center relative"
            style={{
              width: 44, height: 44,
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.25)",
              cursor: "pointer",
              borderRadius: 7,
            }}
          >
            <Bell size={18} color="white" aria-hidden="true" />
            <div
              aria-hidden="true"
              style={{
                position: "absolute", top: 8, right: 8,
                width: 8, height: 8, borderRadius: "50%",
                background: MINT, border: "1.5px solid rgba(255,255,255,0.6)",
              }}
            />
          </button>
        </div>

        {/* Quick stats bar */}
        <div className="flex items-center gap-3 px-5 pb-4">
          <button
            type="button"
            onClick={() => navigate("/tickets/my")}
            aria-label="View my tickets — 3 tickets"
            className="flex items-center gap-2 px-3 py-2"
            style={{
              background: "rgba(255,255,255,0.18)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: 7,
              cursor: "pointer",
            }}
          >
            <Ticket size={14} color={MINT} aria-hidden="true" />
            <span style={{ fontSize: 12, fontWeight: 600, color: "white" }}>My Tickets (3)</span>
            <ChevronRight size={12} color="rgba(255,255,255,0.7)" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => navigate("/tickets/browse")}
            aria-label="Browse all tickets"
            className="flex items-center gap-2 px-3 py-2"
            style={{
              background: MINT,
              border: "none",
              borderRadius: 7,
              cursor: "pointer",
            }}
          >
            <TrendingUp size={14} color={BLUE} aria-hidden="true" />
            <span style={{ fontSize: 12, fontWeight: 700, color: BLUE }}>Browse All</span>
          </button>
        </div>
      </div>

      {/* ══ BODY ════════════════════════════════════════════ */}
      <div className="flex-1 pb-6" style={{ overflowX: "hidden" }}>

        {/* ── Active Ticket Banner ─────────────────────────── */}
        <div className="px-4 pt-4">
          <button
            type="button"
            onClick={() => navigate("/tickets/qr", { state: { ticketId: "family-zone" } })}
            aria-label="Family Adventure Zone — Today at 4:00 PM — Tap to view QR"
            className="w-full text-left transition-transform active:scale-[0.99]"
            style={{
              background: "linear-gradient(135deg, #0D8F56 0%, #10774A 100%)",
              borderRadius: 7,
              padding: "14px 16px",
              boxShadow: "0 6px 20px rgba(16,119,74,0.30)",
              border: "none",
              cursor: "pointer",
              display: "block",
              marginBottom: 16,
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="flex items-center justify-center"
                  style={{ width: 44, height: 44, background: "rgba(255,255,255,0.2)", borderRadius: 7 }}
                  aria-hidden="true"
                >
                  <QrCode size={22} color="white" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div
                      style={{
                        width: 7, height: 7, borderRadius: "50%",
                        background: MINT, boxShadow: `0 0 6px ${MINT}`,
                      }}
                      aria-hidden="true"
                    />
                    <span style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.85)", letterSpacing: "0.5px" }}>
                      ACTIVE TICKET
                    </span>
                  </div>
                  <p style={{ fontSize: 15, fontWeight: 700, color: "white", margin: 0, lineHeight: 1.2 }}>
                    Family Adventure Zone
                  </p>
                  <p style={{ fontSize: 12, color: "rgba(255,255,255,0.8)", margin: "2px 0 0" }}>
                    Today · 4:00 PM · 2 Adults, 1 Child
                  </p>
                </div>
              </div>
              <div
                className="flex flex-col items-center justify-center"
                style={{
                  width: 52, height: 52,
                  background: "rgba(255,255,255,0.15)",
                  border: "1.5px solid rgba(255,255,255,0.3)",
                  borderRadius: 7,
                }}
                aria-hidden="true"
              >
                <span style={{ fontSize: 9, color: "rgba(255,255,255,0.7)", fontWeight: 600, letterSpacing: "0.3px" }}>TAP FOR</span>
                <QrCode size={18} color="white" />
                <span style={{ fontSize: 9, color: "rgba(255,255,255,0.7)", fontWeight: 600, letterSpacing: "0.3px" }}>QR CODE</span>
              </div>
            </div>
          </button>
        </div>

        {/* ── AI Smart Suggestion ─────────────────────────── */}
        <div className="px-4 mb-4">
          <div
            className="flex items-start gap-3 p-4"
            style={{
              background: `linear-gradient(135deg, #EEF0FB 0%, #E8EAF6 100%)`,
              borderRadius: 7,
              border: `1.5px solid #C2C7E9`,
            }}
          >
            <div
              className="flex items-center justify-center shrink-0"
              style={{ width: 38, height: 38, background: BLUE, borderRadius: 7 }}
              aria-hidden="true"
            >
              <Sparkles size={18} color={MINT} />
            </div>
            <div className="flex-1">
              <p style={{ fontSize: 12, fontWeight: 700, color: BLUE, margin: "0 0 2px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                AI Smart Pick
              </p>
              <p style={{ fontSize: 13, fontWeight: 600, color: "#212121", margin: 0, lineHeight: 1.4 }}>
                Best time for AR Garden Tour: <span style={{ color: "#10774A" }}>6:30 PM</span>
              </p>
              <p style={{ fontSize: 11, color: "#6B7280", margin: "2px 0 0" }}>
                Crowd level currently Low · Weather is clear · 4 min away
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/tickets/detail", { state: { ticketId: "ar-garden" } })}
              aria-label="View AR Garden Tour details"
              style={{
                minWidth: 44, minHeight: 44,
                background: "transparent",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ChevronRight size={18} color={BLUE} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* ── Upcoming Reminder ───────────────────────────── */}
        <div className="px-4 mb-5">
          <div
            className="flex items-center gap-3 p-3"
            style={{
              background: "white",
              borderRadius: 7,
              border: "1.5px solid #EAEDF7",
              boxShadow: "0 2px 8px rgba(0,16,129,0.06)",
            }}
          >
            <div
              className="flex items-center justify-center shrink-0"
              style={{ width: 36, height: 36, background: "#FFF3CD", borderRadius: 6 }}
              aria-hidden="true"
            >
              <CalendarDays size={18} color="#D97706" />
            </div>
            <div className="flex-1">
              <p style={{ fontSize: 13, fontWeight: 600, color: "#212121", margin: 0 }}>
                Evening Fountain Show — this Friday
              </p>
              <p style={{ fontSize: 11, color: "#9CA3AF", margin: "1px 0 0" }}>
                Fri, May 23 · 8:30 PM · 15 seats remaining
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/tickets/detail", { state: { ticketId: "fountain-show" } })}
              aria-label="View Evening Fountain Show"
              style={{ minWidth: 44, minHeight: 44, background: "transparent", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <ChevronRight size={16} color="#C2C7E9" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* ── Category Filters ────────────────────────────── */}
        <div className="px-4 mb-3">
          <div className="flex items-center justify-between mb-2">
            <h2 style={{ fontSize: 18, fontWeight: 700, color: BLUE, margin: 0, fontFamily: "Readex Pro, Inter, sans-serif" }}>
              Explore Tickets
            </h2>
            <button
              type="button"
              onClick={() => navigate("/tickets/browse")}
              aria-label="Browse all tickets"
              className="flex items-center gap-1"
              style={{ minHeight: 44, background: "transparent", border: "none", cursor: "pointer", padding: "0 4px" }}
            >
              <span style={{ fontSize: 13, fontWeight: 600, color: BLUE }}>See all</span>
              <ChevronRight size={14} color={BLUE} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className="flex gap-2 no-scrollbar mb-4"
          style={{
            overflowX: "auto",
            paddingLeft: 16,
            paddingRight: 16,
            paddingBottom: 4,
            scrollSnapType: "x mandatory",
          }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              aria-label={`Filter by ${cat.label}`}
              aria-pressed={activeCategory === cat.id}
              style={{
                flexShrink: 0,
                scrollSnapAlign: "start",
                height: 36,
                padding: "0 14px",
                borderRadius: 20,
                border: activeCategory === cat.id ? "none" : "1.5px solid #D1D5DB",
                background: activeCategory === cat.id ? BLUE : "white",
                color: activeCategory === cat.id ? "white" : "#374151",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "Inter, sans-serif",
                whiteSpace: "nowrap",
                transition: "all 0.2s ease",
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* ── Ticket Cards List ──────────────────────────── */}
        <div className="px-4 flex flex-col gap-3">
          {filteredTickets.map((ticket) => (
            <FeaturedTicketCard
              key={ticket.id}
              ticket={ticket}
              onPress={() => navigate("/tickets/detail", { state: { ticketId: ticket.id } })}
            />
          ))}

          {filteredTickets.length === 0 && (
            <div className="flex flex-col items-center py-12">
              <div
                className="flex items-center justify-center mb-4"
                style={{ width: 64, height: 64, background: "#EEF0FB", borderRadius: 14 }}
                aria-hidden="true"
              >
                <Ticket size={28} color={BLUE} />
              </div>
              <p style={{ fontSize: 16, fontWeight: 700, color: BLUE, margin: "0 0 6px", textAlign: "center" }}>
                No tickets in this category
              </p>
              <p style={{ fontSize: 13, color: "#9CA3AF", margin: 0, textAlign: "center" }}>
                Try browsing all categories to find more experiences
              </p>
            </div>
          )}
        </div>

        {/* ── Quick action bar ────────────────────────────── */}
        <div className="px-4 mt-5">
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => navigate("/tickets/my")}
              aria-label="View My Tickets"
              className="flex flex-col items-center justify-center gap-2 transition-transform active:scale-[0.97]"
              style={{
                height: 84,
                background: "white",
                borderRadius: 7,
                border: "1.5px solid #EAEDF7",
                boxShadow: "0 2px 8px rgba(0,16,129,0.07)",
                cursor: "pointer",
              }}
            >
              <div style={{ width: 36, height: 36, background: "#EEF0FB", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Ticket size={18} color={BLUE} aria-hidden="true" />
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: BLUE }}>My Tickets</span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/tickets/browse")}
              aria-label="Browse all experiences"
              className="flex flex-col items-center justify-center gap-2 transition-transform active:scale-[0.97]"
              style={{
                height: 84,
                background: BLUE,
                borderRadius: 7,
                border: "none",
                boxShadow: "0 4px 14px rgba(0,16,129,0.3)",
                cursor: "pointer",
              }}
            >
              <div style={{ width: 36, height: 36, background: "rgba(255,255,255,0.15)", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Zap size={18} color={MINT} aria-hidden="true" />
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: "white" }}>Browse All</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}