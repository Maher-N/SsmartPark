import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpDown,
  Clock3,
  LocateFixed,
  MapPin,
  Navigation,
  ScanSearch,
  X,
} from "lucide-react";
import { PhoneStatusBar } from "../components/ui/PhoneStatusBar";
import parkingBg from "../../imports/sven-mieke-lOgR82HSQKM-unsplash.jpg";

const P1 = "#001081";
const P1_GRAD = "linear-gradient(135deg, #001081, #525DC1)";
const S2 = "#1FED93";
const N1 = "#212121";
const N3 = "#59595C";
const N6 = "#E6E8E8";
const N8 = "#FFFFFF";

type ViewMode = "overview" | "live";

export function FindMyCarFlow() {
  const [mode, setMode] = useState<ViewMode>("overview");

  if (mode === "live") {
    return <FindMyCarLiveView onClose={() => setMode("overview")} />;
  }

  return (
    <div
      className="relative size-full overflow-hidden"
      style={{ background: "linear-gradient(180deg, #080E2A 0%, #071A1A 58%, #0A2822 100%)" }}
    >
      <PhoneStatusBar />

      <div className="px-4 pt-2">
        <div
          className="rounded-3xl px-4 py-3"
          style={{
            background: "rgba(255,255,255,0.10)",
            border: "1px solid rgba(255,255,255,0.12)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-3 h-3 rounded-full" style={{ background: S2 }} />
              <span style={{ fontSize: 22, fontWeight: 600, color: N8, fontFamily: "Inter, sans-serif", opacity: 0.95 }}>
                Your location
              </span>
            </div>
            <ArrowUpDown size={17} color="rgba(255,255,255,0.78)" />
          </div>
          <div className="my-2" style={{ borderTop: "1px solid rgba(255,255,255,0.14)" }} />
          <div className="flex items-center gap-2.5">
            <MapPin size={14} color="rgba(255,255,255,0.86)" />
            <span style={{ fontSize: 15, color: "rgba(255,255,255,0.95)", fontFamily: "Inter, sans-serif", fontWeight: 500 }}>
              Park3, Green zone, Lot 202
            </span>
          </div>
        </div>
      </div>

      <div className="relative mx-4 mt-5 rounded-3xl overflow-hidden" style={{ height: 470, border: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.30), rgba(0,0,0,0.08))" }} />

        <div className="absolute left-4 top-6 z-20">
          <div className="rounded-2xl overflow-hidden" style={{ width: 48, border: "1px solid rgba(255,255,255,0.16)", background: "rgba(20,26,40,0.76)" }}>
            {["G", "B1", "B2", "B3"].map((floor) => (
              <div
                key={floor}
                className="flex items-center justify-center"
                style={{
                  height: 48,
                  background: floor === "B1" ? P1_GRAD : "transparent",
                  borderBottom: floor === "B3" ? "none" : "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <span style={{ color: N8, fontSize: 18, fontWeight: floor === "B1" ? 700 : 500 }}>{floor}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute left-[84px] right-6 top-8 bottom-8">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="absolute left-0 right-0" style={{ top: `${i * 20}%`, borderTop: "1px solid rgba(255,255,255,0.14)" }} />
          ))}
          <div className="absolute top-[10%] left-10 text-[32px] text-white/70 font-semibold">199</div>
          <div className="absolute top-[30%] left-10 text-[32px] text-white/70 font-semibold">200</div>
          <div className="absolute top-[50%] left-10 text-[32px] text-white/70 font-semibold">201</div>
          <div className="absolute top-[78%] left-10 text-[32px] text-white/70 font-semibold">203</div>

          <div className="absolute left-[34px] top-[58%] w-[120px] h-[62px] rounded-[50%] bg-white shadow-[0_6px_20px_rgba(0,0,0,0.35)]" />
          <div className="absolute left-[42px] top-[66%] w-[104px] h-[24px] rounded-full bg-[#D9DEE6]" />

          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 260 360" fill="none" preserveAspectRatio="none">
            <path
              d="M206 278 L206 86 C206 58 182 42 162 42"
              stroke={S2}
              strokeWidth="5"
              strokeDasharray="9 8"
              strokeLinecap="round"
            />
          </svg>

          <div className="absolute right-4 top-7 w-14 h-14 rounded-full border-[4px] border-[#1f3d2f] overflow-hidden bg-white">
            <img
              src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=120&q=80&auto=format&fit=crop"
              alt=""
              className="size-full object-cover"
            />
          </div>
          <div className="absolute right-[66px] top-[214px] w-8 h-8 rounded-full flex items-center justify-center" style={{ background: S2 }}>
            <div className="w-4 h-4 rounded-full border-2 border-[#0A3E2A]" />
          </div>
          <div className="absolute right-[58px] top-[300px] w-8 h-8 rounded-full flex items-center justify-center" style={{ background: S2 }}>
            <LocateFixed size={18} color="#0A3E2A" />
          </div>
        </div>
      </div>

      <div className="absolute left-4 right-4 bottom-4 rounded-3xl p-4" style={{ background: "rgba(21,21,26,0.78)", border: "1px solid rgba(255,255,255,0.12)", backdropFilter: "blur(14px)" }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <Navigation size={18} color="rgba(255,255,255,0.86)" />
            <p style={{ color: N8, margin: 0, fontSize: 30, fontWeight: 600 }}>10 min</p>
            <span style={{ color: "rgba(255,255,255,0.56)", fontSize: 16 }}>-</span>
            <p style={{ color: N8, margin: 0, fontSize: 30, fontWeight: 700 }}>550 m</p>
          </div>
          <X size={18} color="rgba(255,255,255,0.7)" />
        </div>

        <div className="flex gap-2.5">
          <button
            type="button"
            className="flex-1 rounded-full h-12 flex items-center justify-center gap-2"
            style={{ background: P1_GRAD, color: N8, border: "none" }}
          >
            <Navigation size={17} color={N8} />
            <span style={{ fontWeight: 700 }}>Start</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("live")}
            className="flex-1 rounded-full h-12 flex items-center justify-center gap-2"
            style={{ background: "rgba(255,255,255,0.10)", color: N8, border: "1.5px solid rgba(255,255,255,0.34)" }}
          >
            <ScanSearch size={17} color={N8} />
            <span style={{ fontWeight: 700 }}>Live view</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function FindMyCarLiveView({ onClose }: { onClose: () => void }) {
  return (
    <div className="relative size-full overflow-hidden">
      <img src={parkingBg} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0" style={{ background: "rgba(0,4,24,0.28)" }} />

      <div className="absolute top-0 left-0 right-0">
        <PhoneStatusBar />
      </div>

      <div className="absolute left-4 right-4 top-14 z-20">
        <div
          className="rounded-3xl px-4 py-3 flex items-center justify-between"
          style={{
            background: "rgba(22,22,24,0.78)",
            border: "1px solid rgba(255,255,255,0.14)",
            backdropFilter: "blur(14px)",
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full flex items-center justify-center" style={{ background: "rgba(31,237,147,0.25)" }}>
              <MapPin size={20} color={S2} />
            </div>
            <div>
              <p style={{ margin: 0, color: "rgba(255,255,255,0.68)", fontSize: 13 }}>Going to</p>
              <p style={{ margin: 0, color: N8, fontSize: 18, fontWeight: 700 }}>Park3, Green zone, Lot 202</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)" }}
            aria-label="Close live view"
          >
            <X size={17} color={N8} />
          </button>
        </div>
      </div>

      <div className="absolute right-10 top-[35%] z-20">
        <motion.div
          className="w-[108px] h-[130px] rounded-[58px_58px_58px_14px] rotate-45 flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #52A84A 0%, #70BD5F 100%)" }}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="-rotate-45 text-center">
            <MapPin size={26} color="white" className="mx-auto mb-1" />
            <p style={{ color: N8, margin: 0, fontSize: 33, fontWeight: 700, lineHeight: 1 }}>202</p>
          </div>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-[182px] h-[180px] pointer-events-none">
        <svg className="absolute inset-0 size-full" viewBox="0 0 390 180" fill="none" preserveAspectRatio="none">
          <path d="M160 180 C170 134 186 90 220 44 C236 24 250 12 270 2 L180 2 C166 11 155 22 145 38 C124 73 110 120 102 180 Z" fill="rgba(132, 201, 116, 0.33)" />
        </svg>
        {[0, 1].map((i) => (
          <motion.div
            key={i}
            className="absolute left-1/2 -translate-x-1/2 w-16 h-16"
            style={{ bottom: 10 + i * 30 }}
            animate={{ opacity: [0.25, 1, 0.25], y: [0, -8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.25 }}
          >
            <svg viewBox="0 0 64 64" fill="none" className="size-full">
              <path d="M12 38L32 22L52 38" stroke={S2} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
        ))}
      </div>

      <div className="absolute left-4 right-4 bottom-8 rounded-3xl px-4 py-3" style={{ background: "rgba(21,21,26,0.78)", border: "1px solid rgba(255,255,255,0.12)", backdropFilter: "blur(14px)" }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Navigation size={18} color={N8} />
            <div>
              <p style={{ margin: 0, color: N8, fontSize: 34, fontWeight: 700, lineHeight: 1 }}>1.2 km</p>
              <p style={{ margin: "4px 0 0", color: "rgba(255,255,255,0.78)", fontSize: 20 }}>Turn right</p>
            </div>
          </div>

          <div className="h-16" style={{ borderLeft: "1px solid rgba(255,255,255,0.20)" }} />

          <div className="flex items-center gap-4">
            <div>
              <p style={{ margin: 0, color: "rgba(255,255,255,0.62)", fontSize: 15 }}>Arrival</p>
              <p style={{ margin: "4px 0 0", color: N8, fontSize: 27, fontWeight: 700 }}>12:45</p>
            </div>
            <div>
              <p style={{ margin: 0, color: "rgba(255,255,255,0.62)", fontSize: 15 }}>Time</p>
              <p style={{ margin: "4px 0 0", color: N8, fontSize: 27, fontWeight: 700 }}>5 min</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-2 inset-x-0 flex justify-center">
        <div className="w-32 h-1 rounded-full" style={{ background: "rgba(255,255,255,0.55)" }} />
      </div>
    </div>
  );
}
