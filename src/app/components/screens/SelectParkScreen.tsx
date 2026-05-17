import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PhoneStatusBar } from "../ui/PhoneStatusBar";
import { Search, Navigation, Zap, Clock, Layers, MapPin, X, ChevronRight, ChevronLeft } from "lucide-react";
import { SARSymbol } from "../ui/SARSymbol";

// EDS tokens
const P1 = "#001081";
const P1_GRAD = "linear-gradient(135deg, #001081, #525DC1)";
const S2 = "#1FED93";
const N1 = "#212121";
const N3 = "#59595C";
const N6 = "#E6E8E8";
const N7 = "#F2F2F2";
const N8 = "#FFFFFF";

const PARKS = [
  { id: "park1", name: "Park 1", x: 62, y: 35, price: "12", spots: 24, zone: "Blue zone",   zoneColor: "#3B82F6" },
  { id: "park2", name: "Park 2", x: 28, y: 52, price: "8",  spots: 6,  zone: "Yellow zone", zoneColor: "#F59E0B" },
  { id: "park3", name: "Park 3", x: 68, y: 60, price: "10", spots: 18, zone: "Green zone",  zoneColor: "#00C853" },
];

interface Props { onNext: () => void; onBack: () => void; }

export function SelectParkScreen({ onNext, onBack }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ sx: number; sy: number; ox: number; oy: number; moved: boolean } | null>(null);

  const selectedPark = PARKS.find((p) => p.id === selected);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = { sx: e.clientX, sy: e.clientY, ox: offset.x, oy: offset.y, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.sx;
    const dy = e.clientY - dragRef.current.sy;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragRef.current.moved = true;
    if (!dragRef.current.moved) return;
    setOffset({
      x: Math.max(-120, Math.min(120, dragRef.current.ox + dx)),
      y: Math.max(-120, Math.min(100, dragRef.current.oy + dy)),
    });
  };
  const onPointerUp = () => { dragRef.current = null; };
  const handleMarkerClick = (parkId: string) => {
    if (dragRef.current?.moved) return;
    setSelected((prev) => (prev === parkId ? null : parkId));
  };

  const translateStyle = {
    transform: `translate(${offset.x}px, ${offset.y}px)`,
    transition: dragRef.current ? "none" : "transform 0.15s ease-out",
  };

  return (
    <div className="relative size-full overflow-hidden rounded-[40px]" style={{ background: "#e8efe8" }}>

      {/* Draggable map */}
      <div
        className="absolute inset-0 cursor-grab active:cursor-grabbing select-none"
        style={{ touchAction: "none", zIndex: 1 }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <div style={{ ...translateStyle, position: "absolute", inset: 0 }}>
          <MapCanvas />
        </div>
      </div>

      {/* Markers layer */}
      <div className="absolute inset-0" style={{ zIndex: 2, pointerEvents: "none" }}>
        <div style={{ ...translateStyle, position: "absolute", inset: 0 }}>
          {/* User dot */}
          <div style={{ position: "absolute", left: "48%", top: "30%", transform: "translate(-50%,-50%)", pointerEvents: "none" }}>
            <div style={{ position: "relative", width: 22, height: 22 }}>
              <div style={{ position: "absolute", inset: -6, background: "rgba(0,16,129,0.15)", borderRadius: "50%" }} />
              <div style={{ width: 22, height: 22, background: P1, borderRadius: "50%", border: "3px solid #fff", boxShadow: "0 2px 8px rgba(0,16,129,0.4)" }} />
            </div>
          </div>

          {PARKS.map((park) => {
            const isSelected = selected === park.id;
            return (
              <div
                key={park.id}
                style={{ position: "absolute", left: `${park.x}%`, top: `${park.y}%`, pointerEvents: "auto", zIndex: isSelected ? 10 : 5 }}
              >
                {/* Popup card */}
                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.92 }}
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                      style={{
                        position: "absolute",
                        bottom: "calc(100% + 14px)",
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: 196,
                        background: N8,
                        borderRadius: 7,
                        boxShadow: "0 8px 28px rgba(0,16,129,0.18), 0 2px 8px rgba(0,0,0,0.06)",
                        border: `1px solid ${N6}`,
                        overflow: "hidden",
                        pointerEvents: "auto",
                      }}
                    >
                      {/* EDS blue header strip */}
                      <div style={{ height: 5, background: P1_GRAD }} />
                      <div style={{ padding: "12px 14px 14px" }}>
                        <div className="flex items-start justify-between gap-2 mb-2.5">
                          <div>
                            <p style={{ color: N1, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 15 }}>{park.name}</p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <div style={{ width: 7, height: 7, borderRadius: "50%", background: park.zoneColor }} />
                              <p style={{ color: N3, fontFamily: "Inter, sans-serif", fontSize: 11 }}>{park.zone}</p>
                            </div>
                          </div>
                          <button
                            onClick={(e) => { e.stopPropagation(); setSelected(null); }}
                            style={{ width: 22, height: 22, borderRadius: "50%", background: N7, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
                          >
                            <X size={11} color={N3} />
                          </button>
                        </div>
                        {/* Stats */}
                        <div className="flex gap-2 mb-3">
                          <div className="flex-1 flex flex-col items-center py-2 rounded-[7px]" style={{ background: "#EDEFFE" }}>
                            <p style={{ color: P1, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 14 }}>{park.spots}</p>
                            <p style={{ color: N3, fontFamily: "Inter, sans-serif", fontSize: 9, fontWeight: 600 }}>SPOTS</p>
                          </div>
                          <div className="flex-1 flex flex-col items-center py-2 rounded-[7px]" style={{ background: "#EDEFFE" }}>
                            <div className="flex items-center gap-0.5">
                              <SARSymbol size={9} color={P1} />
                              <p style={{ color: P1, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 14 }}>{park.price}</p>
                            </div>
                            <p style={{ color: N3, fontFamily: "Inter, sans-serif", fontSize: 9, fontWeight: 600 }}>/HOUR</p>
                          </div>
                        </div>
                        <button
                          onClick={(e) => { e.stopPropagation(); onNext(); }}
                          className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-[7px]"
                          style={{ background: P1_GRAD, color: N8 }}
                        >
                          <span style={{ fontFamily: "Readex Pro, sans-serif", fontSize: 13, fontWeight: 600 }}>Reserve Now</span>
                          <ChevronRight size={14} />
                        </button>
                      </div>
                      {/* Caret */}
                      <div style={{
                        position: "absolute", bottom: -8, left: "50%", transform: "translateX(-50%)",
                        width: 0, height: 0,
                        borderLeft: "9px solid transparent", borderRight: "9px solid transparent", borderTop: `9px solid ${N8}`,
                        filter: "drop-shadow(0 3px 3px rgba(0,0,0,0.08))",
                      }} />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Price pin */}
                <motion.div
                  onClick={(e) => { e.stopPropagation(); handleMarkerClick(park.id); }}
                  style={{ position: "absolute", left: "50%", transform: "translate(-50%, -100%)", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center" }}
                  whileTap={{ scale: 0.88 }}
                  animate={isSelected ? { scale: 1.12 } : { scale: 1 }}
                  transition={{ type: "spring", stiffness: 360, damping: 22 }}
                >
                  <div style={{
                    display: "flex", alignItems: "center", gap: 4,
                    paddingLeft: 9, paddingRight: 10, paddingTop: 6, paddingBottom: 6,
                    borderRadius: 12,
                    background: isSelected ? P1 : N8,
                    boxShadow: isSelected ? "0 4px 18px rgba(0,16,129,0.38)" : "0 3px 12px rgba(0,0,0,0.14)",
                    border: isSelected ? "none" : `1px solid ${N6}`,
                    whiteSpace: "nowrap",
                  }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: isSelected ? "rgba(31,237,147,0.85)" : park.zoneColor, flexShrink: 0 }} />
                    <SARSymbol size={9} color={isSelected ? "rgba(255,255,255,0.8)" : N3} />
                    <span style={{ fontSize: 13, fontWeight: 700, fontFamily: "Readex Pro, sans-serif", color: isSelected ? N8 : N1 }}>{park.price}</span>
                    <span style={{ fontSize: 10, color: isSelected ? "rgba(255,255,255,0.65)" : N3, fontFamily: "Inter, sans-serif" }}>/h</span>
                  </div>
                  <div style={{ width: 2.5, height: 10, background: isSelected ? P1 : "#888", borderRadius: 2 }} />
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: isSelected ? P1 : "#888", boxShadow: isSelected ? `0 0 0 3px rgba(0,16,129,0.2)` : "none" }} />
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Status bar — white icons over map */}
      <div
        className="absolute top-0 left-0 right-0 rounded-t-[40px] overflow-hidden"
        style={{ background: "linear-gradient(180deg, rgba(0,16,129,0.55) 0%, transparent 100%)", paddingBottom: 6, zIndex: 10 }}
      >
        <PhoneStatusBar />
      </div>

      {/* Header row: back + search */}
      <div className="absolute left-4 right-4 flex items-center gap-3" style={{ top: 60, zIndex: 10 }}>
        <button
          onClick={onBack}
          className="w-11 h-11 flex items-center justify-center rounded-[7px] shrink-0"
          style={{ background: N8, boxShadow: "0 2px 12px rgba(0,16,129,0.10)", border: `1px solid ${N6}` }}
          aria-label="Go back"
        >
          <ChevronLeft size={20} color={N1} />
        </button>
        <div
          className="flex-1 flex items-center gap-3 px-4 py-3 rounded-full"
          style={{ background: N8, boxShadow: "0 2px 12px rgba(0,16,129,0.10)", border: `1px solid ${N6}` }}
        >
          <Search size={17} color="#4B5563" />
          <input
            className="flex-1 bg-transparent outline-none"
            style={{ color: N1, fontFamily: "Inter, sans-serif", fontSize: 14 }}
            placeholder="Search parking area..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="w-px h-5" style={{ background: N6 }} />
          <Navigation size={17} color={P1} />
        </div>
      </div>

      {/* Layers button */}
      <div className="absolute right-4" style={{ top: 116, zIndex: 10 }}>
        <button
          className="w-11 h-11 flex items-center justify-center rounded-xl"
          style={{ background: N8, boxShadow: "0 2px 10px rgba(0,0,0,0.10)", border: `1px solid ${N6}` }}
        >
          <Layers size={18} color={N3} />
        </button>
      </div>

      {/* Bottom sheet */}
      <div
        className="absolute left-0 right-0 bottom-0 rounded-t-[7px] px-5 pt-4 pb-2"
        style={{ background: N8, boxShadow: "0 -8px 40px rgba(0,16,129,0.10)", border: `1px solid ${N6}`, zIndex: 10 }}
      >
        <div className="w-12 h-1.5 rounded-full mx-auto mb-4" style={{ background: N6 }} />

        <AnimatePresence mode="wait">
          {selectedPark ? (
            <motion.div key={selectedPark.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: selectedPark.zoneColor }} />
                    <span style={{ color: N1, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 16 }}>{selectedPark.name}, {selectedPark.zone}</span>
                  </div>
                  <p style={{ color: N3, fontFamily: "Inter, sans-serif", fontSize: 12, paddingLeft: 18 }}>Gate 1 · Lot No. 202</p>
                </div>
                <span
                  className="px-3 py-1 rounded-full"
                  style={{ background: P1, color: S2, fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700 }}
                >
                  B1 · Green
                </span>
              </div>
              <div className="flex gap-2 mb-3">
                <StatCard icon={<div style={{ width: 8, height: 8, borderRadius: "50%", background: "#00C853" }} />} label="Available" value={`${selectedPark.spots} spots`} />
                <StatCard icon={<Clock size={13} color={N3} />} label="Rate / hr" value={selectedPark.price} valueSuffix={<SARSymbol size={10} color="#212121" />} valuePrefix />
                <StatCard icon={<Zap size={13} color={P1} />} label="EV" value="Ready" />
              </div>
            </motion.div>
          ) : (
            <motion.div key="prompt" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-3 mb-3 px-1 py-2">
              <MapPin size={18} color={P1} />
              <p style={{ color: N3, fontFamily: "Inter, sans-serif", fontSize: 14 }}>Tap a parking marker on the map</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Park tabs */}
        <div className="flex gap-2 mb-3">
          {PARKS.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelected((prev) => (prev === p.id ? null : p.id))}
              className="flex-1 py-2.5 rounded-[7px] transition-all"
              style={
                selected === p.id
                  ? { background: P1_GRAD, color: N8, fontFamily: "Readex Pro, sans-serif", fontWeight: 600, fontSize: 13 }
                  : { background: N7, color: N3, fontFamily: "Inter, sans-serif", fontSize: 13, border: `1px solid ${N6}` }
              }
            >
              {p.name}
            </button>
          ))}
        </div>

        <button
          onClick={onNext}
          className="w-full h-14 rounded-[7px] active:opacity-80 transition-opacity"
          style={{ background: P1_GRAD, color: N8, fontFamily: "Readex Pro, sans-serif", fontWeight: 600, fontSize: 16, boxShadow: "0 8px 28px rgba(0,16,129,0.28)" }}
        >
          Reserve Now
        </button>
        <div className="flex justify-center mt-3">
          <div className="w-32 h-1 rounded-full" style={{ background: N6 }} />
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, valueSuffix, valuePrefix }: { icon: React.ReactNode; label: string; value: string; valueSuffix?: React.ReactNode; valuePrefix?: React.ReactNode }) {
  return (
    <div className="flex-1 flex items-center gap-2 px-3 py-2.5 rounded-[7px]" style={{ background: "#F7F8FC", border: "1px solid #E6E8E8" }}>
      <div className="shrink-0">{icon}</div>
      <div>
        <p style={{ color: "#A3A3A8", fontFamily: "Inter, sans-serif", fontSize: 10 }}>{label}</p>
        <p style={{ color: "#212121", fontFamily: "Readex Pro, sans-serif", fontSize: 13, fontWeight: 600 }}>
          {valuePrefix}
          {value}
          {valueSuffix}
        </p>
      </div>
    </div>
  );
}

