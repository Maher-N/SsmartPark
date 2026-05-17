import { motion } from "motion/react";
import { CheckCircle, ChevronLeft, MapPin, Share2, CalendarPlus, Bell } from "lucide-react";
import { PhoneStatusBar } from "../ui/PhoneStatusBar";
import { SARSymbol } from "../ui/SARSymbol";

// EDS tokens
const P1      = "#001081";
const P1_GRAD = "linear-gradient(135deg, #001081, #525DC1)";
const S2      = "#1FED93";
const S2_BG   = "#E9FDF4";
const N1      = "#212121";
const N2      = "#424242";
const N3      = "#59595C";
const N4      = "#A3A3A8";
const N6      = "#E6E8E8";
const N8      = "#FFFFFF";
const BG      = "#F7F8FC";

interface Props { onViewTicket: () => void; onBack: () => void; }

export function ConfirmedScreen({ onViewTicket, onBack }: Props) {
  return (
    <div className="relative size-full overflow-hidden rounded-[40px] flex flex-col" style={{ background: BG }}>

      {/* Blue gradient header */}
      <div style={{ background: P1_GRAD, borderRadius: "40px 40px 0 0" }}>
        <PhoneStatusBar />
        <div className="relative flex flex-col items-center px-5 pt-2 pb-8 gap-3">
          <button
            onClick={onBack}
            className="absolute top-0 left-5 w-9 h-9 flex items-center justify-center rounded-[7px]"
            style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)" }}
            aria-label="Go back"
          >
            <ChevronLeft size={18} color={N8} />
          </button>

          {/* Animated success icon */}
          <motion.div
            className="relative"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}
          >
            <motion.div
              className="absolute rounded-full"
              style={{ inset: -18, background: "radial-gradient(circle, rgba(31,237,147,0.22) 0%, transparent 70%)" }}
              animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0, 0.8] }}
              transition={{ duration: 2.8, repeat: Infinity }}
            />
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center"
              style={{ background: S2 }}
            >
              <CheckCircle size={48} color={P1} strokeWidth={2.5} />
            </div>
          </motion.div>

          <motion.div className="text-center" initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.28 }}>
            <p style={{ color: N8, fontFamily: "Readex Pro, sans-serif", fontWeight: 800, fontSize: 26, marginBottom: 4 }}>Booking Confirmed!</p>
            <p style={{ color: "rgba(255,255,255,0.72)", fontFamily: "Inter, sans-serif", fontSize: 14 }}>Your parking spot is reserved</p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col px-5 py-4 gap-4 overflow-y-auto" style={{ WebkitOverflowScrolling: "touch" }}>

        {/* Booking details card */}
        <motion.div
          className="rounded-[7px] overflow-hidden"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.36 }}
          style={{ background: N8, border: `1px solid ${N6}`, boxShadow: "0 2px 10px rgba(0,0,0,0.07)" }}
        >
          <div className="px-5 py-3 flex items-center justify-between" style={{ background: "#EDEFFE", borderBottom: `1px solid ${N6}` }}>
            <div className="flex items-center gap-2">
              <MapPin size={15} color={P1} />
              <span style={{ color: N1, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 15 }}>Lot 202 · Park3</span>
            </div>
            <span className="px-3 py-1 rounded-full" style={{ background: P1, color: S2, fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700 }}>B1 · Green</span>
          </div>

          <div className="px-5 py-4 grid grid-cols-2 gap-3">
            {[
              { label: "Booking ID", value: "#PKG-20426" },
              { label: "Date",       value: "Apr 20, 2026" },
              { label: "Time",       value: "12:00 PM" },
              { label: "Duration",   value: "2 hours" },
              { label: "Plate",      value: "8273KDB" },
            ].map(({ label, value }) => (
              <div key={label}>
                <p style={{ color: N4, fontFamily: "Inter, sans-serif", fontSize: 11 }}>{label}</p>
                <p style={{ color: N2, fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 500 }}>{value}</p>
              </div>
            ))}
            <div>
              <p style={{ color: N4, fontFamily: "Inter, sans-serif", fontSize: 11 }}>Paid</p>
              <div className="flex items-center gap-1 mt-0.5">
                <SARSymbol size={10} color={P1} />
                <p style={{ color: P1, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 14 }}>20.00</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Action buttons — Share, Calendar, Reminder */}
        <motion.div
          className="flex gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48 }}
        >
          {[
            { icon: Share2,      label: "Share" },
            { icon: CalendarPlus, label: "Calendar" },
            { icon: Bell,        label: "Reminder" },
          ].map(({ icon: Icon, label }) => (
            <button
              key={label}
              className="flex-1 flex flex-col items-center gap-2 py-3.5 rounded-[7px]"
              style={{ background: N8, border: `1px solid ${N6}`, boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "#EDEFFE" }}>
                <Icon size={18} color={P1} strokeWidth={1.5} />
              </div>
              <span style={{ color: N3, fontFamily: "Inter, sans-serif", fontSize: 12 }}>{label}</span>
            </button>
          ))}
        </motion.div>
      </div>

      {/* View Ticket button */}
      <div className="px-5 pb-3 pt-3" style={{ borderTop: `1px solid ${N6}`, background: N8 }}>
        <motion.button
          onClick={onViewTicket}
          className="w-full h-14 rounded-[7px] transition-opacity active:opacity-80"
          style={{ background: P1_GRAD, color: N8, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 16, boxShadow: "0 8px 28px rgba(0,16,129,0.28)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.58 }}
        >
          View Parking Ticket
        </motion.button>
        <div className="flex justify-center mt-2">
          <div className="w-32 h-1 rounded-full" style={{ background: N6 }} />
        </div>
      </div>
    </div>
  );
}
