/**
 * PlaceJourneyScreen — Smart Park EDS
 *
 * 4-step journey flow:
 *  Step 1 — Route overview   : aerial park photo + SVG route overlay + walk stats + Start CTA
 *  Step 2 — Map explore      : interactive SVG map + category chips + bottom sheet
 *  Step 3 — AR Preview       : real first-person park photo + AR direction overlay
 *  Step 4 — Place detail     : "A gift is nearby" + full-photo card
 *
 * Entry: navigate("/journey", { state: { placeKey, startMode? } })
 *   startMode: "ar" | "easy" — if provided, skip directly to that step
 */

import { useState, useRef, useCallback, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import {
  ChevronLeft, ChevronRight, ChevronUp,
  MapPin, Clock, Navigation, Search,
  Star, Share2, Bookmark, Coffee,
  UtensilsCrossed, Zap, ArrowRight, X,
  Plus, Minus, LocateFixed, Volume2, VolumeX,
} from "lucide-react";

/* ── Figma-imported images ──────────────────────────────── */
import imgCardLg from "figma:asset/e95768255aa2a08f1218b1d2fe294a4435c3d38a.png";
import imgCardMd from "figma:asset/db0780958acd1ef153f4e2cacf5644686c35c3bb.png";
import imgCardSm from "figma:asset/5200a7186107b2c70e2d525f04f0b701e058c326.png";

/* ── Real Unsplash photos ──��────────────────────────────── */
// Aerial park overview (map/route background)
const IMG_AERIAL    = "https://images.unsplash.com/photo-1770611142918-91aa90dc21b1?w=800&q=80";
// AR View 1 — first-person walking path in park (generic AR camera feed)
const IMG_AR_WALK   = "https://images.unsplash.com/photo-1767058752359-97a6159d68d5?w=800&q=80";
// AR View 2 — person POV walking through urban park
const IMG_AR_URBAN  = "https://images.unsplash.com/photo-1646553303957-c1ec32f932e7?w=800&q=80";
// Place-specific destination photos
const IMG_BOTANICAL = "https://images.unsplash.com/photo-1632037892604-81308bebba3d?w=800&q=80";
const IMG_LIBRARY   = "https://images.unsplash.com/photo-1717349737350-03d9d0572b93?w=800&q=80";
const IMG_ROSE      = "https://images.unsplash.com/photo-1713383657859-e16a94de7bbd?w=800&q=80";

/* ── EDS Tokens ─────────────────────────────────────────── */
const BLUE   = "#001081";
const MINT   = "#1FED93";
const PURPLE = "#525DC1";
const GLASS  = "rgba(0,8,60,0.78)";
const GLASS_L = "rgba(255,255,255,0.14)";

/* ── Place data ─────────────────────────────────────────── */
interface PlaceData {
  name: string;
  zone: string;
  walkMin: number;
  distKm: string;
  reviews: number;
  rating: number;
  tag: string;
  thumbImg: string;    // hero card image
  destImg: string;     // destination photo (step 4)
  arImg: string;       // AR camera feed (step 3)
  routeColor: string;
}

const PLACES: Record<string, PlaceData> = {
  "riyadh-garden": {
    name: "Riyadh Garden Oasis", zone: "Zone A", walkMin: 10, distKm: "1.2",
    reviews: 1040, rating: 4.5, tag: "Open Now",
    thumbImg: imgCardLg, destImg: IMG_ROSE, arImg: IMG_AR_WALK,
    routeColor: MINT,
  },
  "media-library": {
    name: "Media Library",       zone: "Zone D", walkMin: 7,  distKm: "0.8",
    reviews: 540,  rating: 4.3, tag: "Closes 6 PM",
    thumbImg: imgCardMd, destImg: IMG_LIBRARY, arImg: IMG_AR_URBAN,
    routeColor: PURPLE,
  },
  "botanical-trail": {
    name: "Botanical Trail",     zone: "Zone B", walkMin: 4,  distKm: "0.4",
    reviews: 876,  rating: 4.7, tag: "You're here",
    thumbImg: imgCardSm, destImg: IMG_BOTANICAL, arImg: IMG_AR_WALK,
    routeColor: "#FFB300",
  },
  "events-plaza": {
    name: "Events Plaza",        zone: "Zone C", walkMin: 12, distKm: "1.5",
    reviews: 320,  rating: 4.2, tag: "Open · Event today",
    thumbImg: imgCardLg, destImg: IMG_AERIAL, arImg: IMG_AR_URBAN,
    routeColor: "#F44336",
  },
  "cafe-central": {
    name: "Central Café",        zone: "Zone A", walkMin: 3,  distKm: "0.3",
    reviews: 218,  rating: 4.6, tag: "Open Now",
    thumbImg: imgCardSm, destImg: IMG_ROSE, arImg: IMG_AR_WALK,
    routeColor: "#FF7F50",
  },
};

/* ── Category chips (Step 2) ───────────────────────────── */
const CATS = [
  { id: "restaurant", label: "Restaurant", icon: UtensilsCrossed },
  { id: "coffee",     label: "Coffee",     icon: Coffee },
  { id: "activities", label: "Activities", icon: Zap },
];

/* ── Shared bottom tab bar ──────────────────────────────── */
function BottomTabs() {
  const navigate = useNavigate();
  return (
    <div
      className="flex items-center justify-around px-4"
      style={{
        background: GLASS, backdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(255,255,255,0.10)",
        height: 54, flexShrink: 0,
      }}
    >
      {[
        { label: "Route",   step: "route" },
        { label: "Map",     step: "map"   },
        { label: "AR View", step: "ar"    },
        { label: "Details", step: "detail" },
      ].map(t => (
        <button
          key={t.label}
          type="button"
          aria-label={t.label}
          className="flex flex-col items-center gap-0.5"
          style={{ flex: 1, background: "none", border: "none", cursor: "pointer", minHeight: 44, justifyContent: "center" }}
        >
          <span style={{ fontSize: 11, fontWeight: 500, color: "rgba(255,255,255,0.50)", fontFamily: "Inter, sans-serif" }}>{t.label}</span>
        </button>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   STEP 1 — Route Overview
   Real aerial park photo background + SVG route overlay
═══════════════════════════════════════════════════════════ */
function StepRoute({
  place,
  onNext,
  onBack,
  mode,
}: {
  place: PlaceData;
  onNext: () => void;
  onBack: () => void;
  mode: "ar" | "easy" | null;
}) {
  return (
    <div className="flex flex-col h-full" style={{ background: "#0A0F2E", fontFamily: "Inter, sans-serif" }}>

      {/* Location header */}
      <div className="shrink-0 px-4 pt-4 pb-3" style={{ background: "rgba(0,4,40,0.94)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="flex items-center gap-3 mb-3">
          <button
            type="button" onClick={onBack} aria-label="Go back"
            style={{ width: 36, height: 36, background: GLASS_L, border: "1px solid rgba(255,255,255,0.15)", borderRadius: 7, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <ChevronLeft size={18} color="white" />
          </button>
          <div className="flex-1 min-w-0">
            <p style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", margin: 0 }}>Navigating to</p>
            <div className="flex items-center gap-1.5">
              <MapPin size={12} color={MINT} aria-hidden="true" />
              <p style={{ fontSize: 15, fontWeight: 700, color: "white", margin: 0 }}>{place.name}</p>
            </div>
          </div>
          <button type="button" aria-label="Bookmark" style={{ width: 36, height: 36, background: GLASS_L, border: "1px solid rgba(255,255,255,0.15)", borderRadius: 7, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Bookmark size={15} color="white" />
          </button>
        </div>

        {/* Travel mode pills */}
        <div className="flex gap-2">
          {[
            { icon: "🚶", label: "Walk",   val: `${place.walkMin} min`, active: true  },
            { icon: "🛺", label: "Buggy",  val: "4 min",   active: false },
            { icon: "🚗", label: "Drive",  val: "2 min",   active: false },
          ].map(({ icon, label, val, active }) => (
            <div
              key={label}
              className="flex items-center gap-1.5 px-3 py-1.5"
              style={{ background: active ? "rgba(31,237,147,0.16)" : GLASS_L, borderRadius: 7, border: active ? `1px solid rgba(31,237,147,0.4)` : "1px solid rgba(255,255,255,0.12)", flexShrink: 0 }}
            >
              <span style={{ fontSize: 13 }} aria-hidden="true">{icon}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: active ? MINT : "white" }}>{val}</span>
              <span style={{ fontSize: 10, color: "rgba(255,255,255,0.45)" }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Map / photo area ── */}
      <div className="flex-1 relative">
        {/* Real aerial park photo */}
        <img
          src={IMG_AERIAL}
          alt="Aerial park overview map"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "brightness(0.62) saturate(1.0)" }}
        />
        {/* Tint */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,8,50,0.20) 0%, rgba(0,8,50,0.08) 50%, rgba(0,8,50,0.40) 100%)" }} aria-hidden="true" />

        {/* SVG route overlay */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 320 300"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {/* Glow */}
          <path d="M68 278 C85 235 115 210 148 185 S200 130 228 58" stroke={place.routeColor} strokeWidth="7" strokeLinecap="round" opacity="0.22" />
          {/* Route line */}
          <path d="M68 278 C85 235 115 210 148 185 S200 130 228 58"
            stroke={place.routeColor} strokeWidth="3" strokeLinecap="round" strokeDasharray="8 5" />
          {/* Walk-step dots */}
          {[[100,242],[140,200],[178,162],[210,108]].map(([x,y],i) => (
            <circle key={i} cx={x} cy={y} r="3.5" fill={place.routeColor} opacity="0.7" />
          ))}
          {/* Start */}
          <circle cx="68" cy="278" r="7"  fill={BLUE} />
          <circle cx="68" cy="278" r="11" fill={BLUE} opacity="0.28" />
          {/* Destination */}
          <circle cx="228" cy="58" r="9"  fill={place.routeColor} />
          <circle cx="228" cy="58" r="15" fill={place.routeColor} opacity="0.20" />
          {/* User dot */}
          <circle cx="148" cy="185" r="9" fill="white" />
          <circle cx="148" cy="185" r="5" fill={BLUE} />
          <circle cx="148" cy="185" r="14" fill={BLUE} opacity="0.16" />
        </svg>

        {/* Mode badge */}
        {mode && (
          <div
            className="absolute flex items-center gap-1.5 px-3 py-1.5"
            style={{ top: 14, left: 14, background: GLASS, borderRadius: 7, backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.12)" }}
          >
            <span style={{ fontSize: 14 }} aria-hidden="true">{mode === "ar" ? "🥽" : "🗺️"}</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: MINT }}>{mode === "ar" ? "AR Mode" : "Easy Mode"}</span>
          </div>
        )}

        {/* Zone badge */}
        <div
          className="absolute flex items-center gap-1.5 px-3 py-1.5"
          style={{ top: 14, right: 14, background: GLASS, borderRadius: 7, backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.12)" }}
        >
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: place.routeColor }} aria-hidden="true" />
          <span style={{ fontSize: 11, fontWeight: 600, color: "white" }}>{place.zone}</span>
        </div>

        {/* Destination preview thumbnail */}
        <div
          className="absolute overflow-hidden"
          style={{ bottom: 80, right: 16, width: 72, height: 72, borderRadius: 7, border: "2.5px solid white", boxShadow: "0 4px 16px rgba(0,0,0,0.35)" }}
          aria-hidden="true"
        >
          <img src={place.destImg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.12)" }} />
          <div className="absolute bottom-1 left-1 right-1 flex justify-center">
            <span style={{ fontSize: 8, color: "white", fontWeight: 600, background: "rgba(0,0,0,0.5)", borderRadius: 4, padding: "1px 4px" }}>Dest.</span>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="shrink-0 px-4 pt-3 pb-3" style={{ background: GLASS, backdropFilter: "blur(20px)", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="flex items-center gap-2 mb-3">
          <span style={{ fontSize: 12 }} aria-hidden="true">🚶</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: "white" }}>{place.walkMin} min</span>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>·</span>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.55)" }}>{place.distKm} km · approx 550 steps</span>
          <button
            type="button" aria-label="Close route" onClick={onBack}
            style={{ marginLeft: "auto", background: GLASS_L, border: "none", borderRadius: 7, width: 28, height: 28, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <X size={14} color="rgba(255,255,255,0.6)" />
          </button>
        </div>
        <div className="flex gap-2">
          <button
            type="button" onClick={onNext}
            aria-label={`Start navigation to ${place.name}`}
            className="flex-1 flex items-center justify-center gap-2"
            style={{ height: 52, background: MINT, border: "none", borderRadius: 7, cursor: "pointer" }}
          >
            <Navigation size={17} color={BLUE} aria-hidden="true" />
            <span style={{ fontSize: 14, fontWeight: 700, color: BLUE, fontFamily: "Readex Pro, Inter, sans-serif" }}>Start Navigation</span>
          </button>
          <button
            type="button"
            aria-label="Easy mode"
            className="flex items-center justify-center gap-1.5 px-3"
            style={{ height: 52, background: GLASS_L, border: "1px solid rgba(255,255,255,0.15)", borderRadius: 7, cursor: "pointer" }}
          >
            <span style={{ fontSize: 14 }} aria-hidden="true">🛺</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: "white" }}>Easy</span>
          </button>
        </div>
      </div>

      <BottomTabs />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   STEP 2 — Map Explore (interactive mini-map)
═══════════════════════════════════════════════════════════ */
function StepMap({ place, onNext, onBack }: { place: PlaceData; onNext: () => void; onBack: () => void }) {
  const [activeCat, setActiveCat] = useState<string | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1.0);
  const [dragging, setDragging] = useState(false);
  const lastPos = useRef({ x: 0, y: 0 });

  const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
  const onMouseDown = (e: React.MouseEvent) => { setDragging(true); lastPos.current = { x: e.clientX, y: e.clientY }; e.preventDefault(); };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!dragging) return;
    const dx = e.clientX - lastPos.current.x; const dy = e.clientY - lastPos.current.y;
    lastPos.current = { x: e.clientX, y: e.clientY };
    setOffset(p => ({ x: clamp(p.x + dx, -120 * scale, 120 * scale), y: clamp(p.y + dy, -100 * scale, 100 * scale) }));
  };
  const onMouseUp = () => setDragging(false);
  const onTouchStart = (e: React.TouchEvent) => { const t = e.touches[0]; lastPos.current = { x: t.clientX, y: t.clientY }; setDragging(true); };
  const onTouchMove = (e: React.TouchEvent) => {
    if (!dragging) return; e.preventDefault();
    const t = e.touches[0];
    const dx = t.clientX - lastPos.current.x; const dy = t.clientY - lastPos.current.y;
    lastPos.current = { x: t.clientX, y: t.clientY };
    setOffset(p => ({ x: clamp(p.x + dx, -120 * scale, 120 * scale), y: clamp(p.y + dy, -100 * scale, 100 * scale) }));
  };
  const onTouchEnd = () => setDragging(false);

  return (
    <div className="flex flex-col h-full" style={{ background: "#0A0F2E", fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <div className="shrink-0 px-4 pt-4 pb-3" style={{ background: "rgba(0,4,40,0.95)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="flex items-center gap-2 mb-3">
          <button type="button" onClick={onBack} aria-label="Go back"
            style={{ width: 36, height: 36, background: GLASS_L, border: "1px solid rgba(255,255,255,0.15)", borderRadius: 7, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ChevronLeft size={18} color="white" />
          </button>
          <div className="flex-1 flex items-center gap-2 px-3"
            style={{ height: 40, background: GLASS_L, borderRadius: 7, border: "1px solid rgba(255,255,255,0.14)" }}>
            <Search size={14} color={MINT} aria-hidden="true" />
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.45)" }}>Search in {place.zone}</span>
          </div>
        </div>
        <div className="flex gap-2 no-scrollbar" style={{ overflowX: "auto" }} role="list" aria-label="Filter categories">
          {CATS.map(({ id, label, icon: Icon }) => {
            const active = activeCat === id;
            return (
              <button key={id} role="listitem" type="button" onClick={() => setActiveCat(active ? null : id)}
                aria-pressed={active}
                className="shrink-0 flex items-center gap-1.5"
                style={{ height: 30, padding: "0 12px", borderRadius: 7, background: active ? MINT : GLASS_L, border: active ? "none" : "1px solid rgba(255,255,255,0.14)", cursor: "pointer" }}>
                <Icon size={11} color={active ? BLUE : "rgba(255,255,255,0.7)"} aria-hidden="true" />
                <span style={{ fontSize: 12, fontWeight: 600, color: active ? BLUE : "rgba(255,255,255,0.85)" }}>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Draggable map */}
      <div
        className="flex-1 relative overflow-hidden select-none"
        style={{ cursor: dragging ? "grabbing" : "grab", touchAction: "none" }}
        onMouseDown={onMouseDown} onMouseMove={onMouseMove} onMouseUp={onMouseUp} onMouseLeave={onMouseUp}
        onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}
        role="application" aria-label="Draggable park map"
      >
        {/* Real aerial photo panned/zoomed */}
        <div
          style={{
            position: "absolute", inset: 0,
            transform: `translate(${offset.x}px,${offset.y}px) scale(${scale})`,
            transformOrigin: "center center",
            transition: dragging ? "none" : "transform 0.15s ease",
            willChange: "transform",
          }}
        >
          <img
            src={IMG_AERIAL}
            alt="Park map"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ filter: "brightness(0.60) saturate(1.05)" }}
          />
          {/* SVG pins */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 320 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            {/* User */}
            <circle cx="160" cy="130" r="12" fill={BLUE} opacity="0.2" />
            <circle cx="160" cy="130" r="7" fill={BLUE} />
            <circle cx="160" cy="130" r="3.5" fill={MINT} />
            {/* Destination */}
            <circle cx="240" cy="60"  r="10" fill={place.routeColor} opacity="0.3" />
            <circle cx="240" cy="60"  r="7"  fill={place.routeColor} />
            <circle cx="240" cy="60"  r="3"  fill="white" />
            {/* POI dots */}
            {[[70,90],[110,170],[200,150]].map(([cx,cy],i) => (
              <circle key={i} cx={cx} cy={cy} r="5" fill={PURPLE} opacity="0.75" />
            ))}
            {/* Route */}
            <path d="M 160 130 Q 195 100 240 60" stroke={place.routeColor} strokeWidth="2" fill="none" strokeDasharray="5 3" />
          </svg>
        </div>

        {/* Zoom controls */}
        <div className="absolute flex flex-col gap-1.5" style={{ right: 12, top: "50%", transform: "translateY(-50%)", zIndex: 10 }} aria-hidden="true">
          <button onClick={() => setScale(s => clamp(+(s+0.35).toFixed(2),0.6,3))} type="button" style={{ width: 34, height: 34, background: "white", borderRadius: 7, border: "1px solid #E8EAF6", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,16,129,0.12)" }} onMouseDown={e => e.stopPropagation()}>
            <Plus size={14} color={BLUE} />
          </button>
          <button onClick={() => setScale(s => clamp(+(s-0.35).toFixed(2),0.6,3))} type="button" style={{ width: 34, height: 34, background: "white", borderRadius: 7, border: "1px solid #E8EAF6", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,16,129,0.12)" }} onMouseDown={e => e.stopPropagation()}>
            <Minus size={14} color={BLUE} />
          </button>
          <button onClick={() => { setOffset({ x:0,y:0 }); setScale(1); }} type="button" style={{ width: 34, height: 34, background: "white", borderRadius: 7, border: "1px solid #E8EAF6", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,16,129,0.12)" }} onMouseDown={e => e.stopPropagation()}>
            <LocateFixed size={13} color={BLUE} />
          </button>
        </div>

        {/* Hint */}
        <div className="absolute bottom-3 left-3 pointer-events-none" style={{ zIndex: 10 }}>
          <div style={{ background: GLASS, borderRadius: 7, padding: "3px 10px", backdropFilter: "blur(8px)" }}>
            <span style={{ fontSize: 10, color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>Drag to explore map</span>
          </div>
        </div>
      </div>

      {/* Bottom sheet */}
      <div className="shrink-0 px-4 pt-3 pb-3" style={{ background: GLASS, backdropFilter: "blur(20px)", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="flex items-center gap-3 mb-3">
          <div className="flex-1">
            <p style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", margin: 0, textTransform: "uppercase", letterSpacing: "0.6px" }}>{place.zone}</p>
            <p style={{ fontSize: 16, fontWeight: 700, color: "white", margin: "2px 0 0", fontFamily: "Readex Pro, Inter, sans-serif" }}>{place.name}</p>
          </div>
          <div className="flex items-center gap-1">
            <Star size={12} color="#FFB300" fill="#FFB300" aria-hidden="true" />
            <span style={{ fontSize: 12, fontWeight: 700, color: "white" }}>{place.rating}</span>
          </div>
        </div>
        <button
          type="button" onClick={onNext}
          className="w-full flex items-center justify-center gap-2"
          style={{ height: 48, background: MINT, border: "none", borderRadius: 7, cursor: "pointer" }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: BLUE, fontFamily: "Readex Pro, Inter, sans-serif" }}>Preview in AR</span>
          <ArrowRight size={16} color={BLUE} aria-hidden="true" />
        </button>
      </div>

      <BottomTabs />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   STEP 3 — AR Camera Preview
   Real first-person park photo + live AR overlay UI
═══════════════════════════════════════════════════════════ */
function StepAR({ place, onNext, onBack }: { place: PlaceData; onNext: () => void; onBack: () => void }) {
  const [muted, setMuted] = useState(false);
  // Animate the distance counter ticking down slowly
  const [dist, setDist] = useState(parseFloat(place.distKm));
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setDist(d => +(d - 0.01 > 0 ? d - 0.01 : d).toFixed(2));
    }, 1200);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  return (
    <div className="flex flex-col h-full relative" style={{ fontFamily: "Inter, sans-serif", background: "#000" }}>

      {/* ── Camera feed — real first-person park photo ── */}
      <img
        src={place.arImg}
        alt={`AR camera view towards ${place.name}`}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: "brightness(0.88) saturate(1.08)" }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.42) 0%, transparent 30%, transparent 60%, rgba(0,8,50,0.65) 100%)" }} aria-hidden="true" />

      {/* ── AR grid scanlines ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {[0.25, 0.5, 0.75].map(f => (
          <div key={f} style={{ position: "absolute", left: 0, right: 0, top: `${f * 100}%`, height: 1, background: "rgba(31,237,147,0.10)" }} />
        ))}
        {[0.25, 0.5, 0.75].map(f => (
          <div key={f} style={{ position: "absolute", top: 0, bottom: 0, left: `${f * 100}%`, width: 1, background: "rgba(31,237,147,0.10)" }} />
        ))}
        {/* Corner brackets */}
        {[
          { top: 60, left: 30 }, { top: 60, right: 30 },
          { bottom: 200, left: 30 }, { bottom: 200, right: 30 },
        ].map((style, i) => (
          <div key={i} style={{ position: "absolute", width: 28, height: 28, ...style }}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path
                d={i === 0 ? "M2 14 L2 2 L14 2" : i === 1 ? "M14 2 L26 2 L26 14" : i === 2 ? "M2 14 L2 26 L14 26" : "M14 26 L26 26 L26 14"}
                stroke={MINT} strokeWidth="2" strokeLinecap="round"
              />
            </svg>
          </div>
        ))}
      </div>

      {/* ── AR target reticle ── */}
      <div
        className="absolute pointer-events-none"
        style={{ top: "35%", left: "50%", transform: "translateX(-50%)" }}
        aria-hidden="true"
      >
        {/* Pulsing ring */}
        <div style={{
          width: 80, height: 80, borderRadius: "50%",
          border: `2px solid ${MINT}`,
          position: "absolute",
          top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          opacity: 0.5,
          animation: "arPulse 2s infinite",
        }} />
        <div style={{
          width: 48, height: 48, borderRadius: "50%",
          border: `2px solid ${MINT}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          background: "rgba(31,237,147,0.12)",
        }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: MINT }} />
        </div>
        {/* Place label */}
        <div
          className="absolute flex items-center gap-2 px-3 py-1.5"
          style={{ top: "calc(100% + 10px)", left: "50%", transform: "translateX(-50%)", background: GLASS, borderRadius: 8, backdropFilter: "blur(12px)", border: `1px solid ${MINT}40`, whiteSpace: "nowrap" }}
        >
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: MINT }} aria-hidden="true" />
          <span style={{ fontSize: 12, fontWeight: 700, color: "white" }}>{place.name}</span>
          <span style={{ fontSize: 11, color: MINT, fontWeight: 600 }}>{dist.toFixed(2)} km</span>
        </div>
      </div>

      {/* ── Direction arrows ── */}
      <div
        className="absolute pointer-events-none flex items-center"
        style={{ top: "52%", left: "50%", transform: "translateX(-50%)" }}
        aria-label={`Proceed towards ${place.name}`}
        role="img"
      >
        {[0, 1, 2].map(i => (
          <ChevronRight
            key={i}
            size={i === 1 ? 52 : 38}
            color={MINT}
            style={{ opacity: i === 1 ? 1 : 0.45, marginLeft: i > 0 ? -10 : 0 }}
            aria-hidden="true"
          />
        ))}
      </div>

      {/* ── Top bar ── */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-4 pb-2 shrink-0">
        <button
          type="button" onClick={onBack} aria-label="Go back"
          style={{ width: 36, height: 36, background: GLASS, border: "1px solid rgba(255,255,255,0.15)", borderRadius: 7, cursor: "pointer", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <ChevronLeft size={18} color="white" />
        </button>
        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-2 px-3 py-1.5"
            style={{ background: GLASS, borderRadius: 7, border: `1px solid ${MINT}40`, backdropFilter: "blur(12px)" }}
          >
            <span style={{ fontSize: 15 }} aria-hidden="true">🥽</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: MINT }}>AR Live</span>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#FF4444" }} aria-hidden="true" />
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMuted(m => !m)}
          aria-label={muted ? "Unmute navigation" : "Mute navigation"}
          style={{ width: 36, height: 36, background: GLASS, border: "1px solid rgba(255,255,255,0.15)", borderRadius: 7, cursor: "pointer", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {muted ? <VolumeX size={16} color="rgba(255,255,255,0.5)" /> : <Volume2 size={16} color="white" />}
        </button>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* ── Bottom stats + CTA ── */}
      <div className="relative z-10 shrink-0">
        <div
          className="mx-4 mb-3 flex items-center gap-0 overflow-hidden"
          style={{ background: GLASS, borderRadius: 7, backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.10)" }}
        >
          {[
            { value: dist.toFixed(2), unit: "km",  label: "Remaining" },
            { value: `${place.walkMin}`,  unit: "min", label: "Est. walk" },
            { value: `${place.reviews.toLocaleString()}`, unit: "", label: "Reviews" },
          ].map(({ value, unit, label }, i) => (
            <div key={label} className="flex flex-col items-center py-3 flex-1" style={{ borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.10)" : "none" }}>
              <div className="flex items-end gap-0.5">
                <span style={{ fontSize: 19, fontWeight: 800, color: "white", lineHeight: 1 }}>{value}</span>
                {unit && <span style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginBottom: 2 }}>{unit}</span>}
              </div>
              <span style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>{label}</span>
            </div>
          ))}
        </div>

        <div className="px-4 pb-3">
          <button
            type="button" onClick={onNext}
            aria-label={`View ${place.name} full details`}
            className="w-full flex items-center justify-center gap-2"
            style={{ height: 50, background: MINT, border: "none", borderRadius: 7, cursor: "pointer" }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: BLUE, fontFamily: "Readex Pro, Inter, sans-serif" }}>I'm here · View Place</span>
            <ChevronUp size={16} color={BLUE} aria-hidden="true" />
          </button>
        </div>

        <BottomTabs />
      </div>

      {/* AR pulse animation */}
      <style>{`
        @keyframes arPulse {
          0%, 100% { transform: translate(-50%,-50%) scale(1); opacity: 0.5; }
          50% { transform: translate(-50%,-50%) scale(1.4); opacity: 0.2; }
        }
      `}</style>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   STEP 4 — Place Detail
   Real destination photo + gift banner + action card
═══════════════════════════════════════════════════════════ */
function StepDetail({
  place,
  onBack,
  onStartRoute,
}: {
  place: PlaceData;
  onBack: () => void;
  onStartRoute: () => void;
}) {
  return (
    <div className="flex flex-col h-full relative" style={{ fontFamily: "Inter, sans-serif", background: "#000" }}>

      {/* Real destination photo */}
      <img
        src={place.destImg}
        alt={place.name}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: "brightness(0.78) saturate(1.05)" }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.04) 28%, rgba(0,16,65,0.92) 78%)" }}
        aria-hidden="true"
      />

      {/* "Gift nearby" notification */}
      <div className="relative z-10 px-4 pt-4 shrink-0">
        <div
          className="flex items-center gap-3 px-4 py-3"
          style={{ background: GLASS, borderRadius: 7, backdropFilter: "blur(20px)", border: `1px solid rgba(31,237,147,0.25)` }}
        >
          <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(31,237,147,0.18)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: 22 }} aria-hidden="true">🎁</span>
          </div>
          <div className="flex-1">
            <p style={{ fontSize: 13, fontWeight: 700, color: MINT, margin: 0 }}>A gift is nearby!</p>
            <p style={{ fontSize: 11, color: "rgba(255,255,255,0.65)", margin: "2px 0 0" }}>Thanks for visiting {place.zone} 🎉</p>
          </div>
          <button type="button" onClick={onBack} aria-label="Close notification"
            style={{ background: "none", border: "none", cursor: "pointer", display: "flex", padding: 4 }}>
            <X size={16} color="rgba(255,255,255,0.4)" />
          </button>
        </div>
      </div>

      <div className="flex-1" />

      {/* Place detail card */}
      <div
        className="relative z-10 shrink-0 mx-3 mb-3 overflow-hidden"
        style={{ borderRadius: 20, background: "rgba(0,8,54,0.90)", backdropFilter: "blur(24px)", border: "1px solid rgba(255,255,255,0.10)" }}
      >
        {/* Mini photo header */}
        <div className="relative" style={{ height: 76 }}>
          <img src={place.destImg} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" style={{ filter: "brightness(0.55)" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(0,8,54,0.90) 0%, transparent 60%)" }} aria-hidden="true" />

          {/* Zone badge */}
          <div className="absolute top-3 left-4 flex items-center gap-1.5">
            <div style={{ background: "rgba(31,237,147,0.22)", borderRadius: 6, border: "1px solid rgba(31,237,147,0.35)", display: "flex", alignItems: "center", gap: 5, padding: "2px 8px" }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: MINT }} aria-hidden="true" />
              <span style={{ fontSize: 10, fontWeight: 700, color: MINT }}>You've arrived</span>
            </div>
          </div>

          {/* Thumb */}
          <div className="absolute right-4 top-3 bottom-3 overflow-hidden" style={{ width: 52, borderRadius: 8 }}>
            <img src={place.thumbImg} alt="" aria-hidden="true" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Info */}
        <div className="px-4 pt-3 pb-4">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="flex-1">
              <p style={{ fontSize: 18, fontWeight: 800, color: "white", margin: 0, lineHeight: 1.2, fontFamily: "Readex Pro, Inter, sans-serif" }}>{place.name}</p>
              <div className="flex items-center gap-1 mt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={11} color="#FFB300" fill={i < Math.floor(place.rating) ? "#FFB300" : "none"} aria-hidden="true" />
                ))}
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginLeft: 4 }}>{place.reviews.toLocaleString()} reviews</span>
              </div>
            </div>
            <span
              className="shrink-0 px-2 py-0.5"
              style={{ fontSize: 10, fontWeight: 600, background: "rgba(31,237,147,0.16)", color: MINT, borderRadius: 6 }}
            >
              {place.tag}
            </span>
          </div>

          {/* Zone + distance */}
          <div className="flex items-center gap-2 mb-4">
            <div
              className="inline-flex items-center gap-1.5 px-2.5 py-1"
              style={{ background: "rgba(82,93,193,0.22)", borderRadius: 7, border: "1px solid rgba(82,93,193,0.30)" }}
            >
              <MapPin size={10} color={PURPLE} aria-hidden="true" />
              <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.80)" }}>{place.zone}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1"
              style={{ background: "rgba(255,255,255,0.08)", borderRadius: 7, border: "1px solid rgba(255,255,255,0.12)" }}>
              <Navigation size={10} color="rgba(255,255,255,0.6)" aria-hidden="true" />
              <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.70)" }}>{place.distKm} km</span>
            </div>
          </div>

          {/* Primary CTA */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-2 mb-2"
            style={{ height: 48, background: MINT, border: "none", borderRadius: 7, cursor: "pointer" }}>
            <span style={{ fontSize: 18 }} aria-hidden="true">🗺️</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: BLUE, fontFamily: "Readex Pro, Inter, sans-serif" }}>Explore this place</span>
          </button>

          {/* Secondary */}
          <div className="flex gap-2">
            <button
              type="button" onClick={onStartRoute}
              className="flex-1 flex items-center justify-center gap-2"
              style={{ height: 44, background: GLASS_L, border: "1px solid rgba(255,255,255,0.15)", borderRadius: 7, cursor: "pointer" }}>
              <Navigation size={14} color="white" aria-hidden="true" />
              <span style={{ fontSize: 13, fontWeight: 600, color: "white" }}>Directions</span>
            </button>
            <button
              type="button" aria-label="Share"
              style={{ width: 44, height: 44, background: GLASS_L, border: "1px solid rgba(255,255,255,0.15)", borderRadius: 7, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Share2 size={16} color="white" aria-hidden="true" />
            </button>
            <button
              type="button" aria-label="Bookmark"
              style={{ width: 44, height: 44, background: GLASS_L, border: "1px solid rgba(255,255,255,0.15)", borderRadius: 7, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Bookmark size={16} color="white" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <BottomTabs />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   Main exported component
═══════════════════════════════════════════════════════════ */
export function PlaceJourneyScreen() {
  const navigate  = useNavigate();
  const location  = useLocation();

  const state      = location.state as { placeKey?: string; startMode?: "ar" | "easy" } | null;
  const placeKey   = state?.placeKey   ?? "riyadh-garden";
  const startMode  = state?.startMode  ?? null;
  const place      = PLACES[placeKey]  ?? PLACES["riyadh-garden"];

  // If launched with startMode, skip directly to step 3 (AR) or show route with mode
  const [step, setStep] = useState<1 | 2 | 3 | 4>(startMode === "ar" ? 3 : 1);

  const goHome  = ()  => navigate("/map");
  const goStep1 = ()  => setStep(1);
  const goStep2 = ()  => setStep(2);
  const goStep3 = ()  => setStep(3);
  const goStep4 = ()  => setStep(4);

  /* Progress dots */
  function StepDots() {
    return (
      <div className="flex items-center gap-1.5 justify-center py-2" role="status" aria-label={`Step ${step} of 4`}>
        {([1, 2, 3, 4] as const).map(s => (
          <div
            key={s}
            style={{
              width: step === s ? 22 : 6,
              height: 6,
              borderRadius: 3,
              background: step === s ? MINT : "rgba(255,255,255,0.22)",
              transition: "width 0.3s ease",
            }}
            aria-hidden="true"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full" style={{ background: "#0A0F2E" }}>
      <div style={{ background: "rgba(0,4,40,0.95)", flexShrink: 0 }}>
        <StepDots />
      </div>
      <div className="flex-1 overflow-hidden flex flex-col">
        {step === 1 && <StepRoute  place={place} onNext={goStep2}  onBack={goHome}  mode={startMode} />}
        {step === 2 && <StepMap    place={place} onNext={goStep3}  onBack={goStep1} />}
        {step === 3 && <StepAR     place={place} onNext={goStep4}  onBack={goStep2} />}
        {step === 4 && <StepDetail place={place} onBack={goStep3}  onStartRoute={goStep1} />}
      </div>
    </div>
  );
}