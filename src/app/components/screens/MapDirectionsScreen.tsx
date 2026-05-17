import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, Navigation, Clock, CheckCircle, RotateCcw } from "lucide-react";
import { PhoneStatusBar } from "../ui/PhoneStatusBar";

// Google Maps style transportation icons
function DriveIcon({ color }: { color: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={color}>
      <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L4 11v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h10v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-1.08-4.99zM6.85 7h10.29l.94 4H5.91l.94-4z" />
      <circle cx="7.5" cy="14.5" r="1.5" />
      <circle cx="16.5" cy="14.5" r="1.5" />
    </svg>
  );
}
function WalkIcon({ color }: { color: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={color}>
      <circle cx="13.49" cy="3.48" r="1.5" />
      <path d="M9 6.76L7 16H9l1-4 2 2v6h2v-7.5l-2.13-2L12.5 8c1 1.17 2.63 2 4.5 2V8c-1.63 0-3-.83-3.87-2.12L12 4.5c-.37-.31-.83-.5-1.3-.5-.37 0-.75.09-1.1.29L6 6.3V11h2V7.66l1-.9z" />
    </svg>
  );
}
function BikeIcon({ color }: { color: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={color}>
      <path d="M15.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM5 12c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm0 8.5c-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5 3.5 1.6 3.5 3.5-1.6 3.5-3.5 3.5zm5.8-10l2.4-2.4.8.8c1.3 1.3 3 2.1 5 2.1V9c-1.5 0-2.7-.6-3.6-1.5l-1.9-1.9c-.5-.4-1-.6-1.5-.6s-1 .2-1.3.6L7.8 8.4C7.4 8.8 7 9.4 7 10c0 .6.4 1.2.8 1.6l2.2 2.2v4.2h2v-5.4l-1.2-1.1zM19 12c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm0 8.5c-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5 3.5 1.6 3.5 3.5-1.6 3.5-3.5 3.5z" />
    </svg>
  );
}

const TRAVEL_MODES = [
  { id: "drive", Icon: DriveIcon, label: "Drive", time: "4 min", dist: "1.2 km" },
  { id: "walk",  Icon: WalkIcon,  label: "Walk",  time: "18 min", dist: "1.2 km" },
  { id: "bike",  Icon: BikeIcon,  label: "Bike",  time: "7 min",  dist: "1.2 km" },
];

// EDS tokens
const P1      = "#001081";
const P1_GRAD = "linear-gradient(135deg, #001081, #525DC1)";
const S2      = "#1FED93";
const N1      = "#212121";
const N3      = "#59595C";
const N6      = "#E6E8E8";
const N8      = "#FFFFFF";

// Waypoints along the bezier route path (sampled at equal intervals)
const WAYPOINTS = [
  { x: 196, y: 590 },
  { x: 198, y: 558 },
  { x: 202, y: 525 },
  { x: 203, y: 490 },
  { x: 200, y: 460 },
  { x: 194, y: 430 },
  { x: 188, y: 405 },
  { x: 180, y: 380 },
  { x: 172, y: 355 },
  { x: 166, y: 325 },
  { x: 163, y: 295 },
  { x: 161, y: 265 },
  { x: 161, y: 238 },
  { x: 162, y: 215 },
  { x: 165, y: 198 },
];

const TURN_INSTRUCTIONS = [
  { pct: 0, text: "Head north on Chesapeake Ave", icon: "↑" },
  { pct: 0.3, text: "Turn left on Whittier St", icon: "←" },
  { pct: 0.6, text: "Turn right toward Gate 1", icon: "→" },
  { pct: 0.88, text: "Destination on your right", icon: "↑" },
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function getDotPos(progress: number) {
  const total = WAYPOINTS.length - 1;
  const scaled = progress * total;
  const idx = Math.min(Math.floor(scaled), total - 1);
  const t = scaled - idx;
  const a = WAYPOINTS[idx];
  const b = WAYPOINTS[Math.min(idx + 1, total)];
  return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) };
}

type NavState = "idle" | "navigating" | "arrived";

