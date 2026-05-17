/**
 * TicketBrowseScreen — Discover & search all tickets
 * Features: search, category chips, sort, availability badges, list view
 */

import { useState, useMemo } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft, Search, SlidersHorizontal, Star, MapPin,
  Clock, ChevronRight, X, Users,
} from "lucide-react";
import { TICKETS, CATEGORIES, BADGE_COLORS } from "../data/ticketsData";
import { RiyalSign } from "../components/RiyalSign";

const BLUE = "#001081";
const MINT = "#1FED93";
const BG   = "#F0F2FA";

const SORT_OPTIONS = [
  { id: "recommended", label: "Recommended" },
  { id: "nearby", label: "Nearby" },
  { id: "price-asc", label: "Price ↑" },
  { id: "price-desc", label: "Price ↓" },
  { id: "rating", label: "Top Rated" },
];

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
      }}
    >
      {label}
    </span>
  );
}

export function TicketBrowseScreen() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeSort, setActiveSort] = useState("recommended");
  const [showSortSheet, setShowSortSheet] = useState(false);

  /* ── Filtered + sorted list ─────────────────────────── */
  const tickets = useMemo(() => {
    let list = [...TICKETS];

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.location.toLowerCase().includes(q)
      );
    }

    if (activeCategory !== "all") {
      list = list.filter((t) => t.category === activeCategory);
    }

    switch (activeSort) {
      case "price-asc":  list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "rating":     list.sort((a, b) => b.rating - a.rating); break;
      case "nearby":     list.sort((a, b) => a.distanceMin - b.distanceMin); break;
      default: break;
    }

    return list;
  }, [query, activeCategory, activeSort]);

  const availLabel = (t: typeof TICKETS[0]) => {
    if (t.availability === "sold-out") return { text: "Sold Out", color: "#DC2626" };
    if (t.availability === "limited") return { text: `${t.seatsLeft} left`, color: "#D97706" };
    return { text: "Available", color: "#10774A" };
  };

  return (
    <div className="flex flex-col min-h-full" style={{ background: BG, fontFamily: "Inter, sans-serif" }}>

      {/* ══ HEADER ══════════════════════════════════════════ */}
      <div
        className="shrink-0"
        style={{
          background: `linear-gradient(135deg, ${BLUE} 0%, #525DC1 100%)`,
          position: "sticky",
          top: 0,
          zIndex: 30,
        }}
      >
        <div className="flex items-center gap-3 px-4 pt-4 pb-3">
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

          {/* Search bar */}
          <div
            className="flex items-center gap-2 flex-1"
            style={{
              height: 44,
              background: "rgba(255,255,255,0.18)",
              border: "1px solid rgba(255,255,255,0.3)",
              backdropFilter: "blur(10px)",
              borderRadius: 7,
              padding: "0 12px",
            }}
          >
            <Search size={16} color="rgba(255,255,255,0.7)" aria-hidden="true" />
            <input
              type="search"
              placeholder="Search experiences, events..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search tickets"
              style={{
                flex: 1,
                background: "transparent",
                border: "none",
                outline: "none",
                fontSize: 14,
                color: "white",
                fontFamily: "Inter, sans-serif",
              }}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                style={{ background: "transparent", border: "none", cursor: "pointer", padding: 2 }}
              >
                <X size={14} color="rgba(255,255,255,0.7)" />
              </button>
            )}
          </div>

          {/* Sort/filter trigger */}
          <button
            type="button"
            onClick={() => setShowSortSheet(true)}
            aria-label="Sort and filter"
            className="flex items-center justify-center shrink-0"
            style={{
              width: 44, height: 44,
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.25)",
              cursor: "pointer",
              borderRadius: 7,
              position: "relative",
            }}
          >
            <SlidersHorizontal size={18} color="white" aria-hidden="true" />
            {activeSort !== "recommended" && (
              <div
                aria-hidden="true"
                style={{
                  position: "absolute", top: 7, right: 7,
                  width: 8, height: 8, borderRadius: "50%",
                  background: MINT,
                }}
              />
            )}
          </button>
        </div>

        {/* Category chips */}
        <div
          className="flex gap-2 no-scrollbar pb-3"
          style={{
            overflowX: "auto",
            paddingLeft: 16,
            paddingRight: 16,
            scrollSnapType: "x mandatory",
          }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              aria-pressed={activeCategory === cat.id}
              aria-label={`Filter ${cat.label}`}
              style={{
                flexShrink: 0,
                scrollSnapAlign: "start",
                height: 32,
                padding: "0 14px",
                borderRadius: 20,
                border: activeCategory === cat.id
                  ? "none"
                  : "1.5px solid rgba(255,255,255,0.35)",
                background: activeCategory === cat.id ? MINT : "transparent",
                color: activeCategory === cat.id ? BLUE : "rgba(255,255,255,0.9)",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "Inter, sans-serif",
                whiteSpace: "nowrap",
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* ══ RESULTS ═════════════════════════════════════════ */}
      <div className="flex-1 px-4 pt-4 pb-6">

        {/* Result count + sort label */}
        <div className="flex items-center justify-between mb-4">
          <p style={{ fontSize: 13, color: "#6B7280", margin: 0 }}>
            <span style={{ fontWeight: 700, color: BLUE }}>{tickets.length}</span> experiences found
          </p>
          <button
            type="button"
            onClick={() => setShowSortSheet(true)}
            aria-label={`Sort by ${SORT_OPTIONS.find(s => s.id === activeSort)?.label}`}
            className="flex items-center gap-1"
            style={{ background: "transparent", border: "none", cursor: "pointer", padding: "4px 0" }}
          >
            <span style={{ fontSize: 12, fontWeight: 600, color: BLUE }}>
              {SORT_OPTIONS.find(s => s.id === activeSort)?.label}
            </span>
            <ChevronRight size={12} color={BLUE} aria-hidden="true" />
          </button>
        </div>

        {/* Ticket cards */}
        {tickets.length > 0 ? (
          <div className="flex flex-col gap-3">
            {tickets.map((ticket) => {
              const avail = availLabel(ticket);
              return (
                <button
                  key={ticket.id}
                  type="button"
                  onClick={() => navigate("/tickets/detail", { state: { ticketId: ticket.id } })}
                  aria-label={`${ticket.title}, ${ticket.price === 0 ? "Free" : `${ticket.price} SAR`}`}
                  className="w-full text-left transition-transform active:scale-[0.99]"
                  style={{
                    background: "white",
                    border: ticket.availability === "sold-out" ? "1.5px solid #FCA5A5" : "1.5px solid #EAEDF7",
                    borderRadius: 7,
                    boxShadow: "0 2px 10px rgba(0,16,129,0.06)",
                    overflow: "hidden",
                    cursor: ticket.availability === "sold-out" ? "not-allowed" : "pointer",
                    display: "flex",
                    opacity: ticket.availability === "sold-out" ? 0.8 : 1,
                  }}
                >
                  {/* Image */}
                  <div style={{ width: 110, height: 110, flexShrink: 0, position: "relative" }}>
                    <img
                      src={ticket.image}
                      alt={ticket.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    {ticket.availability === "sold-out" && (
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background: "rgba(0,0,0,0.45)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                        aria-hidden="true"
                      >
                        <span style={{ fontSize: 10, fontWeight: 800, color: "white", background: "#DC2626", padding: "2px 7px", borderRadius: 4, letterSpacing: "0.5px" }}>
                          SOLD OUT
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, padding: "12px 14px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p style={{ fontSize: 14, fontWeight: 700, color: BLUE, margin: 0, lineHeight: 1.3, flex: 1 }}>
                          {ticket.title}
                        </p>
                        <span style={{ fontSize: 14, fontWeight: 800, color: ticket.price === 0 ? "#10774A" : BLUE, flexShrink: 0, display: "inline-flex", alignItems: "center", gap: 2 }}>
                          {ticket.price === 0 ? "Free" : <><RiyalSign size={13} color="blue" />{ticket.price}</>}
                        </span>
                      </div>

                      {/* Badges */}
                      {ticket.badges.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-2">
                          {ticket.badges.slice(0, 2).map((b) => <Badge key={b} label={b} />)}
                        </div>
                      )}
                    </div>

                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <div className="flex items-center gap-1">
                          <Star size={10} color="#FCD34D" fill="#FCD34D" aria-hidden="true" />
                          <span style={{ fontSize: 11, fontWeight: 600, color: "#374151" }}>{ticket.rating}</span>
                          <span style={{ fontSize: 10, color: "#9CA3AF" }}>({ticket.reviews})</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={10} color="#9CA3AF" aria-hidden="true" />
                          <span style={{ fontSize: 11, color: "#6B7280" }}>{ticket.duration}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <MapPin size={10} color="#9CA3AF" aria-hidden="true" />
                          <span style={{ fontSize: 11, color: "#6B7280" }}>{ticket.zone} · {ticket.distanceMin} min away</span>
                        </div>
                        <span style={{ fontSize: 11, fontWeight: 700, color: avail.color }}>
                          {avail.text}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center py-16">
            <div
              className="flex items-center justify-center mb-4"
              style={{ width: 72, height: 72, background: "#EEF0FB", borderRadius: 16 }}
              aria-hidden="true"
            >
              <Search size={32} color={BLUE} />
            </div>
            <p style={{ fontSize: 16, fontWeight: 700, color: BLUE, margin: "0 0 6px", textAlign: "center" }}>
              No results found
            </p>
            <p style={{ fontSize: 13, color: "#9CA3AF", margin: "0 0 20px", textAlign: "center", lineHeight: 1.5 }}>
              Try a different search term or browse all categories
            </p>
            <button
              type="button"
              onClick={() => { setQuery(""); setActiveCategory("all"); }}
              aria-label="Clear all filters"
              style={{
                height: 44, paddingLeft: 24, paddingRight: 24,
                background: BLUE, border: "none", borderRadius: 7,
                color: "white", fontSize: 14, fontWeight: 700, cursor: "pointer",
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* ══ SORT BOTTOM SHEET ═══════════════════════════════ */}
      {showSortSheet && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setShowSortSheet(false)}
            style={{
              position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)",
              zIndex: 40, backdropFilter: "blur(2px)",
            }}
          />
          <div
            role="dialog"
            aria-label="Sort options"
            style={{
              position: "fixed",
              bottom: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: "100%",
              maxWidth: 430,
              background: "white",
              borderRadius: "16px 16px 0 0",
              zIndex: 50,
              padding: "20px 16px 32px",
            }}
          >
            <div
              aria-hidden="true"
              style={{ width: 40, height: 4, background: "#D1D5DB", borderRadius: 2, margin: "0 auto 20px" }}
            />
            <p style={{ fontSize: 16, fontWeight: 700, color: BLUE, margin: "0 0 16px", fontFamily: "Readex Pro, Inter, sans-serif" }}>
              Sort By
            </p>
            {SORT_OPTIONS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => { setActiveSort(s.id); setShowSortSheet(false); }}
                aria-label={`Sort by ${s.label}`}
                aria-pressed={activeSort === s.id}
                className="w-full flex items-center justify-between"
                style={{
                  height: 52, paddingLeft: 16, paddingRight: 16,
                  background: activeSort === s.id ? "#EEF0FB" : "transparent",
                  border: "none",
                  borderRadius: 7,
                  cursor: "pointer",
                  marginBottom: 4,
                }}
              >
                <span style={{ fontSize: 15, fontWeight: activeSort === s.id ? 700 : 500, color: BLUE }}>
                  {s.label}
                </span>
                {activeSort === s.id && (
                  <div
                    aria-hidden="true"
                    style={{ width: 20, height: 20, borderRadius: "50%", background: BLUE, display: "flex", alignItems: "center", justifyContent: "center" }}
                  >
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: MINT }} />
                  </div>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}