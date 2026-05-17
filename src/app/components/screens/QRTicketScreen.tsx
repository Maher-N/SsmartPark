import { ChevronLeft, Navigation, Scan, CalendarDays, Clock, Car, Layers, MapPin, Tag } from "lucide-react";
import { PhoneStatusBar } from "../ui/PhoneStatusBar";
import { SARSymbol } from "../ui/SARSymbol";

// EDS tokens
const P1      = "#001081";
const P1_GRAD = "linear-gradient(135deg, #001081, #525DC1)";
const S2      = "#1FED93";
const S2_DARK = "#10774A";
const N1      = "#212121";
const N2      = "#424242";
const N3      = "#59595C";
const N4      = "#A3A3A8";
const N6      = "#E6E8E8";
const N8      = "#FFFFFF";
const BG      = "#F7F8FC";

// Deterministic QR pattern
const QR_PATTERN = [
  [1,1,1,1,1,1,1,0,1,0,1,1,0,0,1,1,1,1,1,1,1],
  [1,0,0,0,0,0,1,0,0,1,1,0,0,0,1,0,0,0,0,0,1],
  [1,0,1,1,1,0,1,0,1,0,0,1,1,0,1,0,1,1,1,0,1],
  [1,0,1,1,1,0,1,0,0,0,1,0,1,0,1,0,1,1,1,0,1],
  [1,0,1,1,1,0,1,0,1,1,0,1,0,0,1,0,1,1,1,0,1],
  [1,0,0,0,0,0,1,0,0,0,1,1,0,0,1,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
  [0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0],
  [1,1,0,1,1,0,1,1,0,1,1,0,0,1,1,0,1,1,0,1,0],
  [0,1,0,0,1,1,0,1,0,0,1,0,1,1,0,1,0,0,1,1,0],
  [1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1],
  [0,0,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],
  [1,1,0,0,1,1,1,0,0,1,0,1,1,0,1,1,1,0,0,1,1],
  [0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0],
  [1,1,1,1,1,1,1,0,0,1,0,1,0,0,1,1,1,1,1,1,1],
  [1,0,0,0,0,0,1,0,1,0,1,0,1,0,1,0,0,0,0,0,1],
  [1,0,1,1,1,0,1,0,0,1,0,1,0,0,1,0,1,1,1,0,1],
  [1,0,1,1,1,0,1,0,1,0,1,0,0,1,1,0,1,1,1,0,1],
  [1,0,1,1,1,0,1,0,0,1,1,0,1,0,1,0,1,1,1,0,1],
  [1,0,0,0,0,0,1,0,1,0,0,1,0,0,1,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,0,0,1,0,0,1,0,1,1,1,1,1,1,1],
];

function QRCode({ size }: { size: number }) {
  const cells = 21;
  const cell = size / cells;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {QR_PATTERN.flatMap((row, r) =>
        row.map((val, c) =>
          val ? (
            <rect key={`${r}-${c}`} x={c * cell} y={r * cell} width={cell - 0.6} height={cell - 0.6} rx={1} fill={P1} />
          ) : null
        )
      )}
    </svg>
  );
}

interface Props {
  onBack: () => void;
  onDirections: () => void;
  onLiveView: () => void;
}