interface Props {
  onBack: () => void;
  embedded?: boolean;
}

export function MapDirectionsScreen({ onBack, embedded = false }: Props) {
  const [mode, setMode] = useState("drive");
  const [navState, setNavState] = useState<NavState>("idle");
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const DURATION = 5000; // 5 seconds

  const selected = TRAVEL_MODES.find((m) => m.id === mode)!;
  const dotPos = getDotPos(progress);

  // Remaining distance and turn instruction
  const remainingKm = ((1 - progress) * 1.2).toFixed(2);
  const currentInstruction = TURN_INSTRUCTIONS.reduce(
    (acc, ins) => (progress >= ins.pct ? ins : acc),
    TURN_INSTRUCTIONS[0]
  );

  const startNavigation = () => {
    setNavState("navigating");
    setProgress(0);
    startTimeRef.current = null;

    const animate = (ts: number) => {
      if (!startTimeRef.current) startTimeRef.current = ts;
      const elapsed = ts - startTimeRef.current;
      const p = Math.min(elapsed / DURATION, 1);
      setProgress(p);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setNavState("arrived");
      }
    };
    rafRef.current = requestAnimationFrame(animate);
  };

  const resetNav = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setNavState("idle");
    setProgress(0);
  };

  useEffect(() => {
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, []);

  return (
    <div className={`relative size-full overflow-hidden ${embedded ? "" : "rounded-[40px]"}`} style={{ background: "#e8efe8" }}>

      {/* Map fills entire background */}
      <MapBg />

      {/* Route + markers SVG overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 393 852" fill="none" preserveAspectRatio="none">
          {/* Route glow */}
          <path
            d="M 196 590 C 197 555 201 522 202 488 C 202 458 195 434 188 405 C 179 373 168 347 164 318 C 161 290 161 260 161 238 C 161 220 162 210 165 198"
            stroke={P1}
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.12"
          />
          {/* Route solid */}
          <path
            d="M 196 590 C 197 555 201 522 202 488 C 202 458 195 434 188 405 C 179 373 168 347 164 318 C 161 290 161 260 161 238 C 161 220 162 210 165 198"
            stroke={P1}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={navState === "idle" ? "16 10" : "none"}
            opacity={navState === "idle" ? 1 : 0.3}
          />
          {/* Animated progress stroke */}
          {navState === "navigating" && (
            <path
              d="M 196 590 C 197 555 201 522 202 488 C 202 458 195 434 188 405 C 179 373 168 347 164 318 C 161 290 161 260 161 238 C 161 220 162 210 165 198"
              stroke={S2}
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={`${progress * 430} 1000`}
            />
          )}
          {navState === "arrived" && (
            <path
              d="M 196 590 C 197 555 201 522 202 488 C 202 458 195 434 188 405 C 179 373 168 347 164 318 C 161 290 161 260 161 238 C 161 220 162 210 165 198"
              stroke="#00C853"
              strokeWidth="5"
              strokeLinecap="round"
            />
          )}

          {/* User dot */}
          <circle cx={dotPos.x} cy={dotPos.y} r="20" fill="rgba(0,16,129,0.12)" />
          <circle cx={dotPos.x} cy={dotPos.y} r="12" fill="rgba(0,16,129,0.25)" />
          <circle cx={dotPos.x} cy={dotPos.y} r="8" fill={P1} stroke="#fff" strokeWidth="3" />
          {navState === "navigating" && (
            <motion.circle
              cx={dotPos.x} cy={dotPos.y} r="16"
              fill="none" stroke={P1} strokeWidth="2"
              animate={{ r: [12, 28], opacity: [0.8, 0] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
          )}

          {/* Destination P pin */}
          <path
            d="M 165 198 C 165 198 140 173 140 155 C 140 140.07 151.19 128 165 128 C 178.81 128 190 140.07 190 155 C 190 173 165 198 165 198 Z"
            fill={navState === "arrived" ? "#00C853" : P1}
          />
          <circle cx="165" cy="154" r="16" fill="#fff" />
          <text x="165" y="160" textAnchor="middle" fill={navState === "arrived" ? "#00C853" : P1} fontSize="16" fontFamily="sans-serif" fontWeight="900">
            {navState === "arrived" ? "✓" : "P"}
          </text>
        </svg>
      </div>

      {/* Top gradient */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 100%)", height: 200 }}
      />

      {/* Status bar */}
      {!embedded && (
        <div className="absolute top-0 left-0 right-0">
          <PhoneStatusBar dark />
        </div>
      )}

      {/* IDLE — top back + destination */}
      <AnimatePresence>
        {navState === "idle" && (
          <motion.div
            className="absolute left-4 right-4 flex items-start gap-3"
            style={{ top: 52 }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <button
              onClick={onBack}
              className="w-11 h-11 flex items-center justify-center rounded-[7px] shrink-0 mt-0.5"
              style={{ background: N8, boxShadow: "0 2px 12px rgba(0,0,0,0.12)", border: `1px solid ${N6}` }}
            >
              <ChevronLeft size={20} color={N1} />
            </button>
            <div
              className="flex-1 rounded-[7px] px-4 py-2.5"
              style={{ background: N8, boxShadow: "0 4px 16px rgba(0,16,129,0.12)", border: `1px solid ${N6}` }}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style={{ background: "#EDEFFE" }}>
                    <span style={{ color: P1, fontSize: 12, fontWeight: 900 }}>P</span>
                  </div>
                  <div className="min-w-0">
                    <p style={{ color: N1, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 14 }}>Lot 202 · Park3</p>
                    <p style={{ color: N3, fontFamily: "Inter, sans-serif", fontSize: 11 }}>Green zone · Gate 1</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full shrink-0" style={{ background: P1, color: S2, fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700 }}>B1</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* NAVIGATING — top instruction bar */}
      <AnimatePresence>
        {navState === "navigating" && (
          <motion.div
            className="absolute left-0 right-0"
            style={{ top: 0 }}
            initial={{ y: -120 }} animate={{ y: 0 }} exit={{ y: -120 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div
              className="px-5 pt-12 pb-4"
              style={{ background: P1_GRAD, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 }}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0" style={{ background: "rgba(255,255,255,0.18)" }}>
                  <span style={{ fontSize: 26 }}>{currentInstruction.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p style={{ color: "rgba(255,255,255,0.65)", fontFamily: "Inter, sans-serif", fontSize: 11, marginBottom: 2 }}>{remainingKm} km remaining</p>
                  <p style={{ color: N8, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 18, lineHeight: 1.2 }}>{currentInstruction.text}</p>
                </div>
              </div>
              <div className="mt-3 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.2)" }}>
                <motion.div className="h-full rounded-full" style={{ background: S2, width: `${progress * 100}%` }} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BOTTOM PANEL — idle */}
      <AnimatePresence>
        {navState === "idle" && (
          <motion.div
            className="absolute bottom-0 left-0 right-0 rounded-t-[7px] px-5 pt-4 pb-2"
            style={{ background: N8, boxShadow: "0 -8px 32px rgba(0,16,129,0.10)", border: `1px solid ${N6}` }}
            initial={{ y: 200 }} animate={{ y: 0 }} exit={{ y: 200 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
          >
            <div className="w-10 h-1.5 rounded-full mx-auto mb-4" style={{ background: N6 }} />

            {/* ETA */}
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-[7px] mb-4" style={{ background: "#EDEFFE" }}>
              <Clock size={16} color={P1} />
              <p style={{ color: P1, fontFamily: "Readex Pro, sans-serif", fontWeight: 600, fontSize: 15 }}>
                {selected.time} · {selected.dist} away
              </p>
            </div>

            {/* Travel modes */}
            <div className="flex gap-2 mb-4">
              {TRAVEL_MODES.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className="flex-1 flex flex-col items-center justify-center gap-1.5 rounded-[7px] transition-all"
                  style={{ paddingTop: 10, paddingBottom: 10, background: mode === m.id ? P1 : "#F7F8FC", border: mode === m.id ? "none" : `1.5px solid ${N6}` }}
                >
                  <m.Icon color={mode === m.id ? N8 : N3} />
                  <span style={{ fontSize: 11, fontFamily: "Inter, sans-serif", color: mode === m.id ? N8 : N3, fontWeight: mode === m.id ? 600 : 400 }}>
                    {m.label}
                  </span>
                </button>
              ))}
            </div>

            <button
              onClick={startNavigation}
              className="w-full h-14 rounded-[7px] flex items-center justify-center gap-2 active:opacity-80"
              style={{ background: P1_GRAD, color: N8, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 16, boxShadow: "0 8px 28px rgba(0,16,129,0.28)" }}
            >
              <Navigation size={18} strokeWidth={2} />
              Start Navigation
            </button>
            <div className="flex justify-center mt-3">
              <div className="w-32 h-1 rounded-full" style={{ background: N6 }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BOTTOM PANEL — navigating */}
      <AnimatePresence>
        {navState === "navigating" && (
          <motion.div
            className="absolute bottom-0 left-0 right-0 rounded-t-[7px] px-5 py-4"
            style={{ background: P1, boxShadow: "0 -8px 32px rgba(0,16,129,0.35)" }}
            initial={{ y: 200 }} animate={{ y: 0 }} exit={{ y: 200 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p style={{ color: "rgba(255,255,255,0.55)", fontFamily: "Inter, sans-serif", fontSize: 11, marginBottom: 2 }}>ETA</p>
                <p style={{ color: N8, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 22 }}>
                  {Math.round((1 - progress) * 4) + 1} min
                </p>
              </div>
              <div className="text-center">
                <p style={{ color: "rgba(255,255,255,0.55)", fontFamily: "Inter, sans-serif", fontSize: 11, marginBottom: 2 }}>Remaining</p>
                <p style={{ color: N8, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 22 }}>{remainingKm} km</p>
              </div>
              <button
                onClick={resetNav}
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ background: "#D32F2F" }}
              >
                <span style={{ color: N8, fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 600 }}>END</span>
              </button>
            </div>
            <div className="flex justify-center mt-3">
              <div className="w-32 h-1 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ARRIVED overlay */}
      <AnimatePresence>
        {navState === "arrived" && (
          <motion.div className="absolute inset-0 flex flex-col items-center justify-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Arrived banner */}
            <motion.div
              className="absolute left-4 right-4"
              style={{ top: 68 }}
              initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", delay: 0.1, stiffness: 320, damping: 28 }}
            >
              <div
                className="rounded-[7px] px-5 py-4 flex items-center gap-4"
                style={{ background: N8, boxShadow: "0 8px 28px rgba(0,16,129,0.18)", border: `1px solid ${N6}` }}
              >
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0" style={{ background: S2 }}>
                  <CheckCircle size={30} color={P1} strokeWidth={2.5} />
                </div>
                <div>
                  <p style={{ color: N1, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 18 }}>You have arrived!</p>
                  <p style={{ color: N3, fontFamily: "Inter, sans-serif", fontSize: 13 }}>Park3 · Lot 202 · Gate 1</p>
                </div>
              </div>
            </motion.div>

            {/* Arrived bottom panel */}
            <motion.div
              className="w-full rounded-t-[7px] px-5 pt-5 pb-3"
              style={{ background: N8, boxShadow: "0 -8px 32px rgba(0,16,129,0.10)", border: `1px solid ${N6}` }}
              initial={{ y: 260 }} animate={{ y: 0 }}
              transition={{ type: "spring", delay: 0.15, stiffness: 280, damping: 28 }}
            >
              <div className="w-10 h-1.5 rounded-full mx-auto mb-4" style={{ background: N6 }} />

              <div className="flex gap-3 mb-5">
                {[
                  { label: "Travel time", value: "4 min" },
                  { label: "Distance",    value: "1.2 km" },
                  { label: "Spot",        value: "B1 · Green" },
                ].map((s) => (
                  <div key={s.label} className="flex-1 rounded-[7px] px-3 py-3 text-center" style={{ background: "#EDEFFE" }}>
                    <p style={{ color: N3, fontFamily: "Inter, sans-serif", fontSize: 10, marginBottom: 3 }}>{s.label}</p>
                    <p style={{ color: P1, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 14 }}>{s.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3 px-4 py-3.5 rounded-[7px] mb-4" style={{ background: "#EDEFFE" }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: P1 }}>
                  <span style={{ color: N8, fontSize: 16, fontWeight: 900 }}>P</span>
                </div>
                <div className="flex-1">
                  <p style={{ color: N1, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 15 }}>Lot 202 · Green zone</p>
                  <p style={{ color: N3, fontFamily: "Inter, sans-serif", fontSize: 12 }}>Gate 1 · Ground floor · Spot B1</p>
                </div>
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#00C853" }} />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={resetNav}
                  className="flex-1 h-12 rounded-[7px] flex items-center justify-center gap-2"
                  style={{ background: "#F7F8FC", color: N1, border: `1px solid ${N6}`, fontFamily: "Inter, sans-serif" }}
                >
                  <RotateCcw size={16} />
                  <span style={{ fontSize: 14, fontWeight: 500 }}>Retry</span>
                </button>
                <button
                  onClick={onBack}
                  className="flex-1 h-12 rounded-[7px] flex items-center justify-center gap-2"
                  style={{ background: P1_GRAD, color: N8, fontFamily: "Readex Pro, sans-serif", fontWeight: 600, boxShadow: "0 8px 28px rgba(0,16,129,0.28)" }}
                >
                  <CheckCircle size={16} strokeWidth={2} />
                  <span style={{ fontSize: 14 }}>Done</span>
                </button>
              </div>
              <div className="flex justify-center mt-3">
                <div className="w-32 h-1 rounded-full" style={{ background: N6 }} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Simple clean map background — roads only
function MapBg() {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 393 852" fill="none" preserveAspectRatio="xMidYMid slice">
      <rect width="393" height="852" fill="#eef2ee" />
      {/* Water */}
      <path d="M0 780 Q100 762 196 780 Q293 798 393 780 L393 852 L0 852Z" fill="#c8e8f4" />
      {/* Park */}
      <rect x="20" y="460" width="100" height="90" rx="10" fill="#c4e8d0" />
      <rect x="270" y="200" width="70" height="80" rx="8" fill="#c4e8d0" />
      {/* Horizontal roads */}
      {[120, 220, 340, 460, 590, 700].map((y) => (
        <rect key={y} x="0" y={y - 8} width="393" height="16" rx="2" fill="#fff" />
      ))}
      {/* Vertical roads */}
      {[68, 155, 240, 325, 390].map((x) => (
        <rect key={x} x={x - 7} y="0" width="14" height="852" rx="2" fill="#fff" />
      ))}
      {/* Dashes */}
      {[120, 220, 340, 460, 590, 700].map((y) =>
        Array.from({ length: 8 }).map((_, i) => (
          <rect key={`h${y}-${i}`} x={i * 54 + 5} y={y - 1} width={28} height={2} rx={1} fill="#ddd" />
        ))
      )}
      {[68, 155, 240, 325, 390].map((x) =>
        Array.from({ length: 16 }).map((_, i) => (
          <rect key={`v${x}-${i}`} x={x - 1} y={i * 57 + 4} width={2} height={28} rx={1} fill="#ddd" />
        ))
      )}
      {/* Building blocks */}
      {[
        [20, 130, 38, 85], [78, 130, 70, 85], [162, 130, 72, 85],
        [248, 130, 70, 85], [20, 232, 38, 100], [78, 232, 70, 100],
        [162, 232, 72, 100], [248, 232, 70, 65], [330, 232, 55, 65],
        [20, 352, 38, 100], [78, 352, 70, 100], [162, 352, 140, 100],
        [248, 352, 70, 100], [330, 352, 55, 100],
      ].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx={4} fill="#e0e8e0" />
      ))}
    </svg>
  );
}
