/**
 * MapScreen — Smart Park
 * Full-bleed interactive park map with:
 *  • Draggable pan (mouse + touch)
 *  • Zoom controls (+/−/recenter)
 *  • Tappable place pins → bottom sheet with AR + Easy route CTAs
 *  • Navigates to /journey with placeKey + mode state
 */

import { useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router";
import {
  Plus, Minus, LocateFixed, Search, Layers,
  MapPin, Navigation, Clock, Star, X, ChevronRight,
} from "lucide-react";

/* ── EDS tokens ───────────────────────────────────────── */
const BLUE   = "#001081";
const MINT   = "#1FED93";
const PURPLE = "#525DC1";

/* ── Place definitions ────────────────────────────────── */
interface Place {
  id: string;
  name: string;
  zone: string;
  walkMin: number;
  distKm: string;
  rating: number;
  reviews: number;
  tag: string;
  color: string;
  /** Normalised 0–1 coords inside the SVG viewBox 360×480 */
  nx: number;
  ny: number;
  category: string;
}

const PLACES: Place[] = [
  { id: "riyadh-garden", name: "Riyadh Garden Oasis", zone: "Zone A", walkMin: 10, distKm: "1.2", rating: 4.5, reviews: 1040, tag: "Open Now",          color: MINT,    nx: 0.25, ny: 0.25, category: "Garden" },
  { id: "media-library",  name: "Media Library",       zone: "Zone D", walkMin: 7,  distKm: "0.8", rating: 4.3, reviews: 540,  tag: "Closes 6 PM",       color: PURPLE,  nx: 0.75, ny: 0.20, category: "Venue"  },
  { id: "botanical-trail",name: "Botanical Trail",     zone: "Zone B", walkMin: 4,  distKm: "0.4", rating: 4.7, reviews: 876,  tag: "You're here",       color: "#FFB300",nx: 0.50, ny: 0.50, category: "Trail"  },
  { id: "events-plaza",   name: "Events Plaza",        zone: "Zone C", walkMin: 12, distKm: "1.5", rating: 4.2, reviews: 320,  tag: "Open · Event today",color: "#F44336",nx: 0.65, ny: 0.68, category: "Events" },
  { id: "cafe-central",   name: "Central Café",        zone: "Zone A", walkMin: 3,  distKm: "0.3", rating: 4.6, reviews: 218,  tag: "Open Now",          color: "#FF7F50",nx: 0.35, ny: 0.38, category: "Food"   },
];

/* ── Category filter chip colours ─────────────────────── */
const CAT_COLORS: Record<string, string> = {
  Garden: MINT, Venue: PURPLE, Trail: "#FFB300", Events: "#F44336", Food: "#FF7F50",
};

/* ── SVG viewBox dimensions ───────────────────────────── */
const VB_W = 360;
const VB_H = 480;

/* ── Park SVG map ──────────────────────────────────────── */
function ParkMapSVG({ onPinTap, selectedId }: { onPinTap: (p: Place) => void; selectedId: string | null }) {
  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      preserveAspectRatio="xMidYMid slice"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      aria-hidden="true"
    >
      {/* Base ground */}
      <rect width={VB_W} height={VB_H} fill="#D6E9C6" />

      {/* Grid (subtle road grid) */}
      {[80, 160, 240, 320, 400].map(y => (
        <line key={`h${y}`} x1="0" y1={y} x2={VB_W} y2={y} stroke="#B8D9A4" strokeWidth="1" />
      ))}
      {[60, 120, 180, 240, 300].map(x => (
        <line key={`v${x}`} x1={x} y1="0" x2={x} y2={VB_H} stroke="#B8D9A4" strokeWidth="1" />
      ))}

      {/* Zone fills */}
      {/* Zone A — main garden */}
      <ellipse cx={90} cy={115} rx={70} ry={55} fill="#1FED93" opacity="0.25" />
      <text x={90} y={110} textAnchor="middle" fontSize="9" fill="#10774A" fontWeight="700" fontFamily="Inter,sans-serif">Riyadh Garden</text>
      <text x={90} y={122} textAnchor="middle" fontSize="7" fill="#10774A" fontWeight="500" fontFamily="Inter,sans-serif">Zone A</text>

      {/* Zone B — botanical */}
      <ellipse cx={175} cy={228} rx={55} ry={50} fill="#C6E8A8" opacity="0.55" />
      <text x={175} y={224} textAnchor="middle" fontSize="9" fill="#10774A" fontWeight="700" fontFamily="Inter,sans-serif">Botanical</text>
      <text x={175} y={236} textAnchor="middle" fontSize="7" fill="#10774A" fontWeight="500" fontFamily="Inter,sans-serif">Zone B</text>

      {/* Zone C — events */}
      <rect x={210} y={295} width={120} height={90} rx="12" fill="#FFE0D6" opacity="0.55" />
      <text x={272} y={338} textAnchor="middle" fontSize="9" fill="#C62828" fontWeight="700" fontFamily="Inter,sans-serif">Events Plaza</text>
      <text x={272} y={350} textAnchor="middle" fontSize="7" fill="#C62828" fontWeight="500" fontFamily="Inter,sans-serif">Zone C</text>

      {/* Zone D — media hub */}
      <rect x={250} y={70} width={95} height={60} rx="10" fill="#C5C9EA" opacity="0.55" />
      <text x={298} y={97} textAnchor="middle" fontSize="9" fill={PURPLE} fontWeight="700" fontFamily="Inter,sans-serif">Media Library</text>
      <text x={298} y={109} textAnchor="middle" fontSize="7" fill={PURPLE} fontWeight="500" fontFamily="Inter,sans-serif">Zone D</text>

      {/* Café area */}
      <ellipse cx={125} cy={172} rx={30} ry={22} fill="#FFE9D0" opacity="0.65" />
      <text x={125} y={175} textAnchor="middle" fontSize="8" fill="#B45309" fontWeight="600" fontFamily="Inter,sans-serif">Café</text>

      {/* Main paths */}
      <path d="M 20 240 Q 90 200 175 228 Q 240 250 310 230" stroke="white" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.55" />
      <path d="M 20 240 Q 90 200 175 228 Q 240 250 310 230" stroke="#C8DFA0" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="none" />
      <path d="M 90 115 Q 130 150 175 228" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.55" />
      <path d="M 90 115 Q 130 150 175 228" stroke="#C8DFA0" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 175 228 Q 210 260 235 300" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.45" />
      <path d="M 175 228 Q 210 260 235 300" stroke="#C8DFA0" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 270 98 Q 230 160 175 228" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.4" />
      <path d="M 270 98 Q 230 160 175 228" stroke="#C8DFA0" strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="5 3" />

      {/* Trees scatter */}
      {[
        [40,50],[80,60],[55,180],[300,160],[320,100],[160,300],[140,360],[60,310],[310,400],[220,410],[100,420],[30,380]
      ].map(([tx,ty], i) => (
        <g key={i} transform={`translate(${tx},${ty})`} aria-hidden="true">
          <circle r="8" fill="#5A9E3C" opacity="0.5" />
          <circle r="5" fill="#6BBF42" opacity="0.75" />
        </g>
      ))}

      {/* Compass */}
      <circle cx={330} cy={440} r={16} fill="white" opacity="0.9" />
      <text x={330} y={436} textAnchor="middle" fontSize="8" fill={BLUE} fontWeight="800" fontFamily="Inter,sans-serif">N</text>
      <polygon points="330,438 327,450 330,447 333,450" fill="#D32F2F" opacity="0.9" />

      {/* Place pins */}
      {PLACES.map(p => {
        const cx = p.nx * VB_W;
        const cy = p.ny * VB_H;
        const isSelected = selectedId === p.id;
        const pinColor = p.color;
        return (
          <g
            key={p.id}
            style={{ cursor: "pointer" }}
            onClick={e => { e.stopPropagation(); onPinTap(p); }}
          >
            {/* Pulse ring when selected */}
            {isSelected && (
              <circle cx={cx} cy={cy - 14} r="22" fill={pinColor} opacity="0.18" />
            )}
            {/* Accuracy ring */}
            <circle cx={cx} cy={cy - 14} r={isSelected ? "16" : "12"} fill={pinColor} opacity={isSelected ? "0.22" : "0.14"} />
            {/* Pin body */}
            <circle cx={cx} cy={cy - 14} r={isSelected ? "11" : "8"} fill={pinColor} />
            <circle cx={cx} cy={cy - 14} r={isSelected ? "4.5" : "3"} fill="white" />
            {/* Pin tail */}
            <polygon
              points={`${cx - 5},${cy - 6} ${cx + 5},${cy - 6} ${cx},${cy}`}
              fill={pinColor}
            />
            {/* Label bubble when selected */}
            {isSelected && (
              <g>
                <rect
                  x={cx - 42} y={cy - 42} width="84" height="18"
                  rx="5" fill={BLUE} opacity="0.92"
                />
                <text
                  x={cx} y={cy - 30}
                  textAnchor="middle" fontSize="8" fill="white" fontWeight="700" fontFamily="Inter,sans-serif"
                >
                  {p.name.length > 16 ? p.name.slice(0, 16) + "…" : p.name}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* User location pin (Zone B center) */}
      <g>
        <circle cx={175} cy={228} r="18" fill={BLUE} opacity="0.12" />
        <circle cx={175} cy={228} r="11" fill={BLUE} />
        <circle cx={175} cy={228} r="5" fill={MINT} />
        <circle cx={175} cy={228} r="4" fill="white" />
      </g>
    </svg>
  );
}

/* ── Bottom sheet: place detail + CTAs ────────────────── */
function PlaceSheet({
  place,
  onClose,
  onAR,
  onEasy,
}: {
  place: Place;
  onClose: () => void;
  onAR: () => void;
  onEasy: () => void;
}) {
  return (
    <div
      className="absolute bottom-0 left-0 right-0 z-40"
      style={{
        background: "white",
        borderRadius: "20px 20px 0 0",
        boxShadow: "0 -6px 32px rgba(0,16,129,0.14)",
        paddingBottom: 16,
      }}
    >
      {/* Drag handle */}
      <div className="flex justify-center pt-3 pb-1">
        <div style={{ width: 36, height: 4, borderRadius: 2, background: "#E5E7EB" }} aria-hidden="true" />
      </div>

      <div className="px-4">
        {/* Header row */}
        <div className="flex items-start gap-3 mb-3">
          {/* Color dot / zone indicator */}
          <div
            className="shrink-0 flex items-center justify-center rounded-xl"
            style={{ width: 48, height: 48, background: `${place.color}18`, border: `1.5px solid ${place.color}40` }}
          >
            <MapPin size={22} color={place.color} aria-hidden="true" />
          </div>
          <div className="flex-1 min-w-0">
            <p style={{ fontSize: 16, fontWeight: 800, color: BLUE, margin: 0, lineHeight: 1.2, fontFamily: "Readex Pro, Inter, sans-serif" }}>
              {place.name}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span
                className="inline-block px-2 py-0.5"
                style={{ fontSize: 10, fontWeight: 600, background: `${place.color}18`, color: place.color === "#FFB300" ? "#92600A" : place.color, borderRadius: 5 }}
              >
                {place.tag}
              </span>
              <span style={{ fontSize: 11, color: "#6B7280" }}>{place.zone}</span>
            </div>
          </div>
          <button
            type="button" onClick={onClose} aria-label="Close"
            style={{ background: "#F3F4F6", border: "none", borderRadius: 7, width: 32, height: 32, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
          >
            <X size={15} color="#6B7280" />
          </button>
        </div>

        {/* Stats row */}
        <div
          className="flex items-center gap-0 mb-4 rounded-xl overflow-hidden"
          style={{ background: "#F7F8FC", border: "1px solid #E8EAF6" }}
        >
          {[
            { icon: <Clock size={13} color={BLUE} />, value: `${place.walkMin} min`, label: "Walk" },
            { icon: <Navigation size={13} color={BLUE} />, value: `${place.distKm} km`, label: "Away" },
            { icon: <Star size={13} color="#FFB300" fill="#FFB300" />, value: `${place.rating}`, label: `${(place.reviews / 1000).toFixed(1)}k rev.` },
          ].map(({ icon, value, label }, i) => (
            <div
              key={label}
              className="flex-1 flex flex-col items-center py-3"
              style={{ borderLeft: i > 0 ? "1px solid #E8EAF6" : "none" }}
            >
              <div className="flex items-center gap-1 mb-0.5">{icon}<span style={{ fontSize: 13, fontWeight: 700, color: BLUE }}>{value}</span></div>
              <span style={{ fontSize: 10, color: "#9CA3AF" }}>{label}</span>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onAR}
            aria-label={`Start AR navigation to ${place.name}`}
            className="flex-1 flex items-center justify-center gap-2"
            style={{ height: 48, background: BLUE, border: "none", borderRadius: 7, cursor: "pointer" }}
          >
            <span style={{ fontSize: 18 }} aria-hidden="true">🥽</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: "white", fontFamily: "Readex Pro, Inter, sans-serif" }}>AR Navigate</span>
          </button>
          <button
            type="button"
            onClick={onEasy}
            aria-label={`Easy route to ${place.name}`}
            className="flex items-center justify-center gap-2 px-4"
            style={{ height: 48, background: MINT, border: "none", borderRadius: 7, cursor: "pointer" }}
          >
            <Navigation size={16} color={BLUE} aria-hidden="true" />
            <span style={{ fontSize: 13, fontWeight: 700, color: BLUE }}>Easy Route</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Main MapScreen ─────────────────────────────────────── */
export function MapScreen() {
  const navigate = useNavigate();

  /* Map pan/zoom state */
  const [offset, setOffset]   = useState({ x: 0, y: 0 });
  const [scale, setScale]     = useState(1);
  const [dragging, setDragging] = useState(false);
  const lastPos = useRef({ x: 0, y: 0 });

  /* Place selection */
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  /* Category filter */
  const [activeCat, setActiveCat] = useState<string | null>(null);

  /* Search */
  const [searchOpen, setSearchOpen] = useState(false);

  /* ── Pan clamp ── */
  const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
  const maxPan = (s: number) => ({ x: 140 * s, y: 200 * s });

  /* ── Mouse handlers ── */
  const onMouseDown = useCallback((e: React.MouseEvent) => {
    setDragging(true);
    lastPos.current = { x: e.clientX, y: e.clientY };
    e.preventDefault();
  }, []);
  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!dragging) return;
    const dx = e.clientX - lastPos.current.x;
    const dy = e.clientY - lastPos.current.y;
    lastPos.current = { x: e.clientX, y: e.clientY };
    setOffset(p => {
      const { x: mx, y: my } = maxPan(scale);
      return { x: clamp(p.x + dx, -mx, mx), y: clamp(p.y + dy, -my, my) };
    });
  }, [dragging, scale]);
  const onMouseUp = useCallback(() => setDragging(false), []);

  /* ── Touch handlers ── */
  const onTouchStart = useCallback((e: React.TouchEvent) => {
    const t = e.touches[0];
    lastPos.current = { x: t.clientX, y: t.clientY };
    setDragging(true);
  }, []);
  const onTouchMove = useCallback((e: React.TouchEvent) => {
    if (!dragging) return;
    e.preventDefault();
    const t = e.touches[0];
    const dx = t.clientX - lastPos.current.x;
    const dy = t.clientY - lastPos.current.y;
    lastPos.current = { x: t.clientX, y: t.clientY };
    setOffset(p => {
      const { x: mx, y: my } = maxPan(scale);
      return { x: clamp(p.x + dx, -mx, mx), y: clamp(p.y + dy, -my, my) };
    });
  }, [dragging, scale]);
  const onTouchEnd = useCallback(() => setDragging(false), []);

  /* ── Zoom ── */
  const zoomIn  = () => setScale(s => clamp(+(s + 0.35).toFixed(2), 0.7, 3));
  const zoomOut = () => setScale(s => clamp(+(s - 0.35).toFixed(2), 0.7, 3));
  const recenter = () => { setOffset({ x: 0, y: 0 }); setScale(1); };

  /* ── Navigate to journey ── */
  const goJourney = (placeId: string, mode: "ar" | "easy") => {
    navigate("/journey", { state: { placeKey: placeId, startMode: mode } });
  };

  /* ── Visible places (filtered) ── */
  const visiblePlaces = activeCat
    ? PLACES.filter(p => p.category === activeCat)
    : PLACES;

  const categories = Array.from(new Set(PLACES.map(p => p.category)));

  return (
    <div className="flex flex-col h-full" style={{ background: "#0A0F2E", fontFamily: "Inter, sans-serif", position: "relative" }}>

      {/* ── Header ─────────────────────────────── */}
      <div
        className="shrink-0 px-4 pt-3 pb-2"
        style={{ background: BLUE, position: "relative", zIndex: 30 }}
      >
        {/* Title row */}
        <div className="flex items-center justify-between mb-2">
          <div>
            <p style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", margin: 0, fontWeight: 500 }}>Smart Park</p>
            <h1 style={{ fontSize: 20, fontWeight: 800, color: "white", margin: 0, fontFamily: "Readex Pro, Inter, sans-serif" }}>Park Map</h1>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(o => !o)}
              aria-label="Search places"
              style={{ width: 38, height: 38, background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.20)", borderRadius: 7, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <Search size={16} color="white" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Map layers"
              style={{ width: 38, height: 38, background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.20)", borderRadius: 7, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <Layers size={16} color="white" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div
            className="flex items-center gap-2 px-3 mb-2"
            style={{ height: 38, background: "rgba(255,255,255,0.12)", borderRadius: 7, border: "1px solid rgba(255,255,255,0.20)" }}
          >
            <Search size={13} color="rgba(255,255,255,0.55)" aria-hidden="true" />
            <input
              autoFocus
              placeholder="Search places, zones…"
              aria-label="Search places"
              style={{ flex: 1, background: "none", border: "none", outline: "none", fontSize: 13, color: "white", fontFamily: "Inter, sans-serif" }}
            />
          </div>
        )}

        {/* Category chips */}
        <div className="flex gap-2 no-scrollbar" style={{ overflowX: "auto", paddingBottom: 2 }} role="list" aria-label="Category filters">
          {categories.map(cat => {
            const active = activeCat === cat;
            const col = CAT_COLORS[cat] ?? MINT;
            return (
              <button
                key={cat}
                role="listitem"
                type="button"
                onClick={() => setActiveCat(active ? null : cat)}
                aria-pressed={active}
                aria-label={`Filter by ${cat}`}
                className="shrink-0 flex items-center gap-1.5 transition-all"
                style={{
                  height: 28,
                  padding: "0 10px",
                  borderRadius: 7,
                  background: active ? col : "rgba(255,255,255,0.10)",
                  border: active ? "none" : "1px solid rgba(255,255,255,0.15)",
                  cursor: "pointer",
                }}
              >
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: active ? (cat === "Trail" || cat === "Events" ? BLUE : BLUE) : col, flexShrink: 0 }} aria-hidden="true" />
                <span style={{ fontSize: 11, fontWeight: 600, color: active ? BLUE : "white" }}>{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Map area ───────────────────────────── */}
      <div
        className="flex-1 relative overflow-hidden select-none"
        style={{ cursor: dragging ? "grabbing" : "grab", touchAction: "none" }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onClick={() => setSelectedPlace(null)}
        role="application"
        aria-label="Draggable park map. Tap pins to see place details."
      >
        {/* Transformed map layer */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
            transformOrigin: "center center",
            transition: dragging ? "none" : "transform 0.18s ease",
            willChange: "transform",
          }}
        >
          <ParkMapSVG
            onPinTap={p => {
              // Only show if in active category or no filter
              if (!activeCat || p.category === activeCat) setSelectedPlace(p);
            }}
            selectedId={selectedPlace?.id ?? null}
          />
        </div>

        {/* ── Zoom controls (fixed to map viewport) ── */}
        <div
          className="absolute flex flex-col gap-1.5"
          style={{ right: 14, top: "50%", transform: "translateY(-50%)", zIndex: 20 }}
          aria-hidden="true"
        >
          {[
            { label: "Zoom in",   icon: <Plus size={15} color={BLUE} />,           fn: zoomIn },
            { label: "Zoom out",  icon: <Minus size={15} color={BLUE} />,          fn: zoomOut },
            { label: "Recenter",  icon: <LocateFixed size={13} color={BLUE} />,    fn: recenter },
          ].map(({ label, icon, fn }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={fn}
              style={{ width: 36, height: 36, background: "white", borderRadius: 7, border: "1px solid #E8EAF6", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,16,129,0.12)" }}
              onMouseDown={e => e.stopPropagation()}
            >
              {icon}
            </button>
          ))}
        </div>

        {/* ── Drag hint ── */}
        <div
          className="absolute left-3 bottom-3 pointer-events-none"
          style={{ zIndex: 10 }}
          aria-hidden="true"
        >
          <div
            style={{ background: "rgba(0,16,129,0.75)", borderRadius: 7, padding: "4px 10px", backdropFilter: "blur(8px)" }}
          >
            <span style={{ fontSize: 10, color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>Drag to explore • Tap pins</span>
          </div>
        </div>

        {/* ── Place count badge ── */}
        <div
          className="absolute top-3 left-3 pointer-events-none"
          style={{ zIndex: 10 }}
          aria-hidden="true"
        >
          <div style={{ background: "white", borderRadius: 7, padding: "4px 10px", boxShadow: "0 2px 8px rgba(0,16,129,0.10)", border: "1px solid #E8EAF6" }}>
            <span style={{ fontSize: 11, color: BLUE, fontWeight: 700 }}>{visiblePlaces.length} Places</span>
          </div>
        </div>
      </div>

      {/* ── Place list strip (horizontal) ─────── */}
      {!selectedPlace && (
        <div
          className="shrink-0"
          style={{ background: "white", borderTop: "1px solid #E8EAF6", paddingTop: 10, paddingBottom: 10 }}
        >
          <div
            className="flex gap-3 no-scrollbar"
            style={{ overflowX: "auto", paddingLeft: 16, paddingRight: 16 }}
            role="list"
            aria-label="Places in park"
          >
            {visiblePlaces.map(p => (
              <button
                key={p.id}
                role="listitem"
                type="button"
                onClick={() => setSelectedPlace(p)}
                aria-label={`${p.name}, ${p.tag}`}
                className="shrink-0 flex flex-col items-start"
                style={{
                  width: 130,
                  padding: "10px 12px",
                  background: "#F7F8FC",
                  borderRadius: 12,
                  border: "1.5px solid #E8EAF6",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: p.color }} aria-hidden="true" />
                  <span style={{ fontSize: 10, fontWeight: 600, color: "#6B7280" }}>{p.zone}</span>
                </div>
                <p style={{ fontSize: 12, fontWeight: 700, color: BLUE, margin: "0 0 4px", lineHeight: 1.3 }}>{p.name}</p>
                <div className="flex items-center gap-1">
                  <Clock size={10} color="#9CA3AF" aria-hidden="true" />
                  <span style={{ fontSize: 10, color: "#9CA3AF" }}>{p.walkMin} min walk</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Bottom sheet for selected place ───── */}
      {selectedPlace && (
        <PlaceSheet
          place={selectedPlace}
          onClose={() => setSelectedPlace(null)}
          onAR={()   => goJourney(selectedPlace.id, "ar")}
          onEasy={()  => goJourney(selectedPlace.id, "easy")}
        />
      )}
    </div>
  );
}