export function QRTicketScreen({ onBack, onDirections, onLiveView }: Props) {
  return (
    <div className="relative size-full overflow-hidden rounded-[40px] flex flex-col" style={{ background: BG }}>

      {/* Blue gradient header */}
      <div style={{ background: P1_GRAD, borderRadius: "40px 40px 0 0" }}>
        <PhoneStatusBar />
        <div className="flex items-center justify-between px-5 pt-1 pb-4">
          <button
            onClick={onBack}
            className="w-11 h-11 flex items-center justify-center rounded-[7px]"
            style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)" }}
            aria-label="Go back"
          >
            <ChevronLeft size={20} color={N8} />
          </button>
          <p style={{ color: N8, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 20 }}>Parking Ticket</p>
          <div className="w-11" />
        </div>
      </div>

      {/* Ticket body */}
      <div className="flex-1 flex flex-col px-4 py-3 gap-3">

        {/* Ticket card */}
        <div
          className="flex flex-col rounded-[7px] overflow-hidden"
          style={{ background: N8, border: `1px solid ${N6}`, boxShadow: "0 4px 16px rgba(0,16,129,0.12)" }}
        >
          {/* Blue header */}
          <div className="flex items-center justify-between px-5 py-3.5" style={{ background: P1_GRAD }}>
            <div className="flex items-center gap-2">
              <MapPin size={22} color={S2} strokeWidth={2} />
              <div>
                <p style={{ color: N8, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 15 }}>Lot No. 202 · Park3</p>
                <p style={{ color: "rgba(255,255,255,0.65)", fontFamily: "Inter, sans-serif", fontSize: 11 }}>Green zone · Gate 1</p>
              </div>
            </div>
            <span
              className="px-3 py-1.5 rounded-full"
              style={{ background: S2, color: P1, fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 800 }}
            >
              B1 · Green
            </span>
          </div>

          {/* Tear line */}
          <TearLine />

          {/* QR code */}
          <div className="flex items-center justify-center pt-3 pb-2">
            <div className="p-3 rounded-[7px]" style={{ background: BG, border: `1px solid ${N6}` }}>
              <QRCode size={144} />
            </div>
          </div>

          {/* Booking reference */}
          <div className="flex flex-col items-center pb-3 gap-0.5">
            <p style={{ color: N4, fontFamily: "Inter, sans-serif", fontSize: 11 }}>Booking reference</p>
            <p style={{ color: N1, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 17, letterSpacing: 2 }}>#PKG-20426</p>
          </div>

          {/* Tear line */}
          <TearLine />

          {/* Detail grid */}
          <div className="grid grid-cols-3 gap-x-4 gap-y-3 px-5 py-4">
            <DetailItem icon={CalendarDays} label="Date"     value="Apr 20, 2026" />
            <DetailItem icon={Clock}        label="Time"     value="12:00 PM" />
            <DetailItem icon={Tag}          label="Duration" value="2 hours" />
            <DetailItem icon={Car}          label="Plate"    value="8273KDB" />
            <DetailItem icon={Layers}       label="Floor"    value="Ground (GF)" />
            <div>
              <div className="flex items-center gap-1 mb-1">
                <MapPin size={12} color={N4} strokeWidth={1.5} />
                <p style={{ color: N4, fontFamily: "Inter, sans-serif", fontSize: 11 }}>Spot</p>
              </div>
              <span
                className="px-2 py-0.5 rounded-full"
                style={{ background: P1, color: S2, fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700 }}
              >
                B1 · Green
              </span>
            </div>
          </div>

          {/* Status + paid row */}
          <div
            className="flex items-center justify-between px-5 py-2.5"
            style={{ background: "#EDEFFE", borderTop: `1px solid ${N6}` }}
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#00C853" }} />
              <span style={{ color: P1, fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600 }}>Active · Expires in 2h 00m</span>
            </div>
            <div className="flex items-center gap-1">
              <SARSymbol size={11} color={N2} />
              <span style={{ color: N2, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 14 }}>20.00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="px-4 pb-3 pt-2 flex gap-3" style={{ borderTop: `1px solid ${N6}`, background: N8 }}>
        <button
          onClick={onDirections}
          className="flex-1 flex items-center justify-center gap-2 active:opacity-80 rounded-[7px]"
          style={{ height: 52, background: N8, border: `1.5px solid ${P1}`, color: P1, fontFamily: "Readex Pro, sans-serif", fontWeight: 600, fontSize: 15 }}
        >
          <Navigation size={17} strokeWidth={1.5} />
          Directions
        </button>
        <button
          onClick={onLiveView}
          className="flex-1 rounded-[7px] flex items-center justify-center gap-2 active:opacity-80"
          style={{ height: 52, background: P1_GRAD, color: N8, fontFamily: "Readex Pro, sans-serif", fontWeight: 600, fontSize: 15, boxShadow: "0 8px 28px rgba(0,16,129,0.28)" }}
        >
          <Scan size={17} strokeWidth={1.5} />
          AR Live View
        </button>
      </div>
      <div className="flex justify-center pb-2" style={{ background: N8 }}>
        <div className="w-32 h-1 rounded-full" style={{ background: N6 }} />
      </div>
    </div>
  );
}

function TearLine() {
  return (
    <div className="relative flex items-center" style={{ height: 20, background: BG }}>
      <div style={{ width: 16, height: 16, background: BG, borderRadius: "0 8px 8px 0", flexShrink: 0 }} />
      <div className="flex-1 border-t border-dashed" style={{ borderColor: N6 }} />
      <div style={{ width: 16, height: 16, background: BG, borderRadius: "8px 0 0 8px", flexShrink: 0 }} />
    </div>
  );
}

function DetailItem({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div>
      <div className="flex items-center gap-1 mb-1">
        <Icon size={12} color={N4} strokeWidth={1.5} />
        <p style={{ color: N4, fontFamily: "Inter, sans-serif", fontSize: 11 }}>{label}</p>
      </div>
      <p style={{ color: N2, fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 500 }}>{value}</p>
    </div>
  );
}
