/**
 * MyTicketsScreen — Manage all your tickets
 * Tabs: Active | Upcoming | Past | Cancelled
 * Features: QR access, reschedule, cancel, refund, sharing
 */

import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft, QrCode, Navigation, Calendar, RotateCcw, ChevronRight,
  Ticket, Clock, MapPin, Users, XCircle, Bell, Share2,
} from "lucide-react";
import { TICKETS } from "../data/ticketsData";

const BLUE = "#001081";
const MINT = "#1FED93";
const BG   = "#F0F2FA";

type TabId = "active" | "upcoming" | "past" | "cancelled";

/* ── Mock My Tickets data ────────────────────────────── */
const MY_TICKETS = {
  active: [
    {
      ticketId:   "family-zone",
      bookingRef: "SP-20240001",
      date:       "Today",
      time:       "4:00 PM",
      guests:     3,
      status:     "ACTIVE",
      statusColor:"#10774A",
      statusBg:   "#E9FDF4",
    },
  ],
  upcoming: [
    {
      ticketId:   "ar-garden",
      bookingRef: "SP-20240002",
      date:       "Tue, May 20",
      time:       "6:30 PM",
      guests:     2,
      status:     "CONFIRMED",
      statusColor: BLUE,
      statusBg:   "#EEF0FB",
    },
    {
      ticketId:   "fountain-show",
      bookingRef: "SP-20240003",
      date:       "Fri, May 23",
      time:       "8:30 PM",
      guests:     4,
      status:     "CONFIRMED",
      statusColor: BLUE,
      statusBg:   "#EEF0FB",
    },
    {
      ticketId:   "cultural-pavilion",
      bookingRef: "SP-20240004",
      date:       "Sat, May 24",
      time:       "2:00 PM",
      guests:     2,
      status:     "CONFIRMED",
      statusColor: BLUE,
      statusBg:   "#EEF0FB",
    },
  ],
  past: [
    {
      ticketId:   "nature-walk",
      bookingRef: "SP-20230091",
      date:       "Thu, May 8",
      time:       "9:00 AM",
      guests:     2,
      status:     "USED",
      statusColor:"#6B7280",
      statusBg:   "#F0F2FA",
    },
    {
      ticketId:   "sky-bridge",
      bookingRef: "SP-20230082",
      date:       "Sat, May 3",
      time:       "11:30 AM",
      guests:     1,
      status:     "USED",
      statusColor:"#6B7280",
      statusBg:   "#F0F2FA",
    },
  ],
  cancelled: [],
};

const TABS: { id: TabId; label: string; count: number }[] = [
  { id: "active",    label: "Active",    count: MY_TICKETS.active.length },
  { id: "upcoming",  label: "Upcoming",  count: MY_TICKETS.upcoming.length },
  { id: "past",      label: "Past",      count: MY_TICKETS.past.length },
  { id: "cancelled", label: "Cancelled", count: MY_TICKETS.cancelled.length },
];

