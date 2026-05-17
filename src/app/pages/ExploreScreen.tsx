/**
 * ExploreScreen — "Ready to Explore?" Journey
 * Smart Park EDS-compliant
 *
 * Journey flow:
 *  1. Land here from HomeScreen search CTA
 *  2. Pick a category → results filter instantly
 *  3. Tap a place card → detail sheet slides up
 *  4. "Start Journey" CTA → navigates to Map
 */

import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  ChevronLeft, Search, X, MapPin, Clock, Star,
  ChevronRight, Navigation, Flame, Coffee,
  TreePine, Sparkles,
  Flower2, UtensilsCrossed, BookOpen, Calendar,
  Bus, TicketIcon, Car,
} from "lucide-react";
import { EdsButton } from "../components/EdsButton";

/* ── EDS tokens ─────────────────────────────────────────── */
const BLUE   = "#001081";
const MINT   = "#1FED93";
const PURPLE = "#525DC1";
const BG     = "#F0F2FA";

/* ── Category data ──────────────────────────────────────── */
const CATEGORIES = [
  { id: "all",        label: "All",          icon: Sparkles,    color: "#8B5CF6", bg: "#F3E8FF" },
  { id: "gardens",    label: "Gardens",      icon: TreePine,    color: "#059669", bg: "#D1FAE5" },
  { id: "food",       label: "Food",         icon: Coffee,      color: "#EA580C", bg: "#FFEDD5" },
  { id: "activities", label: "Activities",   icon: Flame,       color: "#DC2626", bg: "#FEE2E2" },
  { id: "events",     label: "Events",       icon: Calendar,    color: "#7C3AED", bg: "#EDE9FE" },
  { id: "transport",  label: "Transport",    icon: Car,         color: "#0891B2", bg: "#CFFAFE" },
  { id: "tickets",    label: "Tickets",      icon: TicketIcon,  color: "#DB2777", bg: "#FCE7F3" },
];

/* ── Places dataset ─────────────────────────────────────── */
type Place = {
  id: string;
  name: string;
  category: string;
  zone: string;
  distance: string;
  walkTime: string;
  rating: number;
  reviews: number;
  tag: string;
  tagColor: string;
  tagBg: string;
  gradient: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
  iconColor: string;
  featured?: boolean;
  navKey?: string;
};

const PLACES: Place[] = [
  {
    id: "p1", name: "Riyadh Garden Oasis",  category: "gardens",    zone: "Zone A",
    distance: "120m", walkTime: "2 min",  rating: 4.9, reviews: 1240,
    tag: "Open Now", tagColor: "#10774A", tagBg: "#E6F9F1",
    gradient: "linear-gradient(135deg,#001081,#525DC1)", icon: TreePine, iconColor: "#1FED93", featured: true, navKey: "riyadh-garden",
  },
  {
    id: "p2", name: "Botanical Trail",      category: "gardens",    zone: "Zone B",
    distance: "80m",  walkTime: "1 min",  rating: 4.7, reviews: 876,
    tag: "You're here", tagColor: PURPLE, tagBg: "#EEF0FB",
    gradient: "linear-gradient(135deg,#10774A,#1FED93)", icon: Flower2, iconColor: "#FFB6D9", navKey: "botanical-trail",
  },
  {
    id: "p3", name: "The Palm Kitchen",     category: "food",       zone: "Zone A",
    distance: "300m", walkTime: "4 min",  rating: 4.6, reviews: 540,
    tag: "Open", tagColor: "#10774A", tagBg: "#E6F9F1",
    gradient: "linear-gradient(135deg,#92400E,#D97706)", icon: UtensilsCrossed, iconColor: "#FFF3E0", navKey: "cafe-central",
  },
  {
    id: "p4", name: "Media Library",        category: "activities", zone: "Zone D",
    distance: "550m", walkTime: "7 min",  rating: 4.8, reviews: 320,
    tag: "Closes 6 PM", tagColor: "#D32F2F", tagBg: "#FDECEA",
    gradient: "linear-gradient(135deg,#1565C0,#42A5F5)", icon: BookOpen, iconColor: "#E3F2FD", navKey: "media-library",
  },
  {
    id: "p5", name: "Children's Festival",  category: "events",     zone: "Zone B",
    distance: "200m", walkTime: "3 min",  rating: 4.9, reviews: 980,
    tag: "Today 4 PM", tagColor: PURPLE, tagBg: "#EEF0FB",
    gradient: "linear-gradient(135deg,#6A1B9A,#CE93D8)", icon: Sparkles, iconColor: "#FFE082", featured: true, navKey: "events-plaza",
  },
  {
    id: "p6", name: "Outdoor Cinema",       category: "events",     zone: "Zone C",
    distance: "620m", walkTime: "8 min",  rating: 4.5, reviews: 415,
    tag: "Tonight 9 PM", tagColor: "#5E35B1", tagBg: "#EDE7F6",
    gradient: "linear-gradient(135deg,#1A237E,#283593)", icon: Flame, iconColor: "#B388FF", navKey: "events-plaza",
  },
  {
    id: "p7", name: "Park Shuttle Stop",    category: "transport",  zone: "Zone A",
    distance: "90m",  walkTime: "1 min",  rating: 4.3, reviews: 210,
    tag: "Every 10 min", tagColor: "#374151", tagBg: "#F3F5F8",
    gradient: "linear-gradient(135deg,#37474F,#607D8B)", icon: Bus, iconColor: "#CFD8DC", navKey: "riyadh-garden",
  },
  {
    id: "p8", name: "Garden Café",          category: "food",       zone: "Zone B",
    distance: "150m", walkTime: "2 min",  rating: 4.4, reviews: 688,
    tag: "Open", tagColor: "#10774A", tagBg: "#E6F9F1",
    gradient: "linear-gradient(135deg,#2E7D32,#66BB6A)", icon: Coffee, iconColor: "#C8E6C9", navKey: "cafe-central",
  },
  {
    id: "p9", name: "Ticket Centre",        category: "tickets",    zone: "Zone A",
    distance: "400m", walkTime: "5 min",  rating: 4.2, reviews: 300,
    tag: "Open", tagColor: "#10774A", tagBg: "#E6F9F1",
    gradient: "linear-gradient(135deg,#001081,#182694)", icon: TicketIcon, iconColor: "#E8EAF6", navKey: "riyadh-garden",
  },
];

