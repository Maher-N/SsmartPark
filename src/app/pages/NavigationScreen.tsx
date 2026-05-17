/**
 * NavigationScreen — Smart Park
 *
 * 3-step navigation journey (per Figma spec):
 *   Step 1 — Place Detail   : hero photo, stats, about, highlights, location map → Start Journey
 *   Step 2 — Nav Map        : aerial 2D map + SVG route overlay + direction card → Switch to Camera
 *   Step 3 — AR Camera View : first-person camera + AR overlays + progress bar
 *
 * Entry: navigate("/navigation", { state: { placeKey, startStep? } })
 */

import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router";
import {
  ChevronLeft, Heart, MapPin, Clock, Leaf, Navigation,
  Volume2, LocateFixed, AlignJustify, X, ArrowUp, ArrowRight,
  Map, MoreHorizontal, Footprints, Coffee, Droplets,
  CheckCircle2,
} from "lucide-react";

/* ── Brand tokens ─────────────────────────────────────────── */
const BLUE   = "#001081";
const MINT   = "#1FED93";
const PURPLE = "#525DC1";

/* ── Images ───────────────────────────────────────────────── */
const IMG_HERO    = "https://images.unsplash.com/photo-1670445402735-0ad012fb0896?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXlhZGglMjBnYXJkZW4lMjBwYXJrJTIwbHVzaCUyMGdyZWVuJTIwcGFsbSUyMHRyZWVzfGVufDF8fHx8MTc3Njg1NDY2M3ww&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_AERIAL  = "https://images.unsplash.com/photo-1692007918820-9b5fa4fb9f2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZXJpYWwlMjBwYXJrJTIwZ2FyZGVuJTIwYWVyaWFsJTIwdmlldyUyMHRvcCUyMGRvd24lMjBsdXNoJTIwZ3JlZW58ZW58MXx8fHwxNzc2ODU0NjYzfDA&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_AR      = "https://images.unsplash.com/photo-1591517743539-d580dbae5362?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJzdCUyMHBlcnNvbiUyMHdhbGtpbmclMjBwYXRoJTIwcGFyayUyMGdhcmRlbiUyMHRyZWVzJTIwc3VubGlnaHR8ZW58MXx8fHwxNzc2ODU0NjYzfDA&ixlib=rb-4.1.0&q=80&w=1080";

/* ── Place data ───────────────────────────────────────────── */
interface PlaceData {
  name: string;
  zone: string;
  district: string;
  distanceM: number;
  walkMin: number;
  category: string;
  about: string;
  highlights: { label: string; icon: React.ComponentType<{ size?: number; color?: string }> }[];
  navTime: string;
  navDist: string;
  directions: { instruction: string; distance: string; street: string }[];
  arPoiTags: { label: string; dist: string; side: "left" | "right"; icon: React.ComponentType<{ size?: number; color?: string }> }[];
  totalDistKm: string;
}

