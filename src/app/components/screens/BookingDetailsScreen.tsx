import { useState } from "react";
import { ChevronLeft, Zap, Accessibility } from "lucide-react";
import { PhoneStatusBar } from "../ui/PhoneStatusBar";

// EDS tokens
const P1      = "#001081";
const P1_GRAD = "linear-gradient(135deg, #001081, #525DC1)";
const S2      = "#1FED93";
const N1      = "#212121";
const N3      = "#59595C";
const N4      = "#A3A3A8";
const N6      = "#E6E8E8";
const N7      = "#F2F2F2";
const N8      = "#FFFFFF";
const BG      = "#F7F8FC";

const FLOORS    = [
  { id: "GF", label: "GF", full: false },
  { id: "B1", label: "B1", full: true  },
  { id: "B2", label: "B2", full: false },
  { id: "B3", label: "B3", full: false },
];
const DURATIONS = ["1h", "2h", "3h", "4h", "Full day"];

interface Props { onNext: () => void; onBack: () => void; }

export function BookingDetailsScreen({ onNext, onBack }: Props) {
  const [floor, setFloor]             = useState("GF");
  const [isEV, setIsEV]               = useState(false);
  const [isAccessible, setAccessible] = useState(false);
  const [plate, setPlate]             = useState("8273KDB");
  const [date, setDate]               = useState("2026-04-20");
  const [time, setTime]               = useState("12:00");
  const [duration, setDuration]       = useState("2h");

  return (
    <div className="relative size-full overflow-hidden rounded-[40px] flex flex-col" style={{ background: BG }}>

      {/* Blue gradient header */}
      <div style={{ background: P1_GRAD, borderRadius: "40px 40px 0 0" }}>
        <PhoneStatusBar />
        <div className="flex items-center justify-between px-5 pt-0.5 pb-3">
          <button
            onClick={onBack}
            className="w-9 h-9 flex items-center justify-center rounded-[7px]"
            style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)" }}
            aria-label="Go back"
          >
            <ChevronLeft size={18} color={N8} />
          </button>
          <p style={{ color: N8, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 17 }}>Booking Details</p>
          <div className="w-9" />
        </div>
      </div>

      {/* Scrollable form */}
      <div className="flex-1 overflow-y-auto px-5 py-4" style={{ WebkitOverflowScrolling: "touch" }}>
        <div className="flex flex-col gap-4">

          {/* Floor selector */}
          <section>
            <Label>Select Floor</Label>
            <div className="flex gap-2 mt-1.5">
              {FLOORS.map((f) => {
                const isSelected = floor === f.id && !f.full;
                return (
                  <div key={f.id} className="flex-1 relative">
                    <button
                      disabled={f.full}
                      onClick={() => !f.full && setFloor(f.id)}
                      className="w-full h-9 rounded-full transition-all"
                      style={
                        f.full
                          ? { background: N7, color: N4, cursor: "not-allowed", border: `1px solid ${N6}`, fontFamily: "Inter, sans-serif", fontSize: 13 }
                          : isSelected
                          ? { background: P1_GRAD, color: N8, fontFamily: "Readex Pro, sans-serif", fontSize: 13, fontWeight: 700, border: "none", boxShadow: "0 4px 14px rgba(0,16,129,0.25)" }
                          : { background: N8, color: N1, fontFamily: "Inter, sans-serif", fontSize: 13, border: `1px solid ${N6}` }
                      }
                    >
                      {f.label}
                    </button>
                    {f.full && (
                      <span
                        className="absolute -top-2 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-full"
                        style={{ background: "#D32F2F", color: N8, fontFamily: "Inter, sans-serif", fontSize: 8, fontWeight: 700, whiteSpace: "nowrap" }}
                      >
                        Full
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <Divider />

          {/* EV toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#EDEFFE" }}>
                <Zap size={15} color={P1} />
              </div>
              <span style={{ color: N1, fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 14 }}>Electric car?</span>
            </div>
            <Toggle active={isEV} onToggle={() => setIsEV(!isEV)} />
          </div>

          {/* Accessible toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#EDEFFE" }}>
                <Accessibility size={15} color={P1} />
              </div>
              <span style={{ color: N1, fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 14 }}>Accessible parking?</span>
            </div>
            <Toggle active={isAccessible} onToggle={() => setAccessible(!isAccessible)} />
          </div>

          <Divider />

          {/* Plate number */}
          <section>
            <Label>Plate Number</Label>
            <InputField>
              <input
                className="flex-1 bg-transparent outline-none"
                style={{ color: N1, fontFamily: "Inter, sans-serif", fontSize: 14, letterSpacing: 1 }}
                value={plate}
                onChange={(e) => setPlate(e.target.value)}
                placeholder="Enter plate number"
              />
            </InputField>
          </section>

          {/* Date & Time */}
          <div className="flex gap-2.5">
            <section className="flex-1">
              <Label>Date</Label>
              <InputField>
                <input
                  type="date"
                  className="flex-1 bg-transparent outline-none min-w-0"
                  style={{ color: N1, fontFamily: "Inter, sans-serif", fontSize: 13, width: "100%" }}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </InputField>
            </section>
            <section className="flex-1">
              <Label>Time</Label>
              <InputField>
                <input
                  type="time"
                  className="flex-1 bg-transparent outline-none min-w-0"
                  style={{ color: N1, fontFamily: "Inter, sans-serif", fontSize: 13, width: "100%" }}
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              </InputField>
            </section>
          </div>

          {/* Duration */}
          <section>
            <Label>Duration</Label>
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {DURATIONS.map((d) => (
                <button
                  key={d}
                  onClick={() => setDuration(d)}
                  className="px-4 h-8 rounded-full transition-all"
                  style={
                    duration === d
                      ? { background: P1_GRAD, color: N8, fontFamily: "Readex Pro, sans-serif", fontSize: 13, fontWeight: 600, boxShadow: "0 4px 12px rgba(0,16,129,0.22)" }
                      : { background: N8, color: N3, fontFamily: "Inter, sans-serif", fontSize: 13, border: `1px solid ${N6}` }
                  }
                >
                  {d}
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Next button */}
      <div className="px-5 pb-3 pt-2.5" style={{ borderTop: `1px solid ${N6}`, background: N8 }}>
        <button
          onClick={onNext}
          className="w-full h-12 rounded-[7px] transition-opacity active:opacity-80"
          style={{ background: P1_GRAD, color: N8, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 15, boxShadow: "0 8px 24px rgba(0,16,129,0.26)" }}
        >
          Next
        </button>
        <div className="flex justify-center mt-2">
          <div className="w-32 h-1 rounded-full" style={{ background: N6 }} />
        </div>
      </div>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ color: N4, fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 11, marginBottom: 5, textTransform: "uppercase", letterSpacing: 0.6 }}>
      {children}
    </p>
  );
}
function Divider() {
  return <div style={{ height: 1, background: N6 }} />;
}
function InputField({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex items-center px-3.5 h-10 rounded-xl"
      style={{ background: N8, border: `1px solid ${N6}`, boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}
    >
      {children}
    </div>
  );
}
function Toggle({ active, onToggle }: { active: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className="w-12 h-6 rounded-full relative transition-all duration-300 shrink-0"
      style={{ background: active ? S2 : N6 }}
      aria-label="Toggle"
    >
      <span
        className="absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all duration-300"
        style={{ left: active ? "calc(100% - 22px)" : "2px", boxShadow: "0 1px 3px rgba(0,0,0,0.15)" }}
      />
    </button>
  );
}
