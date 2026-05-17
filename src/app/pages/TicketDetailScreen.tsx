/**
 * TicketDetailScreen — Full ticket information & purchase entry point
 * Features: hero image, crowd/weather indicators, AR navigation CTA,
 * accordion sections, related experiences, sticky buy CTA
 */

import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import {
  ArrowLeft, Star, MapPin, Clock, Users, ChevronDown, ChevronUp,
  Navigation, Heart, Share2, CalendarPlus, Shield,
  CloudSun, BarChart3, CheckCircle2, AlertTriangle, Accessibility, ChevronRight,
} from "lucide-react";
import { TICKETS, BADGE_COLORS } from "../data/ticketsData";
import { RiyalSign } from "../components/RiyalSign";

const BLUE = "#001081";
const MINT = "#1FED93";
const BG   = "#F0F2FA";

function Badge({ label }: { label: string }) {
  const style = BADGE_COLORS[label] ?? { bg: "#F0F2FA", text: "#374151" };
  return (
    <span
      style={{
        fontSize: 11,
        fontWeight: 700,
        padding: "3px 9px",
        borderRadius: 20,
        background: style.bg,
        color: style.text,
        fontFamily: "Inter, sans-serif",
      }}
    >
      {label}
    </span>
  );
}

function AccordionSection({
  title, children, defaultOpen = false,
}: {
  title: string; children: React.ReactNode; defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div
      style={{
        background: "white",
        borderRadius: 7,
        border: "1.5px solid #EAEDF7",
        boxShadow: "0 2px 8px rgba(0,16,129,0.05)",
        overflow: "hidden",
        marginBottom: 10,
      }}
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={`${open ? "Collapse" : "Expand"} ${title}`}
        className="w-full flex items-center justify-between px-4"
        style={{ height: 52, background: "transparent", border: "none", cursor: "pointer" }}
      >
        <span style={{ fontSize: 14, fontWeight: 700, color: BLUE }}>{title}</span>
        {open
          ? <ChevronUp size={18} color="#9CA3AF" aria-hidden="true" />
          : <ChevronDown size={18} color="#9CA3AF" aria-hidden="true" />}
      </button>
      {open && (
        <div style={{ padding: "0 16px 16px", borderTop: "1px solid #F0F2FA" }}>
          {children}
        </div>
      )}
    </div>
  );
}