function MapCanvas() {
  return (
    <svg width="600" height="900" viewBox="0 0 600 900" fill="none" style={{ display: "block", position: "absolute", top: -60, left: -100 }}>
      <rect width="600" height="900" fill="#eef2ee" />
      <path d="M0 760 Q150 740 300 760 Q450 780 600 760 L600 900 L0 900 Z" fill="#c8e8f4" />
      <path d="M0 775 Q150 755 300 775 Q450 795 600 775" stroke="#85D5EB" strokeWidth="2" fill="none" />
      <rect x="20"  y="440" width="130" height="120" rx="12" fill="#c4e8d0" />
      <rect x="370" y="300" width="80"  height="100" rx="10" fill="#c4e8d0" />
      <rect x="0"   y="155" width="600" height="20" rx="2" fill="#fff" />
      <rect x="0"   y="295" width="600" height="18" rx="2" fill="#fff" />
      <rect x="0"   y="430" width="600" height="20" rx="2" fill="#fff" />
      <rect x="0"   y="565" width="600" height="16" rx="2" fill="#fff" />
      <rect x="0"   y="670" width="600" height="20" rx="2" fill="#fff" />
      <rect x="72"  y="0"   width="20" height="760" rx="2" fill="#fff" />
      <rect x="200" y="0"   width="18" height="760" rx="2" fill="#fff" />
      <rect x="318" y="0"   width="20" height="760" rx="2" fill="#fff" />
      <rect x="450" y="0"   width="16" height="760" rx="2" fill="#fff" />
      <rect x="545" y="0"   width="18" height="760" rx="2" fill="#fff" />
      <rect x="0"   y="80"  width="600" height="10" rx="1" fill="#f0f0f0" />
      <rect x="0"   y="360" width="600" height="10" rx="1" fill="#f0f0f0" />
      <rect x="0"   y="510" width="600" height="10" rx="1" fill="#f0f0f0" />
      <rect x="135" y="0"   width="10" height="760" rx="1" fill="#f0f0f0" />
      <rect x="265" y="0"   width="10" height="760" rx="1" fill="#f0f0f0" />
      <rect x="395" y="0"   width="10" height="760" rx="1" fill="#f0f0f0" />
      {[165, 305, 440, 575, 680].map((y) =>
        Array.from({ length: 10 }).map((_, i) => (
          <rect key={`h${y}-${i}`} x={i * 65} y={y - 1} width={35} height={2} rx={1} fill="#ddd" />
        ))
      )}
      {[82, 209, 328, 459, 554].map((x) =>
        Array.from({ length: 15 }).map((_, i) => (
          <rect key={`v${x}-${i}`} x={x - 1} y={i * 55} width={2} height={28} rx={1} fill="#ddd" />
        ))
      )}
      <text x="100" y="150" fill="#aaa" fontSize="10" fontFamily="Inter, sans-serif">Chesapeake Avenue</text>
      <text x="100" y="290" fill="#aaa" fontSize="10" fontFamily="Inter, sans-serif">Whittier Street</text>
      <text x="340" y="560" fill="#aaa" fontSize="10" fontFamily="Inter, sans-serif">McDowell Street</text>
      <text x="280" y="18"  fill="#aaa" fontSize="10" fontFamily="Inter, sans-serif">Chittenden Avenue</text>
      <text x="280" y="425" fill="#aaa" fontSize="10" fontFamily="Inter, sans-serif">Dresden Street</text>
    </svg>
  );
}