const PLACES: Record<string, PlaceData> = {
  "riyadh-garden": {
    name: "Riyadh Garden Oasis",
    zone: "Zone A",
    district: "King Abdullah Financial District",
    distanceM: 500,
    walkMin: 7,
    category: "Nature",
    about: "A serene urban retreat featuring lush native flora, shaded walkways, and tranquil water elements. Designed as a sanctuary within the bustling city, it offers a perfect escape for a brief walk or an afternoon of reading.",
    highlights: [
      { label: "Gardens",       icon: Leaf      },
      { label: "Seating",       icon: Footprints },
      { label: "Water Fountain",icon: Droplets   },
      { label: "Cafe Nearby",   icon: Coffee     },
    ],
    navTime: "6 min",
    navDist: "2.1 km",
    directions: [
      { instruction: "Continue straight ahead", distance: "360m", street: "on Main Street" },
    ],
    arPoiTags: [
      { label: "Seating",       dist: "15m",  side: "left",  icon: Footprints },
      { label: "Water Fountain",dist: "30m",  side: "right", icon: Droplets   },
    ],
    totalDistKm: "1.2",
  },
  "botanical-trail": {
    name: "Botanical Trail",
    zone: "Zone B",
    district: "Smart Park — South Wing",
    distanceM: 400,
    walkMin: 4,
    category: "Trail",
    about: "A winding botanical trail lined with over 200 native plant species. Perfect for nature lovers looking for a mindful escape with interpretive signage along the way.",
    highlights: [
      { label: "Gardens",       icon: Leaf      },
      { label: "Seating",       icon: Footprints },
      { label: "Water Fountain",icon: Droplets   },
      { label: "Cafe Nearby",   icon: Coffee     },
    ],
    navTime: "4 min",
    navDist: "0.4 km",
    directions: [
      { instruction: "Turn left at the fork", distance: "120m", street: "on Garden Path" },
    ],
    arPoiTags: [
      { label: "Rest Area",     dist: "20m",  side: "left",  icon: Footprints },
      { label: "Water Station", dist: "45m",  side: "right", icon: Droplets   },
    ],
    totalDistKm: "0.8",
  },
  "media-library": {
    name: "Media Library",
    zone: "Zone D",
    district: "Smart Park — Cultural Hub",
    distanceM: 800,
    walkMin: 7,
    category: "Venue",
    about: "A modern cultural library featuring digital collections, reading rooms, and interactive media exhibits. Open to all park visitors.",
    highlights: [
      { label: "Reading Rooms", icon: Leaf      },
      { label: "Seating",       icon: Footprints },
      { label: "Coffee Bar",    icon: Coffee     },
      { label: "Events Hall",   icon: Droplets   },
    ],
    navTime: "7 min",
    navDist: "0.8 km",
    directions: [
      { instruction: "Head northeast on Park Ave", distance: "200m", street: "on Park Avenue" },
    ],
    arPoiTags: [
      { label: "Info Kiosk",    dist: "10m",  side: "left",  icon: Footprints },
      { label: "Coffee Shop",   dist: "50m",  side: "right", icon: Coffee     },
    ],
    totalDistKm: "0.8",
  },
  "events-plaza": {
    name: "Events Plaza",
    zone: "Zone C",
    district: "Smart Park — Central",
    distanceM: 1500,
    walkMin: 12,
    category: "Events",
    about: "The main gathering space of Smart Park. Hosts concerts, exhibitions, and community events. Features an outdoor amphitheatre and covered pavilions.",
    highlights: [
      { label: "Stage",         icon: Leaf      },
      { label: "Seating",       icon: Footprints },
      { label: "Fountains",     icon: Droplets   },
      { label: "Food Vendors",  icon: Coffee     },
    ],
    navTime: "12 min",
    navDist: "1.5 km",
    directions: [
      { instruction: "Walk south on Central Blvd", distance: "500m", street: "on Central Boulevard" },
    ],
    arPoiTags: [
      { label: "Ticket Booth",  dist: "30m",  side: "left",  icon: Footprints },
      { label: "Water Fountain",dist: "60m",  side: "right", icon: Droplets   },
    ],
    totalDistKm: "1.5",
  },
  "cafe-central": {
    name: "Central Café",
    zone: "Zone A",
    district: "Smart Park — Main Entrance",
    distanceM: 300,
    walkMin: 3,
    category: "Food",
    about: "A charming café serving artisan coffee, fresh pastries, and light bites. Located at the heart of the park with indoor and outdoor seating options.",
    highlights: [
      { label: "Coffee",        icon: Coffee     },
      { label: "Seating",       icon: Footprints },
      { label: "Outdoor Area",  icon: Leaf       },
      { label: "Free WiFi",     icon: Droplets   },
    ],
    navTime: "3 min",
    navDist: "0.3 km",
    directions: [
      { instruction: "Head straight to Café Row", distance: "100m", street: "on Café Lane" },
    ],
    arPoiTags: [
      { label: "Café Entrance", dist: "8m",   side: "left",  icon: Coffee     },
      { label: "Bike Rack",     dist: "12m",  side: "right", icon: Footprints },
    ],
    totalDistKm: "0.3",
  },
};

const DEFAULT_PLACE = PLACES["riyadh-garden"];