export function TicketDetailScreen() {
  const navigate   = useNavigate();
  const location   = useLocation();
  const ticketId   = location.state?.ticketId ?? "ar-garden";
  const ticket     = TICKETS.find((t) => t.id === ticketId) ?? TICKETS[0];
  const [saved, setSaved] = useState(false);

  const crowdColor =
    ticket.crowdLevel === "Low" ? "#10774A"
    : ticket.crowdLevel === "Medium" ? "#D97706"
    : "#DC2626";

  const crowdWidth =
    ticket.crowdLevel === "Low" ? "25%"
    : ticket.crowdLevel === "Medium" ? "55%"
    : "85%";

  const related = TICKETS.filter((t) => t.id !== ticket.id && t.category === ticket.category).slice(0, 2);
  const others  = TICKETS.filter((t) => t.id !== ticket.id && !related.includes(t)).slice(0, 2);
  const relatedList = [...related, ...others].slice(0, 3);

  return (
    <div className="relative flex flex-col min-h-full" style={{ background: BG, fontFamily: "Inter, sans-serif" }}>

      {/* ══ HERO IMAGE ══════════════════════════════════════ */}
      <div style={{ position: "relative", height: 240, flexShrink: 0 }}>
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
            background: "linear-gradient(180deg, rgba(0,16,129,0.55) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.6) 100%)",
          }}
        />

        {/* Back button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="flex items-center justify-center"
          style={{
            position: "absolute",
            top: 16,
            left: 16,
            width: 44,
            height: 44,
            background: "rgba(0,0,0,0.4)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.3)",
            cursor: "pointer",
            borderRadius: 7,
          }}
        >
          <ArrowLeft size={20} color="white" aria-hidden="true" />
        </button>

        {/* Action buttons */}
        <div style={{ position: "absolute", top: 16, right: 16, display: "flex", gap: 8 }}>
          <button
            type="button"
            onClick={() => setSaved(!saved)}
            aria-label={saved ? "Remove from saved" : "Save this experience"}
            aria-pressed={saved}
            className="flex items-center justify-center"
            style={{
              width: 44, height: 44,
              background: "rgba(0,0,0,0.4)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.3)",
              cursor: "pointer",
              borderRadius: 7,
            }}
          >
            <Heart size={18} color={saved ? "#FF4D6D" : "white"} fill={saved ? "#FF4D6D" : "none"} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Share this experience"
            className="flex items-center justify-center"
            style={{
              width: 44, height: 44,
              background: "rgba(0,0,0,0.4)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.3)",
              cursor: "pointer",
              borderRadius: 7,
            }}
          >
            <Share2 size={18} color="white" aria-hidden="true" />
          </button>
        </div>

        {/* Category + Availability tag */}
        <div
          style={{ position: "absolute", bottom: 16, left: 16, display: "flex", gap: 6 }}
          aria-hidden="true"
        >
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              padding: "4px 10px",
              borderRadius: 5,
              background: BLUE,
              color: "white",
              letterSpacing: "0.3px",
            }}
          >
            {ticket.category.toUpperCase()}
          </span>
          {ticket.availability === "limited" && (
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                padding: "4px 10px",
                borderRadius: 5,
                background: "#FFF3CD",
                color: "#9A5A00",
              }}
            >
              {ticket.seatsLeft} SEATS LEFT
            </span>
          )}
        </div>
      </div>

      {/* ══ SCROLLABLE CONTENT ══════════════════════════════ */}
      <div className="flex-1 pb-32" style={{ overflowY: "auto" }}>

        {/* ── Title section ───────────────────────────────── */}
        <div
          style={{
            background: "white",
            borderRadius: "0 0 14px 14px",
            padding: "18px 16px 16px",
            marginBottom: 10,
            boxShadow: "0 4px 14px rgba(0,16,129,0.07)",
          }}
        >
          {/* Badges */}
          {ticket.badges.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {ticket.badges.map((b) => <Badge key={b} label={b} />)}
            </div>
          )}

          <h1
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: BLUE,
              margin: "0 0 8px",
              fontFamily: "Readex Pro, Inter, sans-serif",
              lineHeight: 1.25,
            }}
          >
            {ticket.title}
          </h1>

          {/* Rating row */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  size={13}
                  color="#FCD34D"
                  fill={n <= Math.floor(ticket.rating) ? "#FCD34D" : "none"}
                  aria-hidden="true"
                />
              ))}
              <span style={{ fontSize: 13, fontWeight: 700, color: "#374151", marginLeft: 2 }}>
                {ticket.rating}
              </span>
              <span style={{ fontSize: 12, color: "#9CA3AF" }}>({ticket.reviews} reviews)</span>
            </div>
          </div>

          {/* Meta grid */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { icon: <MapPin size={14} color={BLUE} />, label: "Location", value: ticket.location },
              { icon: <Clock size={14} color="#D97706" />, label: "Duration", value: ticket.duration },
              { icon: <Users size={14} color="#7B1FA2" />, label: "Next slot", value: `${ticket.nextSlot} · ${ticket.date}` },
              { icon: <Navigation size={14} color="#0D8F56" />, label: "Distance", value: `${ticket.distanceMin} min walk` },
            ].map(({ icon, label, value }) => (
              <div
                key={label}
                className="flex items-start gap-2 p-2"
                style={{ background: "#F9FAFB", borderRadius: 7, border: "1px solid #EAEDF7" }}
              >
                <div style={{ marginTop: 1 }} aria-hidden="true">{icon}</div>
                <div>
                  <p style={{ fontSize: 10, color: "#9CA3AF", margin: 0, textTransform: "uppercase", letterSpacing: "0.4px" }}>
                    {label}
                  </p>
                  <p style={{ fontSize: 12, fontWeight: 600, color: "#212121", margin: 0, lineHeight: 1.4 }}>
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Smart Indicators ────────────────────────────── */}
        <div className="px-4 mb-3">
          <div className="grid grid-cols-2 gap-3">
            {/* Crowd Level */}
            <div
              style={{
                background: "white",
                borderRadius: 7,
                border: "1.5px solid #EAEDF7",
                padding: "12px 14px",
                boxShadow: "0 2px 8px rgba(0,16,129,0.05)",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 size={14} color={crowdColor} aria-hidden="true" />
                <span style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.4px" }}>
                  Crowd
                </span>
              </div>
              <div
                style={{
                  height: 5,
                  background: "#E5E7EB",
                  borderRadius: 3,
                  marginBottom: 6,
                  overflow: "hidden",
                }}
                aria-hidden="true"
              >
                <div
                  style={{
                    width: crowdWidth,
                    height: "100%",
                    background: crowdColor,
                    borderRadius: 3,
                  }}
                />
              </div>
              <span style={{ fontSize: 13, fontWeight: 700, color: crowdColor }}>
                {ticket.crowdLevel}
              </span>
            </div>

            {/* Weather */}
            <div
              style={{
                background: "white",
                borderRadius: 7,
                border: "1.5px solid #EAEDF7",
                padding: "12px 14px",
                boxShadow: "0 2px 8px rgba(0,16,129,0.05)",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <CloudSun size={14} color="#D97706" aria-hidden="true" />
                <span style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.4px" }}>
                  Weather
                </span>
              </div>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#D97706", margin: "0 0 2px" }}>
                {ticket.weatherSuitability === "Indoor" ? "Indoor" : "31°C Clear"}
              </p>
              <p style={{ fontSize: 11, color: "#9CA3AF", margin: 0 }}>
                {ticket.weatherSuitability === "Indoor"
                  ? "Fully air-conditioned"
                  : "Suitable conditions"}
              </p>
            </div>
          </div>
        </div>

        {/* ── AR Navigation CTA ───────────────────────────── */}
        <div className="px-4 mb-4">
          <button
            type="button"
            onClick={() => navigate("/navigation")}
            aria-label="Navigate to this experience with AR"
            className="w-full flex items-center gap-3 px-4 transition-transform active:scale-[0.98]"
            style={{
              height: 56,
              background: `linear-gradient(135deg, ${BLUE} 0%, #525DC1 100%)`,
              borderRadius: 7,
              border: "none",
              cursor: "pointer",
              boxShadow: "0 4px 16px rgba(0,16,129,0.25)",
            }}
          >
            <div
              style={{ width: 36, height: 36, background: "rgba(255,255,255,0.15)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}
              aria-hidden="true"
            >
              <Navigation size={18} color={MINT} />
            </div>
            <div className="flex-1 text-left">
              <p style={{ fontSize: 14, fontWeight: 700, color: "white", margin: 0 }}>Navigate with AR</p>
              <p style={{ fontSize: 11, color: "rgba(255,255,255,0.75)", margin: 0 }}>
                {ticket.distanceMin} min walk · AR arrows guide you there
              </p>
            </div>
            <Zap size={18} color={MINT} aria-hidden="true" />
          </button>
        </div>

        {/* ── Accordion sections ───────────────────────────── */}
        <div className="px-4">

          <AccordionSection title="About This Experience" defaultOpen>
            <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.7, margin: "12px 0 0" }}>
              {ticket.description}
            </p>
          </AccordionSection>

          <AccordionSection title="What's Included">
            <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
              {ticket.included.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div
                    style={{ width: 22, height: 22, borderRadius: "50%", background: "#E9FDF4", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
                    aria-hidden="true"
                  >
                    <CheckCircle2 size={13} color="#10774A" />
                  </div>
                  <span style={{ fontSize: 13, color: "#374151" }}>{item}</span>
                </div>
              ))}
            </div>
          </AccordionSection>

          <AccordionSection title="Accessibility & Policies">
            <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 10 }}>
              <div className="flex items-start gap-3">
                <div style={{ width: 32, height: 32, background: "#EEF0FB", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }} aria-hidden="true">
                  <Accessibility size={16} color={BLUE} />
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "#212121", margin: 0 }}>
                    {ticket.accessible ? "Wheelchair accessible" : "Limited accessibility"}
                  </p>
                  <p style={{ fontSize: 12, color: "#9CA3AF", margin: "2px 0 0" }}>
                    {ticket.accessible
                      ? "Fully accessible paths and facilities available"
                      : "Some areas may have limited mobility access"}
                  </p>
                </div>
              </div>
              {ticket.ageMin && (
                <div className="flex items-start gap-3">
                  <div style={{ width: 32, height: 32, background: "#FFF3CD", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }} aria-hidden="true">
                    <AlertTriangle size={16} color="#D97706" />
                  </div>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: "#212121", margin: 0 }}>
                      Minimum age: {ticket.ageMin} years
                    </p>
                    <p style={{ fontSize: 12, color: "#9CA3AF", margin: "2px 0 0" }}>
                      Children under {ticket.ageMin} must be accompanied by an adult
                    </p>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-3">
                <div style={{ width: 32, height: 32, background: "#E9FDF4", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }} aria-hidden="true">
                  <Shield size={16} color="#10774A" />
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "#212121", margin: 0 }}>
                    Free cancellation up to 24 hours before
                  </p>
                  <p style={{ fontSize: 12, color: "#9CA3AF", margin: "2px 0 0" }}>
                    Full refund available if cancelled before the 24-hour window
                  </p>
                </div>
              </div>
            </div>
          </AccordionSection>

          {/* Related experiences */}
          {relatedList.length > 0 && (
            <div className="mb-4">
              <p style={{ fontSize: 16, fontWeight: 700, color: BLUE, margin: "0 0 12px", fontFamily: "Readex Pro, Inter, sans-serif" }}>
                You Might Also Like
              </p>
              <div className="flex flex-col gap-2">
                {relatedList.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => navigate("/tickets/detail", { state: { ticketId: r.id } })}
                    aria-label={`${r.title} — ${r.price === 0 ? "Free" : `${r.price} SAR`}`}
                    className="w-full text-left flex items-center gap-3 transition-transform active:scale-[0.99]"
                    style={{
                      background: "white",
                      border: "1.5px solid #EAEDF7",
                      borderRadius: 7,
                      padding: "10px 12px",
                      cursor: "pointer",
                    }}
                  >
                    <img
                      src={r.image}
                      alt={r.title}
                      style={{ width: 52, height: 52, borderRadius: 6, objectFit: "cover", flexShrink: 0 }}
                    />
                    <div className="flex-1">
                      <p style={{ fontSize: 13, fontWeight: 700, color: BLUE, margin: 0 }}>{r.title}</p>
                      <p style={{ fontSize: 11, color: "#9CA3AF", margin: "2px 0 0" }}>
                        {r.zone} · {r.duration}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span style={{ fontSize: 13, fontWeight: 800, color: r.price === 0 ? "#10774A" : BLUE, display: "inline-flex", alignItems: "center", gap: 2 }}>
                        {r.price === 0 ? "Free" : <><RiyalSign size={12} color="blue" />{r.price}</>}
                      </span>
                      <ChevronRight size={14} color="#C2C7E9" aria-hidden="true" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ══ STICKY FOOTER ═══════════════════════════════════ */}
      <div
        className="shrink-0 px-4 pt-4 pb-6 flex items-center gap-3"
        style={{
          position: "sticky",
          bottom: 0,
          left: 0,
          right: 0,
          background: "white",
          border: "none",
          borderTop: "1px solid #EAEDF7",
          boxShadow: "0 -4px 20px rgba(0,16,129,0.10)",
          zIndex: 20,
        }}
      >
        {/* Price */}
        <div>
          <p style={{ fontSize: 10, color: "#9CA3AF", margin: 0, textTransform: "uppercase", letterSpacing: "0.4px" }}>
            From
          </p>
          <p style={{ fontSize: 22, fontWeight: 800, color: BLUE, margin: 0, lineHeight: 1, display: "flex", alignItems: "center", gap: 4 }}>
            {ticket.price === 0 ? "Free" : <><RiyalSign size={20} color="blue" />{ticket.price}</>}
          </p>
          {ticket.price > 0 && (
            <p style={{ fontSize: 10, color: "#9CA3AF", margin: 0 }}>per person</p>
          )}
        </div>

        <div className="flex gap-2 flex-1">
          <button
            type="button"
            onClick={() => navigate("/tickets/my")}
            aria-label="Add to trip plan"
            className="flex items-center justify-center"
            style={{
              width: 52, height: 52,
              background: "#F0F2FA",
              border: "1.5px solid #C2C7E9",
              borderRadius: 7,
              cursor: "pointer",
            }}
          >
            <CalendarPlus size={20} color={BLUE} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() =>
              ticket.availability !== "sold-out" &&
              navigate("/tickets/select", { state: { ticketId: ticket.id } })
            }
            aria-label={ticket.availability === "sold-out" ? "Sold out" : `Buy ticket — from ${ticket.price} SAR`}
            aria-disabled={ticket.availability === "sold-out"}
            className="flex-1 flex items-center justify-center transition-transform active:scale-[0.98]"
            style={{
              height: 52,
              background: ticket.availability === "sold-out" ? "#D1D5DB" : BLUE,
              border: "none",
              borderRadius: 7,
              cursor: ticket.availability === "sold-out" ? "not-allowed" : "pointer",
            }}
          >
            <span style={{ fontSize: 15, fontWeight: 700, color: "white" }}>
              {ticket.availability === "sold-out" ? "Sold Out" : "Buy Ticket"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
