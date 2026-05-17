/**
 * MiniMap — Interactive draggable park mini-map
 * • Pan: drag with mouse or touch
 * • Zoom: +/– buttons (interactive mode only)
 * • Accurate pin anchoring via transform origin
 * • WCAG 2.1 AA: aria-label, role="img", keyboard zoom controls
 */

import { useState, useRef } from "react";
import { Plus, Minus, LocateFixed } from "lucide-react";

interface MiniMapProps {
  height?: number;
  label?: string;
  zoneBadge?: string;
  /** Enable pan + zoom; default false (static preview) */
  interactive?: boolean;
}

export function MiniMap({ height = 110, label, zoneBadge, interactive = false }: MiniMapProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const [dragging, setDragging] = useState(false);
  const lastPos = useRef({ x: 0, y: 0 });

  const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
  const maxPan = () => ({ x: 100 * scale, y: 80 * scale });

  /* ── Mouse handlers ─────────────────────────────── */
  const onMouseDown = (e: React.MouseEvent) => {
    if (!interactive) return;
    setDragging(true);
    lastPos.current = { x: e.clientX, y: e.clientY };
    e.preventDefault();
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!dragging) return;
    const dx = e.clientX - lastPos.current.x;
    const dy = e.clientY - lastPos.current.y;
    lastPos.current = { x: e.clientX, y: e.clientY };
    const { x: mx, y: my } = maxPan();
    setOffset(p => ({ x: clamp(p.x + dx, -mx, mx), y: clamp(p.y + dy, -my, my) }));
  };
  const onMouseUp = () => setDragging(false);

  /* ── Touch handlers ─────────────────────────────── */
  const onTouchStart = (e: React.TouchEvent) => {
    if (!interactive) return;
    const t = e.touches[0];
    lastPos.current = { x: t.clientX, y: t.clientY };
    setDragging(true);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (!dragging) return;
    e.preventDefault();
    const t = e.touches[0];
    const dx = t.clientX - lastPos.current.x;
    const dy = t.clientY - lastPos.current.y;
    lastPos.current = { x: t.clientX, y: t.clientY };
    const { x: mx, y: my } = maxPan();
    setOffset(p => ({ x: clamp(p.x + dx, -mx, mx), y: clamp(p.y + dy, -my, my) }));
  };
  const onTouchEnd = () => setDragging(false);

  /* ── Zoom ───────────────────────────────────────── */
  const zoomIn  = () => setScale(s => clamp(+(s + 0.3).toFixed(1), 0.6, 3));
  const zoomOut = () => setScale(s => clamp(+(s - 0.3).toFixed(1), 0.6, 3));
  const recenter = () => { setOffset({ x: 0, y: 0 }); setScale(1); };

  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden select-none"
      style={{
        height,
        background: "#E7E9F6",
        cursor: interactive ? (dragging ? "grabbing" : "grab") : "default",
        touchAction: interactive ? "none" : "auto",
      }}
      role="img"
      aria-label="Park mini-map showing Zone B — Rose Garden. Your location is marked with a red pin."
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* ── Map content — transforms on this layer ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
          transformOrigin: "center center",
          transition: dragging ? "none" : "transform 0.15s ease",
          willChange: "transform",
        }}
      >
        <svg
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          preserveAspectRatio="xMidYMid slice"
          viewBox="0 0 360 110"
          aria-hidden="true"
        >
          {/* Background */}
          <rect width="360" height="110" fill="#DDE1F4" />

          {/* Grid lines */}
          {[18, 36, 54, 72, 90].map(y => (
            <line key={`h${y}`} x1="0" y1={y} x2="360" y2={y} stroke="#BFC6E8" strokeWidth="0.7" />
          ))}
          {[45, 90, 135, 180, 225, 270, 315].map(x => (
            <line key={`v${x}`} x1={x} y1="0" x2={x} y2="110" stroke="#BFC6E8" strokeWidth="0.7" />
          ))}

          {/* Park zones */}
          <rect x="20" y="15" width="80" height="45" rx="8" fill="#C2E8D2" opacity="0.7" />
          <text x="60" y="41" textAnchor="middle" fontSize="8" fill="#10774A" fontWeight="600" fontFamily="Inter, sans-serif">Botanical Zone</text>

          <rect x="120" y="20" width="120" height="65" rx="10" fill="#1FED93" opacity="0.18" />
          <text x="180" y="52" textAnchor="middle" fontSize="9" fill="#10774A" fontWeight="700" fontFamily="Inter, sans-serif">Rose Garden</text>
          <text x="180" y="63" textAnchor="middle" fontSize="7.5" fill="#10774A" fontWeight="500" fontFamily="Inter, sans-serif">Zone B</text>

          <rect x="260" y="10" width="85" height="55" rx="8" fill="#C2C7E9" opacity="0.5" />
          <text x="302" y="36" textAnchor="middle" fontSize="8" fill="#525DC1" fontWeight="600" fontFamily="Inter, sans-serif">Media Library</text>

          {/* Paths */}
          <path d="M 20 80 Q 80 65 140 70 Q 200 75 260 60 Q 310 48 350 45" stroke="#525DC1" strokeWidth="2.5" fill="none" strokeDasharray="7 4" opacity="0.55" />
          <path d="M 180 85 L 180 20" stroke="#1FED93" strokeWidth="1.5" fill="none" strokeDasharray="4 3" opacity="0.4" />

          {/* Your location pin — anchored at Zone B center */}
          {/* Accuracy ring */}
          <circle cx="180" cy="72" r="13" fill="#D32F2F" opacity="0.12" />
          {/* Pin shadow */}
          <ellipse cx="180" cy="78" rx="5" ry="2" fill="#000" opacity="0.15" />
          {/* Pin body */}
          <circle cx="180" cy="68" r="7" fill="#D32F2F" />
          <circle cx="180" cy="68" r="3" fill="white" />
          {/* Pin tip */}
          <polygon points="177,73 183,73 180,78" fill="#D32F2F" />

          {/* Compass */}
          <circle cx="338" cy="20" r="10" fill="white" opacity="0.85" />
          <text x="338" y="17" textAnchor="middle" fontSize="7" fill="#001081" fontWeight="800" fontFamily="Inter, sans-serif">N</text>
          <polygon points="338,18 335,26 338,24 341,26" fill="#D32F2F" opacity="0.85" />
        </svg>
      </div>

      {/* ── UI overlays (not panned) ─────────────── */}

      {/* Zone badge */}
      {zoneBadge && (
        <div className="absolute top-2 left-2" aria-hidden="true">
          <span
            className="bg-[#001081] text-white rounded-full px-2.5 py-1"
            style={{ fontSize: 10, fontWeight: 700, fontFamily: "Inter, sans-serif" }}
          >
            {zoneBadge}
          </span>
        </div>
      )}

      {/* Label */}
      {label && (
        <div className="absolute bottom-2 left-0 right-0 flex justify-center" aria-hidden="true">
          <div
            className="bg-white/85 backdrop-blur-sm rounded-full px-4 py-1"
            style={{ fontSize: 12, fontWeight: 500, color: "#001081", fontFamily: "Inter, sans-serif" }}
          >
            {label}
          </div>
        </div>
      )}

      {/* Zoom controls — only in interactive mode */}
      {interactive && (
        <div
          className="absolute right-2 flex flex-col gap-1"
          style={{ top: "50%", transform: "translateY(-50%)" }}
          aria-hidden="true"
        >
          <button
            type="button"
            onClick={zoomIn}
            aria-label="Zoom in"
            className="flex items-center justify-center rounded-lg bg-white shadow"
            style={{ width: 28, height: 28, border: "1px solid #E6E8E8", cursor: "pointer" }}
            onMouseDown={e => e.stopPropagation()}
          >
            <Plus size={14} color="#001081" />
          </button>
          <button
            type="button"
            onClick={zoomOut}
            aria-label="Zoom out"
            className="flex items-center justify-center rounded-lg bg-white shadow"
            style={{ width: 28, height: 28, border: "1px solid #E6E8E8", cursor: "pointer" }}
            onMouseDown={e => e.stopPropagation()}
          >
            <Minus size={14} color="#001081" />
          </button>
          <button
            type="button"
            onClick={recenter}
            aria-label="Recenter map"
            className="flex items-center justify-center rounded-lg bg-white shadow"
            style={{ width: 28, height: 28, border: "1px solid #E6E8E8", cursor: "pointer", marginTop: 2 }}
            onMouseDown={e => e.stopPropagation()}
          >
            <LocateFixed size={13} color="#001081" />
          </button>
        </div>
      )}

      {/* Drag hint — shown briefly in interactive mode */}
      {interactive && (
        <div
          className="absolute bottom-2 left-2"
          style={{ pointerEvents: "none" }}
          aria-hidden="true"
        >
          <span
            className="bg-black/40 text-white rounded-full px-2 py-0.5"
            style={{ fontSize: 9, fontWeight: 500, fontFamily: "Inter, sans-serif", backdropFilter: "blur(4px)" }}
          >
            Drag to explore
          </span>
        </div>
      )}
    </div>
  );
}