/* ── Detail bottom sheet ─────────────────────────────────── */
function PlaceSheet({ place, onClose, onNavigate }: {
  place: Place; onClose: () => void; onNavigate: () => void;
}) {
  const PlaceIcon = place.icon;

  return (
    <div
      className="absolute inset-0 flex flex-col justify-end"
      style={{
        background: "rgba(0,0,0,0.45)",
        backdropFilter: "blur(2px)",
        animation: "fadeIn 0.2s ease-out",
        zIndex: 9999,
      }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-modal="true"
      aria-label={`Details for ${place.name}`}
    >
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
      `}</style>
      <div
        className="flex flex-col"
        style={{
          background: "white",
          borderRadius: "16px 16px 0 0",
          maxHeight: "72%",
          overflow: "hidden",
          animation: "slideUp 0.3s cubic-bezier(0.32, 0.72, 0, 1)",
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
        }}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-2" aria-hidden="true">
          <div style={{ width: 36, height: 4, borderRadius: 2, background: "#D1D4D4" }} />
        </div>

        {/* Hero banner */}
        <div
          className="mx-4 mb-4 flex items-end px-5 pb-5 relative overflow-hidden shrink-0"
          style={{ height: 130, borderRadius: 8, background: place.gradient }}
        >
          <div
            className="absolute flex items-center justify-center"
            style={{ right: 20, top: 20, width: 56, height: 56 }}
            aria-hidden="true"
          >
            <PlaceIcon size={32} color={place.iconColor} />
          </div>
          <div className="relative z-10">
            <span
              className="inline-block px-2 py-0.5 mb-2"
              style={{ background: "rgba(255,255,255,0.22)", borderRadius: 6, fontSize: 10, fontWeight: 700, color: "white", letterSpacing: "0.5px" }}
            >
              {place.zone}
            </span>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: "white", margin: 0, lineHeight: 1.2 }}>{place.name}</h2>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto flex-1 px-4 pb-6">
          {/* Stats row */}
          <div className="flex gap-3 mb-5">
            {[
              { icon: <Star size={13} color="#FFB300" fill="#FFB300" />, value: `${place.rating}`, sub: `${place.reviews} reviews` },
              { icon: <Clock size={13} color={PURPLE} />,                value: place.walkTime,    sub: "walk away" },
              { icon: <MapPin size={13} color="#D32F2F" />,              value: place.distance,    sub: "from you" },
            ].map(({ icon, value, sub }) => (
              <div
                key={sub}
                className="flex-1 flex flex-col items-center py-3 gap-1"
                style={{ background: BG, borderRadius: 10 }}
              >
                {icon}
                <span style={{ fontSize: 14, fontWeight: 800, color: "#212121" }}>{value}</span>
                <span style={{ fontSize: 10, color: "#9CA3AF" }}>{sub}</span>
              </div>
            ))}
          </div>

          {/* Status tag */}
          <div
            className="flex items-center gap-2 px-4 py-3 mb-5"
            style={{ background: place.tagBg, borderRadius: 8, border: `1.5px solid ${place.tagColor}30` }}
          >
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: place.tagColor, flexShrink: 0 }} aria-hidden="true" />
            <span style={{ fontSize: 13, fontWeight: 600, color: place.tagColor }}>{place.tag}</span>
          </div>

          {/* What's here */}
          <p style={{ fontSize: 13, fontWeight: 700, color: "#212121", margin: "0 0 10px" }}>What's here</p>
          <p style={{ fontSize: 13, color: "#59595C", lineHeight: 1.6, margin: "0 0 20px" }}>
            A curated destination inside Smart Park offering a unique experience. Well maintained, accessible, and family-friendly with amenities nearby.
          </p>

          {/* CTA */}
          <EdsButton
            variant="primary"
            onClick={onNavigate}
            aria-label={`Start journey to ${place.name}`}
            leftIcon={<Navigation size={18} color="white" />}
          >
            Start Journey
          </EdsButton>
        </div>
      </div>
    </div>
  );
}

/* ── Main screen ─────────────────────────────────────────── */
export function ExploreScreen() {
  const navigate = useNavigate();
  const inputRef  = useRef<HTMLInputElement>(null);

  const [query,       setQuery]       = useState("");
  const [activecat,   setActiveCat]   = useState("all");
  const [selected,    setSelected]    = useState<Place | null>(null);

  // Auto-focus the search input on mount
  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 120);
    return () => clearTimeout(t);
  }, []);

  /* Filtering */
  const results = PLACES.filter(p => {
    const matchCat = activecat === "all" || p.category === activecat;
    const matchQ   = query === ""
      || p.name.toLowerCase().includes(query.toLowerCase())
      || p.zone.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  const featured = results.filter(p => p.featured);
  const nearby   = results.filter(p => !p.featured);

  return (
    <div
      className="flex flex-col h-full relative"
      style={{ background: BG, fontFamily: "Inter, sans-serif" }}
    >

      {/* ── Sticky header ──────────────────────────────── */}
      <div
        className="shrink-0"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          background: "#001081",
          boxShadow: "0 2px 12px rgba(0,0,0,0.18)",
        }}
      >
        {/* Top row: back + search */}
        <div className="flex items-center gap-3 px-4 pt-4 pb-3">
          <button
            type="button"
            onClick={() => navigate("/")}
            aria-label="Go back to home"
            className="flex items-center justify-center shrink-0"
            style={{
              width: 40, height: 40,
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.22)",
              cursor: "pointer",
              borderRadius: 7,
            }}
          >
            <ChevronLeft size={20} color="white" aria-hidden="true" />
          </button>

          {/* Search input */}
          <div className="flex-1 flex items-center gap-2 px-3" style={{
            height: 44,
            background: "rgba(255,255,255,0.12)",
            borderRadius: 7,
            border: "1px solid rgba(255,255,255,0.18)",
          }}>
            <Search size={16} color="rgba(255,255,255,0.7)" aria-hidden="true" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search places, food, events…"
              aria-label="Search Smart Park Park"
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
                style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex" }}
              >
                <X size={14} color="rgba(255,255,255,0.6)" />
              </button>
            )}
          </div>
        </div>

        {/* Category chips */}
        <div
          className="flex gap-2 pb-3 no-scrollbar"
          style={{ overflowX: "auto", paddingLeft: 16, paddingRight: 16 }}
          role="list"
          aria-label="Filter by category"
        >
          {CATEGORIES.map(({ id, label, icon: Icon, color, bg }) => {
            const isActive = activecat === id;
            return (
              <button
                key={id}
                type="button"
                role="listitem"
                onClick={() => setActiveCat(id)}
                aria-pressed={isActive}
                aria-label={`Filter: ${label}`}
                className="flex items-center gap-1.5 shrink-0 transition-all"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 14px",
                  borderRadius: 20,
                  border: "none",
                  cursor: "pointer",
                  whiteSpace: "nowrap" as const,
                  flexShrink: 0,
                  minHeight: 34,
                  transition: "all 0.18s ease",
                  background: isActive ? "white" : "rgba(255,255,255,0.12)",
                  boxShadow: isActive ? "0 2px 8px rgba(0,0,0,0.12)" : "none",
                }}
              >
                <Icon size={14} color={isActive ? color : "rgba(255,255,255,0.65)"} aria-hidden="true" />
                <span style={{
                  fontSize: 13,
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? "#111827" : "rgba(255,255,255,0.80)",
                  fontFamily: "Inter, sans-serif",
                }}>
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Scrollable body ─────────────────────────────── */}
      <div className="flex-1 pb-6 overflow-y-auto no-scrollbar">

        {/* Result count + clear */}
        <div className="flex items-center justify-between px-4 pt-4 mb-3">
          <p style={{ fontSize: 13, color: "#59595C", margin: 0 }}>
            <strong style={{ color: BLUE }}>{results.length}</strong> {results.length === 1 ? "place" : "places"} found
            {query ? ` for "${query}"` : ""}
          </p>
          {(query || activecat !== "all") && (
            <button
              type="button"
              onClick={() => { setQuery(""); setActiveCat("all"); }}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, color: PURPLE, fontWeight: 600 }}
            >
              Clear all
            </button>
          )}
        </div>

        {/* ── Featured / Highlights carousel ──────────── */}
        {featured.length > 0 && (
          <section aria-label="Featured places" className="mb-5">
            <div className="flex items-center justify-between px-4 mb-3">
              <div className="flex items-center gap-2">
                <Sparkles size={18} color={BLUE} />
                <p style={{ fontSize: 16, fontWeight: 700, color: BLUE, margin: 0 }}>Highlights</p>
              </div>
            </div>
            <div
              className="flex gap-3 no-scrollbar"
              style={{
                overflowX: "auto",
                paddingLeft: 16,
                paddingRight: 16,
                scrollSnapType: "x mandatory",
                scrollPaddingLeft: 16,
                WebkitOverflowScrolling: "touch",
              }}
              role="list"
              aria-label="Highlighted places"
            >
              {featured.map(place => {
                const FeaturedIcon = place.icon;
                return (
                  <button
                    key={place.id}
                    type="button"
                    role="listitem"
                    onClick={() => setSelected(place)}
                    aria-label={`View ${place.name}, ${place.zone}, ${place.walkTime} walk`}
                    className="shrink-0 flex flex-col overflow-hidden text-left transition-transform active:scale-95"
                    style={{
                      width: 200,
                      borderRadius: 8,
                      background: place.gradient,
                      scrollSnapAlign: "start",
                      border: "none",
                      cursor: "pointer",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.14)",
                    }}
                  >
                    {/* Icon visual */}
                    <div className="flex items-center justify-center" style={{ height: 100 }}>
                      <FeaturedIcon size={52} color={place.iconColor} />
                    </div>
                    {/* Info */}
                    <div className="px-4 pb-4">
                      <span
                        className="inline-block mb-1.5 px-2 py-0.5"
                        style={{ background: "rgba(255,255,255,0.22)", borderRadius: 5, fontSize: 9, fontWeight: 700, color: "white", letterSpacing: "0.5px" }}
                      >
                        {place.zone} · {place.walkTime} walk
                      </span>
                      <p style={{ fontSize: 14, fontWeight: 700, color: "white", margin: 0, lineHeight: 1.3 }}>{place.name}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star size={11} color="#FFB300" fill="#FFB300" aria-hidden="true" />
                        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.90)", fontWeight: 600 }}>{place.rating}</span>
                        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.65)" }}>({place.reviews})</span>
                      </div>
                    </div>
                  </button>
                );
              })}
              {/* Trailing spacer so last card right-padding renders on scroll */}
              <div aria-hidden="true" style={{ minWidth: 1, flexShrink: 0 }} />
            </div>
          </section>
        )}

        {/* ── Nearby list ─────────────────────────────── */}
        {nearby.length > 0 && (
          <section aria-label="Nearby places" className="px-4">
            <div className="flex items-center gap-2 mb-3">
              <MapPin size={18} color={BLUE} />
              <p style={{ fontSize: 16, fontWeight: 700, color: BLUE, margin: 0 }}>
                {featured.length > 0 ? "Nearby" : "Results"}
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {nearby.map(place => {
                const NearbyIcon = place.icon;
                return (
                  <button
                    key={place.id}
                    type="button"
                    onClick={() => setSelected(place)}
                    aria-label={`View ${place.name}, ${place.zone}, ${place.walkTime} walk`}
                    className="w-full flex items-center gap-3 text-left transition-transform active:scale-[0.98]"
                    style={{
                      background: "white",
                      borderRadius: 8,
                      padding: "12px 14px",
                      border: "1px solid #F0F2FA",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                      cursor: "pointer",
                    }}
                  >
                    {/* Icon avatar */}
                    <div
                      className="flex items-center justify-center shrink-0"
                      style={{ width: 48, height: 48, borderRadius: 10, background: place.gradient }}
                      aria-hidden="true"
                    >
                      <NearbyIcon size={24} color={place.iconColor} />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <p style={{ fontSize: 14, fontWeight: 700, color: "#212121", margin: 0, lineHeight: 1.3 }}>{place.name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <MapPin size={11} color="#9CA3AF" aria-hidden="true" />
                        <span style={{ fontSize: 11, color: "#9CA3AF" }}>{place.zone}</span>
                        <span style={{ fontSize: 11, color: "#D1D4D4" }}>·</span>
                        <Clock size={11} color="#9CA3AF" aria-hidden="true" />
                        <span style={{ fontSize: 11, color: "#9CA3AF" }}>{place.walkTime}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span
                          className="inline-block px-1.5 py-0.5"
                          style={{ background: place.tagBg, borderRadius: 5, fontSize: 10, fontWeight: 600, color: place.tagColor }}
                        >
                          {place.tag}
                        </span>
                        <div className="flex items-center gap-0.5">
                          <Star size={10} color="#FFB300" fill="#FFB300" aria-hidden="true" />
                          <span style={{ fontSize: 11, fontWeight: 600, color: "#374151" }}>{place.rating}</span>
                        </div>
                      </div>
                    </div>

                    <ChevronRight size={16} color="#C2C7E9" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Empty state */}
        {results.length === 0 && (
          <div className="flex flex-col items-center justify-center px-8 pt-16 pb-8">
            <div
              className="flex items-center justify-center mb-4"
              style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: "#F0F2FA",
              }}
            >
              <Search size={40} color="#9CA3AF" aria-hidden="true" />
            </div>
            <p style={{ fontSize: 16, fontWeight: 700, color: BLUE, textAlign: "center", margin: "0 0 8px" }}>
              No results found
            </p>
            <p style={{ fontSize: 13, color: "#9CA3AF", textAlign: "center", lineHeight: 1.6, margin: 0 }}>
              Try a different search or category filter
            </p>
            <button
              type="button"
              onClick={() => { setQuery(""); setActiveCat("all"); }}
              style={{
                marginTop: 20,
                height: 48,
                padding: "0 28px",
                background: BLUE, color: "white", border: "none",
                borderRadius: 7, fontSize: 14, fontWeight: 700,
                cursor: "pointer", fontFamily: "Readex Pro, Inter, sans-serif",
              }}
            >
              Show All Places
            </button>
          </div>
        )}

        {/* ── Journey CTA strip ──────────────────────── */}
        {results.length > 0 && (
          <div
            className="mx-4 mt-5 flex items-center gap-3 px-4 py-4"
            style={{
              background: `linear-gradient(135deg, ${BLUE} 0%, ${PURPLE} 100%)`,
              borderRadius: 7,
              boxShadow: "0 8px 24px rgba(0,16,129,0.25)",
            }}
          >
            <div
              className="flex items-center justify-center shrink-0"
              style={{ width: 44, height: 44, background: MINT, borderRadius: 10 }}
              aria-hidden="true"
            >
              <Navigation size={22} color={BLUE} />
            </div>
            <div className="flex-1">
              <p style={{ fontSize: 13, fontWeight: 700, color: "white", margin: 0 }}>Plan your route</p>
              <p style={{ fontSize: 11, color: "rgba(255,255,255,0.75)", margin: "2px 0 0" }}>
                Navigate to any place above
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/map")}
              aria-label="Open park map for navigation"
              className="flex items-center gap-1 shrink-0"
              style={{
                padding: "8px 14px",
                background: MINT,
                border: "none",
                borderRadius: 7,
                cursor: "pointer",
              }}
            >
              <span style={{ fontSize: 12, fontWeight: 700, color: BLUE }}>Map</span>
              <ChevronRight size={13} color={BLUE} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* ── Place detail sheet ──────────────────────────── */}
      {selected && (
        <PlaceSheet
          place={selected}
          onClose={() => setSelected(null)}
          onNavigate={() => {
            setSelected(null);
            navigate("/navigation", { state: { placeKey: selected.navKey ?? "riyadh-garden", startStep: "detail" } });
          }}
        />
      )}
    </div>
  );
}