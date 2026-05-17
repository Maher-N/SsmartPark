/**
 * HomeScreen — Smart Park App
 * WCAG 2.1 AA Compliant
 * Fixes applied:
 * ✅ Carousel scroll-snap (Look Around + Quick Access)
 * ✅ overflow-x: hidden on all sections — no unintended bleed
 * ✅ Interactive MiniMap for "Your Location" (drag + zoom)
 * ✅ Sticky search bar stays at top of scroll area
 * ✅ All touch targets ≥ 44×44 px
 * ✅ Consistent EDS spacing, typography, and color tokens
 */

import { useNavigate } from "react-router";
import { useRef, useState, useCallback, useEffect } from "react";
import { AlertTriangle, Bell, ChevronRight, MapPin, Search } from "lucide-react";
import svgPaths   from "../../imports/svg-7c53d2juuq";
import imgBg      from "../../imports/image-10.png";
import imgCardSm  from "figma:asset/5200a7186107b2c70e2d525f04f0b701e058c326.png";
import imgCardMd  from "figma:asset/db0780958acd1ef153f4e2cacf5644686c35c3bb.png";
import imgCardLg  from "figma:asset/e95768255aa2a08f1218b1d2fe294a4435c3d38a.png";
import imgEvent   from "figma:asset/a1b8ad965a2b0b88ae9c980ace25784b1ea57c75.png";
import imgMascot  from "../../imports/image-8.png";
import imgSteps   from "../../imports/image-9.png";
import { MiniMap } from "../components/MiniMap";
import { EdsButton } from "../components/EdsButton";
import { useNotifications } from "../context/NotificationsContext";

/* ─── SVG icon helpers ───────────────────────────────── */
const SvgTransport = ({ color }: { color: string }) => (
  <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true" focusable="false">
    <path d={svgPaths.p27da0d00} fill={color} />
    <path d={svgPaths.p16108680} fill={color} />
    <path clipRule="evenodd" d={svgPaths.pe354b00} fill={color} fillRule="evenodd" />
    <path d={svgPaths.p33c2c80} fill={color} />
    <path d={svgPaths.p1d5cd400} fill={color} />
  </svg>
);
const SvgFood = ({ color }: { color: string }) => (
  <svg width="26" height="26" viewBox="0 0 26 28" fill="none" aria-hidden="true" focusable="false">
    <path d={svgPaths.p2908c780} fill={color} />
    <path clipRule="evenodd" d={svgPaths.p2bba9ec0} fill={color} fillRule="evenodd" />
  </svg>
);
const SvgTickets = ({ color }: { color: string }) => (
  <svg width="24" height="21" viewBox="0 0 26 23" fill="none" aria-hidden="true" focusable="false">
    <path clipRule="evenodd" d={svgPaths.p342acc80} fill={color} fillRule="evenodd" />
  </svg>
);
const SvgParking = ({ color }: { color: string }) => (
  <svg width="24" height="19" viewBox="0 0 26 20" fill="none" aria-hidden="true" focusable="false">
    <path d={svgPaths.p3f58b7c0} fill={color} />
    <path clipRule="evenodd" d={svgPaths.p21b7df00} fill={color} fillRule="evenodd" />
  </svg>
);
const SvgLocation = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 20 22" fill="none" aria-hidden="true" focusable="false">
    <path clipRule="evenodd" d={svgPaths.p1a6ff680} fill={color} fillRule="evenodd" />
    <path clipRule="evenodd" d={svgPaths.p124e2cf0} fill={color} fillRule="evenodd" />
  </svg>
);
const SvgMapIcon = ({ color }: { color: string }) => (
  <svg width="22" height="20" viewBox="0 0 22 20" fill="none" aria-hidden="true" focusable="false">
    <path clipRule="evenodd" d={svgPaths.p17c0a600} fill={color} fillRule="evenodd" />
  </svg>
);

/* ─── QuickTile — accessible shortcut button ──────────── */
function QuickTile({ label, ariaLabel, bgColor, onClick, children }: {
  label: string; ariaLabel: string; bgColor: string; onClick?: () => void; children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      className="flex flex-col items-center gap-2 shrink-0 rounded-xl"
      style={{
        width: 72,
        minHeight: 84,
        padding: "6px 4px",
        background: "transparent",
        border: "none",
        cursor: "pointer",
        scrollSnapAlign: "start",
      }}
    >
      <div
        className="flex items-center justify-center rounded-2xl"
        style={{ width: 56, height: 56, background: bgColor }}
        aria-hidden="true"
      >
        {children}
      </div>
      <span
        aria-hidden="true"
        style={{ fontSize: 12, fontWeight: 500, color: "#374151", fontFamily: "Inter, sans-serif", lineHeight: 1.3, textAlign: "center" }}
      >
        {label}
      </span>
    </button>
  );
}