/* ── Ticket card ─────────────────────────────────────── */
function TicketCard({
  entry,
  tab,
  onQR,
  onNavigate,
}: {
  entry: typeof MY_TICKETS.active[0];
  tab: TabId;
  onQR: () => void;
  onNavigate: () => void;
}) {
  const ticket = TICKETS.find((t) => t.id === entry.ticketId) ?? TICKETS[0];
  const [showActions, setShowActions] = useState(false);

  return (
    <div
      style={{
        background: "white",
        borderRadius: 7,
        border: "1.5px solid #EAEDF7",
        boxShadow: "0 2px 10px rgba(0,16,129,0.07)",
        overflow: "hidden",
        opacity: tab === "cancelled" ? 0.7 : 1,
      }}
    >
      {/* Card content */}
      <div className="flex items-center gap-3 p-4">
        {/* Ticket image */}
        <div style={{ position: "relative", flexShrink: 0 }}>
          <img
            src={ticket.image}
            alt={ticket.title}
            style={{ width: 68, height: 68, borderRadius: 7, objectFit: "cover" }}
          />
          {tab === "active" && (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: 4, right: 4,
                width: 10, height: 10, borderRadius: "50%",
                background: "#10774A",
                border: "2px solid white",
                boxShadow: "0 0 6px rgba(16,119,74,0.6)",
              }}
            />
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <p style={{ fontSize: 14, fontWeight: 700, color: BLUE, margin: 0, lineHeight: 1.3 }}>
              {ticket.title}
            </p>
            {/* Status badge */}
            <span
              style={{
                fontSize: 9,
                fontWeight: 800,
                padding: "2px 8px",
                borderRadius: 20,
                background: entry.statusBg,
                color: entry.statusColor,
                whiteSpace: "nowrap",
                letterSpacing: "0.4px",
                flexShrink: 0,
              }}
            >
              {entry.status}
            </span>
          </div>

          <div className="flex items-center gap-3 mb-1">
            <div className="flex items-center gap-1">
              <Calendar size={11} color="#9CA3AF" aria-hidden="true" />
              <span style={{ fontSize: 11, color: "#6B7280" }}>{entry.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock size={11} color="#9CA3AF" aria-hidden="true" />
              <span style={{ fontSize: 11, color: "#6B7280" }}>{entry.time}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Users size={11} color="#9CA3AF" aria-hidden="true" />
              <span style={{ fontSize: 11, color: "#6B7280" }}>{entry.guests} guest{entry.guests !== 1 ? "s" : ""}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin size={11} color="#9CA3AF" aria-hidden="true" />
              <span style={{ fontSize: 11, color: "#6B7280" }}>{ticket.zone}</span>
            </div>
          </div>
        </div>
      </div>

      {/* QR indicator row */}
      <div
        className="flex items-center gap-2 mx-4 mb-3 px-3 py-2"
        style={{ background: "#F9FAFB", borderRadius: 6 }}
      >
        <QrCode size={13} color="#9CA3AF" aria-hidden="true" />
        <span style={{ fontSize: 11, color: "#9CA3AF", flex: 1 }}>Ref: {entry.bookingRef}</span>
        {tab !== "past" && tab !== "cancelled" && (
          <button
            type="button"
            onClick={onQR}
            aria-label="Show QR code"
            style={{ fontSize: 11, fontWeight: 700, color: BLUE, background: "transparent", border: "none", cursor: "pointer", padding: 0 }}
          >
            Show QR →
          </button>
        )}
      </div>

      {/* Action buttons */}
      {(tab === "active" || tab === "upcoming") && (
        <div
          className="flex gap-2 px-4 pb-4"
        >
          {tab === "active" && (
            <>
              <button
                type="button"
                onClick={onQR}
                aria-label="View QR code to enter"
                className="flex-1 flex items-center justify-center gap-2"
                style={{
                  height: 44,
                  background: BLUE,
                  border: "none",
                  borderRadius: 7,
                  cursor: "pointer",
                }}
              >
                <QrCode size={16} color="white" aria-hidden="true" />
                <span style={{ fontSize: 13, fontWeight: 700, color: "white" }}>View QR</span>
              </button>
              <button
                type="button"
                onClick={onNavigate}
                aria-label="Navigate to entrance"
                className="flex items-center justify-center"
                style={{
                  width: 44, height: 44,
                  background: "#EEF0FB",
                  border: "1.5px solid #C2C7E9",
                  borderRadius: 7,
                  cursor: "pointer",
                }}
              >
                <Navigation size={18} color={BLUE} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Share ticket"
                className="flex items-center justify-center"
                style={{
                  width: 44, height: 44,
                  background: "#EEF0FB",
                  border: "1.5px solid #C2C7E9",
                  borderRadius: 7,
                  cursor: "pointer",
                }}
              >
                <Share2 size={16} color={BLUE} aria-hidden="true" />
              </button>
            </>
          )}

          {tab === "upcoming" && (
            <>
              <button
                type="button"
                onClick={onQR}
                aria-label="View QR code"
                className="flex-1 flex items-center justify-center gap-2"
                style={{
                  height: 44,
                  background: "#EEF0FB",
                  border: "1.5px solid #C2C7E9",
                  borderRadius: 7,
                  cursor: "pointer",
                }}
              >
                <QrCode size={16} color={BLUE} aria-hidden="true" />
                <span style={{ fontSize: 13, fontWeight: 600, color: BLUE }}>View QR</span>
              </button>
              <button
                type="button"
                onClick={() => setShowActions(!showActions)}
                aria-label="More options"
                aria-expanded={showActions}
                className="flex items-center justify-center gap-1"
                style={{
                  height: 44, paddingLeft: 12, paddingRight: 12,
                  background: "#F0F2FA",
                  border: "1.5px solid #EAEDF7",
                  borderRadius: 7,
                  cursor: "pointer",
                }}
              >
                <span style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>More</span>
                <ChevronRight size={13} color="#9CA3AF" style={{ transform: showActions ? "rotate(90deg)" : "none", transition: "transform 0.2s" }} aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      )}

      {/* Expanded more actions for upcoming */}
      {tab === "upcoming" && showActions && (
        <div
          className="flex flex-col px-4 pb-4 gap-2"
          style={{ borderTop: "1px solid #F0F2FA", paddingTop: 12 }}
        >
          <button
            type="button"
            aria-label="Reschedule this ticket"
            className="flex items-center gap-3"
            style={{
              height: 44, paddingLeft: 12, paddingRight: 12,
              background: "#FFF9E6",
              border: "1.5px solid #FEE08B",
              borderRadius: 7,
              cursor: "pointer",
            }}
          >
            <RotateCcw size={15} color="#D97706" aria-hidden="true" />
            <span style={{ fontSize: 13, fontWeight: 600, color: "#D97706" }}>Reschedule</span>
          </button>
          <button
            type="button"
            aria-label="Cancel this ticket"
            className="flex items-center gap-3"
            style={{
              height: 44, paddingLeft: 12, paddingRight: 12,
              background: "#FEF2F2",
              border: "1.5px solid #FCA5A5",
              borderRadius: 7,
              cursor: "pointer",
            }}
          >
            <XCircle size={15} color="#DC2626" aria-hidden="true" />
            <span style={{ fontSize: 13, fontWeight: 600, color: "#DC2626" }}>Cancel & Refund</span>
          </button>
          <p style={{ fontSize: 11, color: "#9CA3AF", margin: 0, paddingLeft: 2 }}>
            Free cancellation available until 24 hours before the visit.
          </p>
        </div>
      )}

      {/* Past ticket actions */}
      {tab === "past" && (
        <div className="flex gap-2 px-4 pb-4">
          <button
            type="button"
            aria-label="View ticket details"
            className="flex-1 flex items-center justify-center gap-2"
            style={{
              height: 44,
              background: "#F0F2FA",
              border: "1.5px solid #EAEDF7",
              borderRadius: 7,
              cursor: "pointer",
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>View Details</span>
          </button>
          <button
            type="button"
            aria-label="Book again"
            className="flex-1 flex items-center justify-center gap-2"
            style={{
              height: 44,
              background: "#EEF0FB",
              border: "1.5px solid #C2C7E9",
              borderRadius: 7,
              cursor: "pointer",
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 700, color: BLUE }}>Book Again</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ── Main screen ─────────────────────────────────────── */
export function MyTicketsScreen() {
  const navigate   = useNavigate();
  const [activeTab, setActiveTab] = useState<TabId>("active");
  const entries = MY_TICKETS[activeTab];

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
        <div className="flex items-center px-4 pt-4 pb-3 gap-3">
          <button
            type="button"
            onClick={() => navigate("/tickets")}
            aria-label="Back to tickets"
            className="flex items-center justify-center shrink-0"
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
              My Tickets
            </h1>
          </div>
          <button
            type="button"
            onClick={() => navigate("/tickets/browse")}
            aria-label="Buy more tickets"
            className="flex items-center justify-center shrink-0"
            style={{
              height: 36, paddingLeft: 12, paddingRight: 12,
              background: MINT,
              border: "none",
              cursor: "pointer",
              borderRadius: 7,
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 700, color: BLUE }}>Buy More</span>
          </button>
        </div>

        {/* Tabs */}
        <div
          className="flex no-scrollbar"
          style={{
            overflowX: "auto",
            paddingLeft: 16,
            paddingRight: 16,
            paddingBottom: 12,
            gap: 4,
          }}
          role="tablist"
          aria-label="Ticket categories"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              aria-label={`${tab.label} tickets (${tab.count})`}
              className="flex items-center gap-1.5"
              style={{
                flexShrink: 0,
                height: 34,
                paddingLeft: 12,
                paddingRight: tab.count > 0 ? 8 : 12,
                borderRadius: 20,
                border: "none",
                background: activeTab === tab.id ? MINT : "rgba(255,255,255,0.15)",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              <span
                style={{
                  fontSize: 13,
                  fontWeight: activeTab === tab.id ? 700 : 500,
                  color: activeTab === tab.id ? BLUE : "rgba(255,255,255,0.85)",
                }}
              >
                {tab.label}
              </span>
              {tab.count > 0 && (
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 800,
                    minWidth: 18,
                    height: 18,
                    borderRadius: 9,
                    background: activeTab === tab.id ? "rgba(0,16,129,0.15)" : "rgba(255,255,255,0.2)",
                    color: activeTab === tab.id ? BLUE : "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "0 4px",
                  }}
                >
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ══ CONTENT ═════════════════════════════════════════ */}
      <div className="flex-1 px-4 pt-4 pb-6">
        {entries.length > 0 ? (
          <div className="flex flex-col gap-3">
            {entries.map((entry) => (
              <TicketCard
                key={entry.bookingRef}
                entry={entry}
                tab={activeTab}
                onQR={() =>
                  navigate("/tickets/qr", {
                    state: { ticketId: entry.ticketId, bookingRef: entry.bookingRef, date: entry.date, time: entry.time, guests: entry.guests },
                  })
                }
                onNavigate={() => navigate("/navigation")}
              />
            ))}
          </div>
        ) : (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-16">
            <div
              className="flex items-center justify-center mb-4"
              style={{ width: 80, height: 80, background: "#EEF0FB", borderRadius: 18 }}
              aria-hidden="true"
            >
              {activeTab === "cancelled"
                ? <XCircle size={36} color={BLUE} />
                : <Ticket size={36} color={BLUE} />}
            </div>
            <p style={{ fontSize: 17, fontWeight: 700, color: BLUE, margin: "0 0 6px", textAlign: "center" }}>
              {activeTab === "cancelled"
                ? "No cancelled tickets"
                : activeTab === "past"
                ? "No past tickets yet"
                : "No tickets here yet"}
            </p>
            <p style={{ fontSize: 13, color: "#9CA3AF", margin: "0 0 24px", textAlign: "center", lineHeight: 1.6 }}>
              {activeTab === "upcoming"
                ? "Browse experiences and book your next adventure"
                : activeTab === "cancelled"
                ? "All your cancellations will appear here"
                : "Visit history appears here after your experiences"}
            </p>
            {(activeTab === "upcoming" || activeTab === "active") && (
              <button
                type="button"
                onClick={() => navigate("/tickets/browse")}
                aria-label="Browse experiences"
                style={{
                  height: 52, paddingLeft: 28, paddingRight: 28,
                  background: BLUE, border: "none", borderRadius: 7,
                  fontSize: 15, fontWeight: 700, color: "white", cursor: "pointer",
                }}
              >
                Browse Experiences
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