/* ═══════════════════════════════════════════════════════════
   STEP 1 — Place Detail
═══════════════════════════════════════════════════════════ */
function PlaceDetailView({ place, onBack, onStart }: {
  place: PlaceData;
  onBack: () => void;
  onStart: () => void;
}) {
  const [saved, setSaved] = useState(false);

  return (
    <div className="flex flex-col h-full" style={{ background: "white", fontFamily: "Inter, sans-serif" }}>

      {/* ── Hero photo ───────────────────────────────── */}
      <div className="relative shrink-0" style={{ height: 240, overflow: "hidden" }}>
        <img
          src={IMG_HERO}
          alt={place.name}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
        {/* Gradient overlay at bottom */}
        <div
          style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to bottom, rgba(0,0,0,0.22) 0%, transparent 40%, rgba(0,16,129,0.72) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Back button */}
        <button
          type="button" onClick={onBack} aria-label="Go back"
          style={{
            position: "absolute", top: 16, left: 16,
            width: 40, height: 40, borderRadius: "50%",
            background: "rgba(255,255,255,0.92)",
            border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
          }}
        >
          <ChevronLeft size={20} color={BLUE} />
        </button>

        {/* Save button */}
        <button
          type="button"
          onClick={() => setSaved(s => !s)}
          aria-label={saved ? "Remove from saved" : "Save place"}
          style={{
            position: "absolute", top: 16, right: 16,
            width: 40, height: 40, borderRadius: "50%",
            background: "rgba(255,255,255,0.92)",
            border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
          }}
        >
          <Heart size={18} color={saved ? "#D32F2F" : "#6B7280"} fill={saved ? "#D32F2F" : "none"} />
        </button>

        {/* Name + location on photo */}
        <div style={{ position: "absolute", bottom: 16, left: 16, right: 16 }}>
          <h1 style={{ fontSize: 24, fontWeight: 900, color: "white", margin: "0 0 4px", fontFamily: "Readex Pro, Inter, sans-serif", lineHeight: 1.2 }}>
            {place.name}
          </h1>
          <div className="flex items-center gap-1">
            <MapPin size={13} color={MINT} aria-hidden="true" />
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.85)" }}>{place.district}</span>
          </div>
        </div>
      </div>

      {/* ── Scrollable content ──────────────────────── */}
      <div className="flex-1 overflow-y-auto no-scrollbar">

        {/* Stats pills row */}
        <div
          className="flex items-center justify-around px-4 py-4"
          style={{ borderBottom: "1px solid #F3F4F6" }}
        >
          {[
            { icon: <Footprints size={15} color={BLUE} />, label: `${place.distanceM} Meters` },
            { icon: <Clock size={15} color={BLUE} />, label: `${place.walkMin} Min` },
            { icon: <Leaf size={15} color={BLUE} />, label: place.category },
          ].map(({ icon, label }, i) => (
            <div key={i} className="flex items-center gap-1.5">
              {icon}
              <span style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>{label}</span>
            </div>
          ))}
        </div>

        <div className="px-5 pt-5 pb-4">

          {/* About */}
          <h2 style={{ fontSize: 18, fontWeight: 800, color: "#111827", margin: "0 0 10px", fontFamily: "Readex Pro, Inter, sans-serif" }}>
            About
          </h2>
          <p style={{ fontSize: 14, color: "#4B5563", lineHeight: 1.7, margin: "0 0 24px" }}>
            {place.about}
          </p>

          {/* Highlights */}
          <h2 style={{ fontSize: 18, fontWeight: 800, color: "#111827", margin: "0 0 12px", fontFamily: "Readex Pro, Inter, sans-serif" }}>
            Highlights
          </h2>
          <div className="flex flex-wrap gap-2 mb-6">
            {place.highlights.map(({ label, icon: Icon }, i) => (
              <div
                key={label}
                className="flex items-center gap-1.5 px-3 py-2"
                style={{
                  borderRadius: 32,
                  background: i === 0 ? MINT : i === 1 ? "#F0F2FA" : "#F0F2FA",
                  border: i === 0 ? "none" : "1px solid #E5E7EB",
                }}
              >
                <Icon size={13} color={i === 0 ? BLUE : PURPLE} />
                <span style={{ fontSize: 13, fontWeight: 600, color: i === 0 ? BLUE : "#374151" }}>{label}</span>
              </div>
            ))}
          </div>

          {/* Location mini-map */}
          <h2 style={{ fontSize: 18, fontWeight: 800, color: "#111827", margin: "0 0 12px", fontFamily: "Readex Pro, Inter, sans-serif" }}>
            Location
          </h2>
          <div
            className="relative overflow-hidden"
            style={{ borderRadius: 7, height: 130, background: "#C7E8C7", border: "1px solid #E5E7EB" }}
          >
            {/* SVG topo-style mini map */}
            <svg width="100%" height="100%" viewBox="0 0 320 130" preserveAspectRatio="xMidYMid slice">
              <rect width="320" height="130" fill="#D4EDDA" />
              {/* Grid */}
              {[30,60,90,120].map(y => <line key={`h${y}`} x1="0" y1={y} x2="320" y2={y} stroke="#B8DAB8" strokeWidth="0.7" />)}
              {[50,100,150,200,250,300].map(x => <line key={`v${x}`} x1={x} y1="0" x2={x} y2="130" stroke="#B8DAB8" strokeWidth="0.7" />)}
              {/* Paths */}
              <path d="M 0 65 Q 80 50 160 65 Q 240 80 320 65" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.6" />
              <path d="M 0 65 Q 80 50 160 65 Q 240 80 320 65" stroke="#A8D5A8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M 160 0 Q 155 40 160 65" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.5" />
              <path d="M 160 0 Q 155 40 160 65" stroke="#A8D5A8" strokeWidth="2" fill="none" strokeLinecap="round" />
              {/* Trees */}
              {[[40,30],[280,30],[60,100],[250,90],[130,40],[190,100]].map(([tx, ty], i) => (
                <g key={i} transform={`translate(${tx},${ty})`}>
                  <circle r="7" fill="#5A9E3C" opacity="0.45" />
                  <circle r="4.5" fill="#6BBF42" opacity="0.7" />
                </g>
              ))}
              {/* Destination pin */}
              <circle cx="160" cy="65" r="14" fill={BLUE} opacity="0.18" />
              <circle cx="160" cy="65" r="8" fill={BLUE} />
              <circle cx="160" cy="65" r="3" fill="white" />
            </svg>
          </div>

        </div>
      </div>

      {/* ── Sticky Start Journey button ──────────────── */}
      <div
        className="shrink-0 px-5 pb-6 pt-4"
        style={{ background: "white", borderTop: "1px solid #F3F4F6", boxShadow: "0 -4px 20px rgba(0,0,0,0.07)" }}
      >
        <button
          type="button"
          onClick={onStart}
          aria-label={`Start journey to ${place.name}`}
          className="w-full flex items-center justify-center gap-2"
          style={{
            height: 56, borderRadius: 32,
            background: BLUE, border: "none", cursor: "pointer",
          }}
        >
          <Navigation size={18} color="white" aria-hidden="true" />
          <span style={{ fontSize: 16, fontWeight: 700, color: "white", fontFamily: "Readex Pro, Inter, sans-serif" }}>
            Start Journey
          </span>
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   STEP 2 — 2D Navigation Map
═══════════════════════════════════════════════════════════ */
function NavMapView({ place, onClose, onSwitchToAR }: {
  place: PlaceData;
  onClose: () => void;
  onSwitchToAR: () => void;
}) {
  const dir = place.directions[0];

  return (
    <div className="flex flex-col h-full" style={{ background: "#0A0F2E", fontFamily: "Inter, sans-serif", position: "relative" }}>

      {/* ── Map area (full-bleed) ──────────────────── */}
      <div className="flex-1 relative overflow-hidden">
        {/* Aerial photo base */}
        <img
          src={IMG_AERIAL}
          alt="Park aerial map"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        {/* Slight green tint overlay to match the look */}
        <div style={{ position: "absolute", inset: 0, background: "rgba(20,80,30,0.18)" }} aria-hidden="true" />

        {/* SVG route overlay */}
        <svg
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          viewBox="0 0 390 480"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          {/* Route shadow */}
          <path
            d="M 195 450 Q 210 380 230 310 Q 250 240 210 180 Q 185 140 175 80"
            stroke="rgba(0,0,0,0.25)"
            strokeWidth="14"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Route — Neon Mint */}
          <path
            d="M 195 450 Q 210 380 230 310 Q 250 240 210 180 Q 185 140 175 80"
            stroke={MINT}
            strokeWidth="9"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Route inner highlight */}
          <path
            d="M 195 450 Q 210 380 230 310 Q 250 240 210 180 Q 185 140 175 80"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />

          {/* Destination pin */}
          <circle cx="175" cy="72" r="20" fill="#D32F2F" opacity="0.22" />
          <circle cx="175" cy="72" r="13" fill="#D32F2F" />
          <circle cx="175" cy="72" r="5" fill="white" />

          {/* User dot */}
          <circle cx="195" cy="452" r="18" fill={BLUE} opacity="0.22" />
          <circle cx="195" cy="452" r="12" fill={BLUE} />
          <circle cx="195" cy="452" r="5" fill={MINT} />
          <circle cx="195" cy="452" r="3.5" fill="white" />
        </svg>

        {/* ── Top pill: time + distance + close ── */}
        <div
          className="absolute flex items-center justify-between px-3"
          style={{
            top: 16, left: 16, right: 16,
            height: 44,
            background: "white",
            borderRadius: 32,
            boxShadow: "0 4px 16px rgba(0,0,0,0.18)",
          }}
        >
          <div className="flex items-center gap-2">
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: MINT }} aria-hidden="true" />
            <span style={{ fontSize: 15, fontWeight: 800, color: BLUE }}>{place.navTime}</span>
            <span style={{ fontSize: 14, color: "#6B7280", fontWeight: 500 }}>{place.navDist}</span>
          </div>
          <button
            type="button" onClick={onClose} aria-label="End navigation"
            style={{
              width: 30, height: 30, borderRadius: "50%",
              background: "#F3F4F6", border: "none", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <X size={16} color="#374151" />
          </button>
        </div>

        {/* ── Direction card ─────────────────────── */}
        <div
          className="absolute left-4 right-4"
          style={{ bottom: 88, borderRadius: 7, overflow: "hidden" }}
        >
          {/* Direction instruction */}
          <div
            className="flex items-center gap-4 px-5 py-4"
            style={{ background: BLUE }}
          >
            <div
              style={{
                width: 44, height: 44, borderRadius: 7,
                background: "rgba(255,255,255,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <ArrowUp size={24} color="white" strokeWidth={2.5} aria-hidden="true" />
            </div>
            <div className="flex-1">
              <p style={{ fontSize: 18, fontWeight: 800, color: "white", margin: "0 0 1px", fontFamily: "Readex Pro, Inter, sans-serif", lineHeight: 1.2 }}>
                {dir.instruction}
              </p>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", margin: 0 }}>
                {dir.street}
              </p>
            </div>
            <span style={{ fontSize: 22, fontWeight: 800, color: MINT, flexShrink: 0 }}>
              {dir.distance}
            </span>
          </div>

          {/* Progress bar */}
          <div style={{ height: 5, background: "rgba(255,255,255,0.2)", position: "relative" }}>
            <div style={{ position: "absolute", left: 0, top: 0, height: "100%", width: "45%", background: MINT, borderRadius: "0 3px 3px 0" }} />
          </div>

          {/* Switch to camera */}
          <button
            type="button"
            onClick={onSwitchToAR}
            aria-label="Switch to camera AR view"
            className="w-full flex items-center justify-center gap-2"
            style={{
              height: 48, background: "#0B1A8E",
              border: "none", cursor: "pointer",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <rect x="2" y="5" width="18" height="14" rx="3" stroke="white" strokeWidth="1.7" />
              <circle cx="11" cy="12" r="3.5" stroke="white" strokeWidth="1.7" />
              <path d="M8 5 L9.5 2.5 H12.5 L14 5" stroke="white" strokeWidth="1.7" strokeLinejoin="round" />
            </svg>
            <span style={{ fontSize: 14, fontWeight: 700, color: "white", fontFamily: "Readex Pro, Inter, sans-serif" }}>
              Switch to Camera View
            </span>
          </button>
        </div>

        {/* ── Bottom toolbar ─────────────────────── */}
        <div
          className="absolute left-0 right-0 bottom-0 flex items-center justify-around px-4"
          style={{
            height: 64,
            background: "white",
            boxShadow: "0 -2px 12px rgba(0,0,0,0.12)",
          }}
        >
          {[
            { icon: <Volume2 size={18} color="#374151" />, label: "Audio" },
            { icon: <LocateFixed size={18} color="#374151" />, label: "Recenter" },
            { icon: <AlignJustify size={18} color="#374151" />, label: "Details" },
          ].map(({ icon, label }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              className="flex flex-col items-center gap-1"
              style={{ background: "none", border: "none", cursor: "pointer", minWidth: 64 }}
            >
              {icon}
              <span style={{ fontSize: 11, fontWeight: 500, color: "#6B7280" }}>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   STEP 3 — AR Camera View
═══════════════════════════════════════════════════════════ */
function ARNavView({ place, onClose, onMap }: {
  place: PlaceData;
  onClose: () => void;
  onMap: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [arrowPulse, setArrowPulse] = useState(false);
  const totalM = parseFloat(place.totalDistKm) * 1000;
  const elapsedM = Math.round(progress * totalM);

  /* Animate progress on mount */
  useEffect(() => {
    const t = setTimeout(() => setProgress(0.36), 300);
    return () => clearTimeout(t);
  }, []);

  /* Arrow pulse animation */
  useEffect(() => {
    const interval = setInterval(() => setArrowPulse(p => !p), 900);
    return () => clearInterval(interval);
  }, []);

  const remainingM = Math.round(totalM - elapsedM);

  return (
    <div className="flex flex-col h-full" style={{ position: "relative", fontFamily: "Inter, sans-serif", background: "#000" }}>

      {/* ── Camera feed (full-bleed photo) ───────── */}
      <img
        src={IMG_AR}
        alt="AR camera view of park path"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />

      {/* Dark scrim at top and bottom for readability */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.38) 0%, transparent 28%, transparent 62%, rgba(0,0,0,0.55) 100%)" }} aria-hidden="true" />

      <div className="relative flex flex-col h-full" style={{ zIndex: 2 }}>

        {/* ── Top direction pill ───────────────────── */}
        <div className="flex justify-center pt-5 px-5">
          <div
            className="flex items-center gap-2 px-5 py-2.5"
            style={{
              background: "white",
              borderRadius: 32,
              boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
              maxWidth: "85%",
            }}
          >
            <div
              style={{
                width: 30, height: 30, borderRadius: "50%",
                background: BLUE,
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <ArrowRight size={16} color="white" strokeWidth={2.5} />
            </div>
            <span style={{ fontSize: 14, fontWeight: 800, color: "#111827", fontFamily: "Readex Pro, Inter, sans-serif" }}>
              Turn Right in 200m
            </span>
          </div>
        </div>

        {/* ── Distance badge (right side) ─────────── */}
        <div className="flex justify-end pr-5 mt-4">
          <div
            className="flex items-center gap-1.5 px-3 py-2"
            style={{
              background: "rgba(255,255,255,0.92)",
              borderRadius: 32,
              boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
            }}
          >
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: MINT }} aria-hidden="true" />
            <span style={{ fontSize: 14, fontWeight: 700, color: BLUE }}>{remainingM}m</span>
          </div>
        </div>

        {/* ── POI tags (floating overlays) ─────────── */}
        <div className="flex-1 relative px-5" style={{ marginTop: 12 }}>
          {place.arPoiTags.map(({ label, dist, side, icon: Icon }, i) => (
            <div
              key={label}
              style={{
                position: "absolute",
                top: `${20 + i * 70}px`,
                left: side === "left" ? 16 : undefined,
                right: side === "right" ? 16 : undefined,
              }}
            >
              <div
                className="flex items-center gap-1.5 px-3 py-2"
                style={{
                  background: "rgba(255,255,255,0.88)",
                  borderRadius: 10,
                  boxShadow: "0 2px 10px rgba(0,0,0,0.18)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <Icon size={13} color={BLUE} />
                <div>
                  <p style={{ fontSize: 10, fontWeight: 700, color: BLUE, margin: 0, lineHeight: 1 }}>{label}</p>
                  <p style={{ fontSize: 9, color: "#6B7280", margin: "1px 0 0", lineHeight: 1 }}>~ {dist}</p>
                </div>
              </div>
              {/* Connector line */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  [side === "left" ? "right" : "left"]: -20,
                  width: 18,
                  height: 1.5,
                  background: "rgba(255,255,255,0.6)",
                  transform: "translateY(-50%)",
                }}
                aria-hidden="true"
              />
            </div>
          ))}

          {/* ── Directional AR arrows (path center) ── */}
          <div
            className="absolute"
            style={{
              left: "50%",
              transform: "translateX(-50%)",
              bottom: 28,
              width: 220,
              height: 320,
            }}
            aria-hidden="true"
          >
            <svg
              width="220"
              height="320"
              viewBox="0 0 220 320"
              fill="none"
              style={{ overflow: "visible" }}
            >
              {/*
                Perspective road chevrons sweeping bottom-right → upper-left.
                Each chevron is a filled left-pointing V (<<<) that shrinks
                and shifts left as it recedes toward the vanishing point.
                Base shape (origin at centroid, pointing LEFT):
                  M 30,-17  L -30,0  L 30,17  L 30,8  L -11,0  L 30,-8  Z
              */}
              {[
                { cx: 175, cy: 308, s: 1.00 },
                { cx: 148, cy: 252, s: 0.80 },
                { cx: 124, cy: 203, s: 0.63 },
                { cx: 103, cy: 161, s: 0.50 },
                { cx: 84,  cy: 125, s: 0.39 },
                { cx: 68,  cy: 95,  s: 0.30 },
                { cx: 54,  cy: 70,  s: 0.23 },
                { cx: 42,  cy: 50,  s: 0.17 },
                { cx: 32,  cy: 34,  s: 0.13 },
                { cx: 24,  cy: 21,  s: 0.10 },
              ].map(({ cx, cy, s }, i) => {
                const totalSteps = 10;
                const baseOpacity = 1 - (i / totalSteps) * 0.72;
                const opacity = arrowPulse
                  ? baseOpacity * (i % 2 === 0 ? 1 : 0.72)
                  : baseOpacity;
                return (
                  <g
                    key={i}
                    transform={`translate(${cx},${cy}) scale(${s})`}
                    opacity={opacity}
                    style={{ transition: "opacity 0.45s ease" }}
                  >
                    <path
                      d="M 30,-17 L -30,0 L 30,17 L 30,8 L -11,0 L 30,-8 Z"
                      fill="#1FED93"
                    />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* ── Progress bar ─────────────────────────── */}
        <div className="px-5 mb-4">
          <div
            style={{
              height: 6, background: "rgba(255,255,255,0.25)", borderRadius: 3,
              position: "relative", overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute", left: 0, top: 0, height: "100%",
                width: `${progress * 100}%`,
                background: MINT, borderRadius: 3,
                transition: "width 1.2s ease",
              }}
            />
          </div>
          <div className="flex justify-between mt-1.5">
            <span style={{ fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,0.75)" }}>0m</span>
            <span style={{ fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,0.75)" }}>{place.totalDistKm}km</span>
          </div>
        </div>

        {/* ── Floating control pill ────────────────── */}
        <div className="flex justify-center pb-6">
          <div
            className="flex items-center gap-1 px-2"
            style={{
              height: 56, borderRadius: 32,
              background: "white",
              boxShadow: "0 6px 24px rgba(0,0,0,0.22)",
            }}
          >
            {/* Close */}
            <button
              type="button" onClick={onClose} aria-label="End navigation"
              style={{
                width: 44, height: 44, borderRadius: "50%",
                background: "#F3F4F6", border: "none", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >
              <X size={18} color="#374151" />
            </button>

            {/* Map toggle */}
            <button
              type="button" onClick={onMap} aria-label="Switch to map view"
              style={{
                width: 44, height: 44, borderRadius: "50%",
                background: BLUE, border: "none", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >
              <Map size={18} color="white" />
            </button>

            {/* More */}
            <button
              type="button" aria-label="More options"
              style={{
                width: 44, height: 44, borderRadius: "50%",
                background: "none", border: "none", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >
              <MoreHorizontal size={18} color="#374151" />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes arrowBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
      `}</style>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN — NavigationScreen
═══════════════════════════════════════════════════════════ */
export function NavigationScreen() {
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state as { placeKey?: string; startStep?: "detail" | "map" | "ar" } | null;
  const placeKey = state?.placeKey ?? "riyadh-garden";
  const startStep = state?.startStep ?? "detail";

  const place = PLACES[placeKey] ?? DEFAULT_PLACE;
  const [step, setStep] = useState<"detail" | "map" | "ar">(startStep);

  if (step === "detail") {
    return (
      <PlaceDetailView
        place={place}
        onBack={() => navigate(-1)}
        onStart={() => setStep("map")}
      />
    );
  }

  if (step === "map") {
    return (
      <NavMapView
        place={place}
        onClose={() => navigate(-1)}
        onSwitchToAR={() => setStep("ar")}
      />
    );
  }

  return (
    <ARNavView
      place={place}
      onClose={() => navigate(-1)}
      onMap={() => setStep("map")}
    />
  );
}