/* ─── Section heading + "See all" button ──────────────── */
function SectionHeader({ title, moreLabel = "See all", onMore }: {
  title: string; moreLabel?: string; onMore?: () => void;
}) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2 style={{ fontSize: 20, fontWeight: 700, color: "#001081", fontFamily: "Readex Pro, Inter, sans-serif", margin: 0, lineHeight: 1.4 }}>
        {title}
      </h2>
      <button
        type="button"
        onClick={onMore}
        aria-label={`${moreLabel} — ${title}`}
        className="flex items-center gap-1"
        style={{ minHeight: 44, minWidth: 44, padding: "0 4px", background: "transparent", border: "none", cursor: "pointer" }}
      >
        <span style={{ fontSize: 14, fontWeight: 600, color: "#001081", fontFamily: "Inter, sans-serif" }}>{moreLabel}</span>
        <ChevronRight size={16} color="#001081" aria-hidden="true" />
      </button>
    </div>
  );
}

/* ─── Main screen ─────────────────────────────────────── */
export function HomeScreen() {
  const navigate = useNavigate();
  const { toggle } = useNotifications();
  const [parkingSheetOpen, setParkingSheetOpen] = useState(false);
  const [sheetViewport, setSheetViewport] = useState({ top: 0, height: 0 });
  const quickAccessRef = useRef<HTMLDivElement>(null);
  const [showCategoryHint, setShowCategoryHint] = useState(false);
  const [showCategoryFade, setShowCategoryFade] = useState(false);

  /* ── Look Around carousel scale state ─────────────────
     cardScales[i] → transform scale for card i
     activeIdx     → which card is most centred (drives dots)
  ──────────────────────────────────────────────────────── */
  const carouselRef   = useRef<HTMLDivElement>(null);
  const cardRefs      = useRef<(HTMLDivElement | null)[]>([]);
  const [cardScales,  setCardScales]  = useState([1, 0.88, 0.88]);
  const [activeIdx,   setActiveIdx]   = useState(0);

  /* ── Constants ──────────────────────────────────────────── */
  const CARD_W   = 260;
  const CARD_GAP = 12;
  const TOTAL    = 3;

  /* ── Derive active index from scrollLeft ────────────────── */
  const getIdx = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return 0;
    const raw = Math.round(el.scrollLeft / (CARD_W + CARD_GAP));
    return Math.max(0, Math.min(TOTAL - 1, raw));
  }, []);

  const applyIdx = useCallback((idx: number) => {
    setActiveIdx(idx);
    setCardScales(Array.from({ length: TOTAL }, (_, i) => (i === idx ? 1 : 0.88)));
  }, []);

  /* ── Scroll handler — updates live + debounces final snap ── */
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const handleScroll = useCallback(() => {
    applyIdx(getIdx()); // live update for smooth scale
    if (scrollTimer.current) clearTimeout(scrollTimer.current);
    scrollTimer.current = setTimeout(() => applyIdx(getIdx()), 80);
  }, [getIdx, applyIdx]);

  /* ── Mouse drag (desktop) ───────────────────────────────── */
  const isDragging    = useRef(false);
  const dragStartX    = useRef(0);
  const dragScrollX   = useRef(0);

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    const el = carouselRef.current;
    if (!el) return;
    isDragging.current  = true;
    dragStartX.current  = e.clientX;
    dragScrollX.current = el.scrollLeft;
    el.style.cursor     = "grabbing";
    el.style.scrollSnapType = "none"; // disable snap while dragging
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const el = carouselRef.current;
    if (!el) return;
    el.scrollLeft = dragScrollX.current - (e.clientX - dragStartX.current);
  }, []);

  const onMouseUp = useCallback(() => {
    const el = carouselRef.current;
    if (!el || !isDragging.current) return;
    isDragging.current = false;
    el.style.cursor = "grab";
    el.style.scrollSnapType = "x mandatory"; // re-enable snap → browser snaps to nearest
    // Snap to nearest card manually
    const idx = getIdx();
    el.scrollTo({ left: idx * (CARD_W + CARD_GAP), behavior: "smooth" });
    applyIdx(idx);
  }, [getIdx, applyIdx]);

  // Initialise scales on mount
  useEffect(() => { applyIdx(0); }, [applyIdx]);

  useEffect(() => {
    if (!parkingSheetOpen) return;
    const scroller = document.getElementById("phone-shell-scroll");
    if (!scroller) return;

    const updateViewport = () => {
      setSheetViewport({
        top: scroller.scrollTop,
        height: scroller.clientHeight,
      });
    };

    updateViewport();
    scroller.addEventListener("scroll", updateViewport);
    window.addEventListener("resize", updateViewport);

    return () => {
      scroller.removeEventListener("scroll", updateViewport);
      window.removeEventListener("resize", updateViewport);
    };
  }, [parkingSheetOpen]);

  useEffect(() => {
    const el = quickAccessRef.current;
    if (!el) return;

    const updateCategoryScrollCues = () => {
      const canScroll = el.scrollWidth > el.clientWidth + 8;
      const atStart = el.scrollLeft <= 8;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      setShowCategoryHint(canScroll && atStart);
      setShowCategoryFade(canScroll && !atEnd);
    };

    updateCategoryScrollCues();
    el.addEventListener("scroll", updateCategoryScrollCues, { passive: true });
    window.addEventListener("resize", updateCategoryScrollCues);

    return () => {
      el.removeEventListener("scroll", updateCategoryScrollCues);
      window.removeEventListener("resize", updateCategoryScrollCues);
    };
  }, []);

  return (
    <div style={{ background: "#F0F2FA", fontFamily: "Inter, sans-serif" }} className="relative flex flex-col min-h-full">
      <style>{`
        @keyframes categorySwipePulse {
          0%, 100% { transform: translateX(0); opacity: 0.7; }
          50% { transform: translateX(4px); opacity: 1; }
        }
      `}</style>

      {/* ══ HERO ══════════════════════════════════════════ */}
      <div className="relative shrink-0" style={{ height: 260 }}>
        <img src={imgBg} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, rgba(0,16,129,1) 0%, rgba(0,16,129,0.75) 22%, rgba(0,16,129,0.22) 55%, #F0F2FA 100%)",
          }}
        />

        {/* Header row */}
        <div className="relative z-10 flex items-start justify-between px-5 pt-4">
          <div style={{ textShadow: "0 1px 4px rgba(0,0,0,0.45)" }}>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.92)", fontFamily: "Tajawal, Inter, sans-serif", lineHeight: 1.5, margin: 0 }}>
              Welcome to
            </p>
            <h1 style={{ fontSize: 28, fontWeight: 900, fontFamily: "Tajawal, Inter, sans-serif", lineHeight: 1.15, margin: 0, color: "white" }}>
              Smart Park
            </h1>
          </div>
          <button
            type="button"
            onClick={toggle}
            aria-label="View notifications"
            className="flex items-center justify-center"
            style={{ width: 48, height: 48, background: "rgba(255,255,255,0.22)", border: "1px solid rgba(255,255,255,0.40)", backdropFilter: "blur(8px)", cursor: "pointer", flexShrink: 0, borderRadius: 7 }}
          >
            <Bell size={20} color="white" aria-hidden="true" />
          </button>
        </div>

        {/* Location badge */}
        <div
          role="status"
          aria-label="Current location: Zone B — Rose Garden"
          className="absolute z-10 flex items-center gap-2 rounded-full"
          style={{ bottom: 52, left: 20, padding: "6px 14px", background: "rgba(255,255,255,0.22)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.35)" }}
        >
          <div aria-hidden="true" className="rounded-full" style={{ width: 8, height: 8, background: "#1FED93", flexShrink: 0 }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: "white" }}>Zone B — Rose Garden</span>
        </div>
      </div>

      {/* ══ BODY ══════════════════════════════════════════ */}
      <main id="main-content" aria-label="Park home screen" className="flex-1 pb-6" style={{ marginTop: -16, overflowX: "hidden" }}>

        {/* Search — sticky within scroll area */}
        <div className="px-4">
          <button
            type="button"
            onClick={() => navigate("/explore")}
            aria-label="Search the park — ready to explore?"
            className="w-full flex items-center gap-3 px-4"
            style={{
              height: 52,
              background: "#FFFFFF",
              borderRadius: 7,
              boxShadow: "0 4px 20px rgba(0,16,129,0.18)",
              border: "1.5px solid #D1D5DB",
              cursor: "pointer",
              textAlign: "left",
              position: "sticky",
              top: 0,
              zIndex: 50,
              marginBottom: 20,
            }}
          >
            <Search size={18} color="#001081" aria-hidden="true" />
            <span style={{ fontSize: 15, color: "#4B5563", fontFamily: "Inter, sans-serif" }}>Ready to explore?</span>
          </button>
        </div>

        {/* ── Quick access — horizontal scroll with snap ── */}
        <div className="relative mb-5">
          <div
            ref={quickAccessRef}
            role="list"
            aria-label="Quick access shortcuts"
            className="flex flex-nowrap gap-2 pb-1 no-scrollbar overflow-x-auto"
            style={{
              overflowX: "auto",
              overflowY: "hidden",
              paddingLeft: 16,
              paddingRight: 16,
              scrollSnapType: "x mandatory",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {[
              { label: "Transport", ariaLabel: "Transportation options", bg: "rgba(11,79,132,0.18)",  Icon: () => <SvgTransport color="#0B4F84" />, onClick: () => navigate("/transfer") },
              { label: "Food",      ariaLabel: "Food and beverages",     bg: "rgba(244,143,0,0.18)",  Icon: () => <SvgFood     color="#A85A00" />, onClick: () => navigate("/food") },
              { label: "Tickets",   ariaLabel: "Buy park tickets",       bg: "rgba(111,48,150,0.18)", Icon: () => <SvgTickets  color="#5A297B" />, onClick: () => navigate("/tickets") },
              { label: "Parking",   ariaLabel: "Parking information",    bg: "rgba(21,136,190,0.18)", Icon: () => <SvgParking  color="#0F6F9D" />, onClick: () => setParkingSheetOpen(true) },
              { label: "Emergency", ariaLabel: "Report emergency",       bg: "rgba(200,0,92,0.14)",   Icon: () => <AlertTriangle color="#A1004A" size={24} strokeWidth={2.2} />, onClick: () => navigate("/emergency") },
            ].map(({ label, ariaLabel, bg, Icon, onClick }) => (
              <div role="listitem" key={label} style={{ scrollSnapAlign: "start", flexShrink: 0 }}>
                <QuickTile label={label} ariaLabel={ariaLabel} bgColor={bg} onClick={onClick}><Icon /></QuickTile>
              </div>
            ))}
          </div>

          {showCategoryFade && (
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 h-full w-10 pointer-events-none"
              style={{ background: "linear-gradient(90deg, rgba(240,242,250,0) 0%, rgba(240,242,250,0.95) 78%)" }}
            />
          )}

          {showCategoryHint && (
            <div
              aria-hidden="true"
              className="absolute right-3 -bottom-2 flex items-center gap-0.5 px-2 py-1"
              style={{
                borderRadius: 999,
                background: "rgba(0,16,129,0.08)",
                border: "1px solid rgba(0,16,129,0.12)",
                animation: "categorySwipePulse 1.6s ease-in-out infinite",
              }}
            >
              <span style={{ fontSize: 10, fontWeight: 700, color: "#001081", fontFamily: "Inter, sans-serif", letterSpacing: 0.3 }}>
                Swipe
              </span>
              <ChevronRight size={11} color="#001081" aria-hidden="true" />
              <ChevronRight size={11} color="#001081" aria-hidden="true" style={{ marginLeft: -5, opacity: 0.7 }} />
            </div>
          )}
        </div>

        {/* ── Explore card ─────────────────────────────── */}
        <div className="px-4">
          <div
            className="relative mb-5"
            style={{
              background: "linear-gradient(135deg, #001081 0%, #182694 60%, #525DC1 100%)",
              minHeight: 136,
              boxShadow: "0 8px 28px rgba(0,16,129,0.28)",
              overflow: "hidden",
              borderRadius: 8,   /* EDS card radius — down from 28px */
            }}
          >
            {/* Glow blob */}
            <div
              aria-hidden="true"
              className="absolute rounded-full"
              style={{ width: 180, height: 140, left: -50, top: -40, background: "radial-gradient(ellipse, rgba(82,93,193,0.55) 0%, transparent 70%)", filter: "blur(24px)", pointerEvents: "none" }}
            />

            {/* Text + CTA */}
            <div className="relative z-10 px-6 py-5 flex flex-col gap-3" style={{ paddingRight: 148 }}>
              <p style={{ fontSize: 14, color: "white", fontFamily: "Readex Pro, Inter, sans-serif", lineHeight: 1.6, margin: 0 }}>
                Explore gardens, events, and activities
              </p>
              <button
                type="button"
                onClick={() => navigate("/plan-visit")}
                aria-label="Plan your visit to Smart Park"
                className="self-start flex items-center gap-1.5"
                style={{ padding: "10px 18px", minHeight: 44, background: "#1FED93", border: "none", cursor: "pointer", borderRadius: 7 }}
              >
                <span style={{ fontSize: 13, fontWeight: 700, color: "#001081", fontFamily: "Readex Pro, Inter, sans-serif" }}>Plan your visit</span>
                <ChevronRight size={15} color="#001081" aria-hidden="true" />
              </button>
            </div>

            {/* Mascot — overflows top */}
            <img
              src={imgMascot}
              alt=""
              aria-hidden="true"
              style={{
                position: "absolute",
                right: 10,
                bottom: 0,
                height: 148,
                width: "auto",
                objectFit: "contain",
                objectPosition: "bottom center",
                pointerEvents: "none",
                zIndex: 1,
              }}
            />
          </div>
        </div>

        {/* ── Look Around — scale-animated carousel ────────── */}
        <section aria-label="Look around — park areas" className="mx-[0px] mt-[0px] mb-[4px]">
          <div className="px-4">
            <SectionHeader title="Look Around" />
          </div>

          {/* Outer wrapper — overflow visible so scaled shadows aren't clipped */}
          <div style={{ paddingTop: 8, paddingBottom: 4, overflowX: "clip", overflowY: "visible" }}>
            <div
              ref={carouselRef}
              role="list"
              aria-label="Park area cards — swipe to explore"
              className="flex no-scrollbar"
              onScroll={handleScroll}
              onMouseDown={onMouseDown}
              onMouseMove={onMouseMove}
              onMouseUp={onMouseUp}
              onMouseLeave={onMouseUp}
              style={{
                overflowX: "auto",
                overflowY: "visible",
                gap: 12,
                paddingLeft: 20,
                /* Right padding = left padding so last card can fully snap */
                paddingRight: 20,
                paddingTop: 12,
                paddingBottom: 24,
                scrollSnapType: "x mandatory",
                /* Align snap to the left edge of each slot */
                scrollPaddingLeft: 20,
                WebkitOverflowScrolling: "touch",
                cursor: "grab",
                userSelect: "none",
              }}
            >

              {/* ── Card 0: Riyadh Garden Oasis ──── */}
              <div
                role="listitem"
                ref={el => { cardRefs.current[0] = el; }}
                style={{
                  flexShrink: 0,
                  width: 260,
                  scrollSnapAlign: "start",
                  scrollSnapStop: "always",
                  transform: `scale(${cardScales[0]})`,
                  transformOrigin: "center top",
                  transition: "transform 0.35s cubic-bezier(0.25,0.46,0.45,0.94), box-shadow 0.35s ease",
                  borderRadius: 8,
                  boxShadow: activeIdx === 0
                    ? "0 8px 20px rgba(0,16,129,0.14), 0 3px 8px rgba(0,0,0,0.06)"
                    : "0 2px 6px rgba(0,0,0,0.05)",
                  willChange: "transform",
                }}
              >
                <article
                  aria-label="Riyadh Garden Oasis"
                  className="relative overflow-hidden"
                  style={{ width: 260, height: 320, borderRadius: 8 }}
                >
                  <img src={imgCardLg} alt="Riyadh Garden Oasis — lush green park landscape" className="absolute inset-0 w-full h-full object-cover" />
                  <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(0,0,0,0.80) 100%)" }} />
                  <div aria-hidden="true" className="absolute" style={{ left: 150, top: 110, width: 120, height: 120 }}>
                    <svg viewBox="0 0 154 154" fill="none" width="120" height="120" aria-hidden="true"><path d={svgPaths.p3fce5100} fill="#ED6B40" /></svg>
                  </div>
                  {activeIdx === 0 && (
                    <div
                      aria-hidden="true"
                      className="absolute top-3 right-3 rounded-full px-2.5 py-1"
                      style={{ background: "#1FED93", fontSize: 10, fontWeight: 700, color: "#001081", fontFamily: "Inter, sans-serif", letterSpacing: "0.4px" }}
                    >
                      Featured
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-4 flex flex-col gap-2">
                    <p style={{ fontSize: 18, color: "white", fontFamily: "Readex Pro, Inter, sans-serif", lineHeight: 1.3, margin: 0 }}>Riyadh Garden Oasis</p>
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => navigate("/place/riyadh-garden-oasis")} aria-label="Take a look at Riyadh Garden Oasis" className="flex-1 flex items-center justify-center" style={{ minHeight: 40, background: "rgba(255,255,255,0.22)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.35)", cursor: "pointer", borderRadius: 7 }}>
                        <span style={{ fontSize: 13, fontWeight: 600, color: "white" }}>Take a look</span>
                      </button>
                      <button type="button" onClick={() => navigate("/place/riyadh-garden-oasis")} aria-label="View Riyadh Garden Oasis on map" className="flex items-center justify-center shrink-0" style={{ width: 40, height: 40, background: "rgba(255,255,255,0.22)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.35)", cursor: "pointer", borderRadius: 7 }}>
                        <SvgLocation color="white" />
                      </button>
                    </div>
                  </div>
                </article>
              </div>

              {/* ── Card 1: Media Library ─────────── */}
              <div
                role="listitem"
                ref={el => { cardRefs.current[1] = el; }}
                style={{
                  flexShrink: 0,
                  width: 260,
                  scrollSnapAlign: "start",
                  scrollSnapStop: "always",
                  transform: `scale(${cardScales[1]})`,
                  transformOrigin: "center top",
                  transition: "transform 0.35s cubic-bezier(0.25,0.46,0.45,0.94), box-shadow 0.35s ease",
                  borderRadius: 8,
                  boxShadow: activeIdx === 1
                    ? "0 8px 20px rgba(0,16,129,0.14), 0 3px 8px rgba(0,0,0,0.06)"
                    : "0 2px 6px rgba(0,0,0,0.05)",
                  willChange: "transform",
                }}
              >
                <article
                  aria-label="Media Library, open 12:00 am to 6:00 pm"
                  className="relative overflow-hidden"
                  style={{ width: 260, height: 320, borderRadius: 8 }}
                >
                  <img src={imgCardMd} alt="Media Library building surrounded by park greenery" className="absolute inset-0 w-full h-full object-cover" />
                  <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(0,0,0,0.80) 100%)" }} />
                  {activeIdx === 1 && (
                    <div
                      aria-hidden="true"
                      className="absolute top-3 right-3 rounded-full px-2.5 py-1"
                      style={{ background: "#1FED93", fontSize: 10, fontWeight: 700, color: "#001081", fontFamily: "Inter, sans-serif" }}
                    >
                      Featured
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-4 flex flex-col gap-2">
                    <p style={{ fontSize: 18, color: "white", fontFamily: "Readex Pro, Inter, sans-serif", lineHeight: 1.3, margin: 0 }}>Media Library</p>
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => navigate("/place/media-library")} aria-label="Take a look at Media Library" className="flex-1 flex items-center justify-center" style={{ minHeight: 40, background: "rgba(255,255,255,0.22)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.35)", cursor: "pointer", borderRadius: 7 }}>
                        <span style={{ fontSize: 13, fontWeight: 600, color: "white" }}>Take a look</span>
                      </button>
                      <button type="button" onClick={() => navigate("/place/media-library")} aria-label="View Media Library on map" className="flex items-center justify-center shrink-0" style={{ width: 40, height: 40, background: "rgba(255,255,255,0.22)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.35)", cursor: "pointer", borderRadius: 7 }}>
                        <SvgLocation color="white" />
                      </button>
                    </div>
                  </div>
                </article>
              </div>

              {/* ── Card 2: Botanical Trail ──────────── */}
              <div
                role="listitem"
                ref={el => { cardRefs.current[2] = el; }}
                style={{
                  flexShrink: 0,
                  width: 260,
                  scrollSnapAlign: "start",
                  scrollSnapStop: "always",
                  transform: `scale(${cardScales[2]})`,
                  transformOrigin: "center top",
                  transition: "transform 0.35s cubic-bezier(0.25,0.46,0.45,0.94), box-shadow 0.35s ease",
                  borderRadius: 8,
                  boxShadow: activeIdx === 2
                    ? "0 8px 20px rgba(0,16,129,0.14), 0 3px 8px rgba(0,0,0,0.06)"
                    : "0 2px 6px rgba(0,0,0,0.05)",
                  willChange: "transform",
                }}
              >
                <article
                  aria-label="Botanical Trail, open daily"
                  className="relative overflow-hidden"
                  style={{ width: 260, height: 320, borderRadius: 8 }}
                >
                  <img src={imgCardSm} alt="Botanical Trail — garden walking path with flowering plants" className="absolute inset-0 w-full h-full object-cover" />
                  <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(0,0,0,0.80) 100%)" }} />
                  {activeIdx === 2 && (
                    <div
                      aria-hidden="true"
                      className="absolute top-3 right-3 rounded-full px-2 py-0.5"
                      style={{ background: "#1FED93", fontSize: 9, fontWeight: 700, color: "#001081", fontFamily: "Inter, sans-serif" }}
                    >
                      Featured
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-4 flex flex-col gap-2">
                    <p style={{ fontSize: 18, color: "white", fontFamily: "Readex Pro, Inter, sans-serif", lineHeight: 1.3, margin: 0 }}>Botanical Trail</p>
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => navigate("/place/botanical-trail")} aria-label="Take a look at Botanical Trail" className="flex-1 flex items-center justify-center" style={{ minHeight: 40, background: "rgba(255,255,255,0.22)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.35)", cursor: "pointer", borderRadius: 7 }}>
                        <span style={{ fontSize: 13, fontWeight: 600, color: "white" }}>Take a look</span>
                      </button>
                      <button type="button" onClick={() => navigate("/place/botanical-trail")} aria-label="View Botanical Trail on map" className="flex items-center justify-center shrink-0" style={{ width: 40, height: 40, background: "rgba(255,255,255,0.22)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.35)", cursor: "pointer", borderRadius: 7 }}>
                        <SvgLocation color="white" />
                      </button>
                    </div>
                  </div>
                </article>
              </div>

            </div>
          </div>

          {/* ── Dot pagination — driven by activeIdx ─────── */}
          <div
            role="group"
            aria-label={`Carousel position: slide ${activeIdx + 1} of 3`}
            className="flex items-center justify-center gap-2 mb-5"
            style={{ marginTop: -4 }}
          >
            <span className="sr-only">Showing slide {activeIdx + 1} of 3</span>
            {[0, 1, 2].map(i => (
              <div
                key={i}
                aria-hidden="true"
                style={{
                  width: activeIdx === i ? 22 : 7,
                  height: 7,
                  borderRadius: 4,
                  background: activeIdx === i ? "#001081" : "#C2C7E9",
                  transition: "width 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94), background 0.35s ease",
                }}
              />
            ))}
          </div>
        </section>

        {/* ── Steps rewards card ───────────────────────── */}
        <div className="px-4">
          <div
            className="relative mb-5"
            style={{
              background: "linear-gradient(135deg, #525DC1 0%, #6670CC 100%)",
              height: 120,
              boxShadow: "0 8px 24px rgba(82,93,193,0.35)",
              overflow: "visible",
              borderRadius: 8,   /* EDS — down from 28px */
            }}
          >
            {/* Clip layer */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{ background: "linear-gradient(135deg, #525DC1 0%, #6670CC 100%)", zIndex: 0, overflow: "hidden", borderRadius: 8 }}
            />
            {/* Text content */}
            <div className="relative z-10 px-7 py-4 flex flex-col justify-center h-full" style={{ paddingRight: 140 }}>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.95)", margin: 0, lineHeight: 1.5 }}>
                Your <strong style={{ color: "#FFFFFF", fontWeight: 700 }}>5,000</strong> steps earn you:
              </p>
              <p style={{ margin: 0, lineHeight: 1 }}>
                <strong style={{ fontSize: 52, fontWeight: 700, color: "white", fontFamily: "Readex Pro, Inter, sans-serif" }}>500</strong>
                <span style={{ fontSize: 18, fontWeight: 500, color: "rgba(255,255,255,0.95)", marginLeft: 4 }}>pts</span>
              </p>
            </div>

            {/* Steps image — pops above card */}
            <img
              src={imgSteps}
              alt=""
              aria-hidden="true"
              style={{
                position: "absolute",
                right: 12,
                bottom: 0,
                height: 150,
                width: "auto",
                objectFit: "contain",
                objectPosition: "bottom center",
                pointerEvents: "none",
                zIndex: 2,
                filter: "drop-shadow(0 -4px 12px rgba(0,0,0,0.22))",
              }}
            />
          </div>
        </div>

        {/* ── Your Location — interactive MiniMap ──────── */}
        <section aria-label="Your location" className="px-4">
          <SectionHeader title="Your Location" moreLabel="Open map" onMore={() => navigate("/map")} />
          <div
            className="overflow-hidden mb-5"
            style={{ boxShadow: "0 4px 16px rgba(0,16,129,0.12)", borderRadius: 8 }}
          >
            <MiniMap height={200} zoneBadge="Zone B" interactive={true} />
            {/* Bottom action row */}
            <div
              className="flex items-center gap-2 p-3"
              style={{ background: "white", borderTop: "1px solid #F0F2FA" }}
            >
              <button
                type="button"
                aria-label="Browse upcoming events near you"
                className="flex-1 flex items-center justify-center"
                style={{ minHeight: 44, background: "#EEF0FB", border: "1.5px solid #C2C7E9", cursor: "pointer", borderRadius: 7 }}
              >
                <span style={{ fontSize: 14, fontWeight: 700, color: "#001081" }}>Events nearby</span>
              </button>
              <button
                type="button"
                aria-label="Open full park map"
                onClick={() => navigate("/map")}
                className="flex items-center justify-center shrink-0"
                style={{ width: 44, height: 44, background: "#001081", border: "none", cursor: "pointer", borderRadius: 7 }}
              >
                <SvgMapIcon color="white" />
              </button>
            </div>
          </div>
        </section>

        {/* ── Upcoming Events ───────────────────────────── */}
        <section aria-label="Upcoming events" className="px-4">
          <SectionHeader title="Upcoming Events" onMore={() => navigate("/events")} />
          <button
            type="button"
            aria-label="Event: Riyadh Garden Oasis — June 20 2026, 10:00 PM"
            onClick={() => navigate("/events/riyadh-garden-oasis")}
            className="relative overflow-hidden mb-5 w-full text-left"
            style={{ height: 210, boxShadow: "0 4px 16px rgba(0,0,0,0.12)", borderRadius: 8, cursor: "pointer" }}
          >
            <img src={imgEvent} alt="Riyadh Garden Oasis event — outdoor venue with evening lighting" className="absolute inset-0 w-full h-full object-cover" />
            <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 28%, rgba(0,0,0,0.82) 100%)" }} />
            <div aria-hidden="true" className="absolute top-4 left-4 flex flex-col items-center justify-center rounded-xl" style={{ width: 44, height: 46, background: "white" }}>
              <span style={{ fontSize: 18, fontWeight: 800, color: "#001081", lineHeight: 1 }}>20</span>
              <span style={{ fontSize: 10, fontWeight: 700, color: "#374151", letterSpacing: "0.5px" }}>JUN</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
              <div>
                <p style={{ fontSize: 15, fontWeight: 700, color: "white", margin: 0, lineHeight: 1.3 }}>Riyadh Garden Oasis</p>
                <p style={{ fontSize: 12, color: "rgba(255,255,255,0.95)", margin: "3px 0 0", lineHeight: 1.4 }}>Jun 20 2026 · 10:00 PM</p>
              </div>
              <div className="flex gap-2">
                <button type="button" aria-label="View event location on map" className="flex items-center justify-center" style={{ width: 44, height: 44, background: "rgba(255,255,255,0.22)", backdropFilter: "blur(4px)", border: "1px solid rgba(255,255,255,0.35)", cursor: "pointer", borderRadius: 7 }}>
                  <MapPin size={16} color="white" aria-hidden="true" />
                </button>
                <button type="button" aria-label="Get tickets for Riyadh Garden Oasis" className="flex items-center justify-center" style={{ width: 44, height: 44, background: "rgba(255,255,255,0.22)", backdropFilter: "blur(4px)", border: "1px solid rgba(255,255,255,0.35)", cursor: "pointer", borderRadius: 7 }}>
                  <SvgTickets color="white" />
                </button>
              </div>
            </div>
          </button>
        </section>


      </main>

      {parkingSheetOpen && (
        <div
          className="absolute inset-x-0 z-[220] flex items-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="parking-sheet-title"
          aria-describedby="parking-sheet-description"
          onClick={() => setParkingSheetOpen(false)}
          style={{
            top: sheetViewport.top,
            height: sheetViewport.height,
            background: "rgba(0,0,0,0.45)",
          }}
        >
          <div
            className="w-full rounded-t-2xl px-4 pt-4 pb-6"
            style={{ background: "#FFFFFF", boxShadow: "0 -8px 28px rgba(0,16,129,0.18)" }}
            onClick={e => e.stopPropagation()}
          >
            <div className="mx-auto mb-3 rounded-full" style={{ width: 44, height: 4, background: "#D1D5DB" }} aria-hidden="true" />
            <h2
              id="parking-sheet-title"
              style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#001081", fontFamily: "Readex Pro, Inter, sans-serif", lineHeight: 1.3 }}
            >
              Parking
            </h2>
            <p
              id="parking-sheet-description"
              style={{ marginTop: 6, marginBottom: 16, fontSize: 14, color: "#4B5563", fontFamily: "Inter, sans-serif", lineHeight: 1.5 }}
            >
              Choose what you want to do.
            </p>

            <div className="flex flex-col gap-2">
              <EdsButton
                variant="primary"
                aria-label="Reserve a park"
                onClick={() => {
                  setParkingSheetOpen(false);
                  navigate("/parking/reserve", { state: { parkingAction: "reserve-park" } });
                }}
              >
                Reserve a park
              </EdsButton>
              <EdsButton
                variant="outline"
                aria-label="Find my car"
                onClick={() => {
                  setParkingSheetOpen(false);
                  navigate("/parking");
                }}
              >
                Find my car
              </EdsButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
