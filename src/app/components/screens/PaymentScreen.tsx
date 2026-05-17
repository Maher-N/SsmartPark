import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, MapPin, CreditCard, Eye, EyeOff } from "lucide-react";
import { PhoneStatusBar } from "../ui/PhoneStatusBar";
import { SARSymbol } from "../ui/SARSymbol";

// EDS tokens
const P1      = "#001081";
const P1_GRAD = "linear-gradient(135deg, #001081, #525DC1)";
const S2      = "#1FED93";
const N1      = "#212121";
const N2      = "#424242";
const N3      = "#59595C";
const N4      = "#A3A3A8";
const N6      = "#E6E8E8";
const N7      = "#F2F2F2";
const N8      = "#FFFFFF";
const BG      = "#F7F8FC";

const PAYMENT_METHODS = [
  { id: "apple", label: "Apple Pay" },
  { id: "card",  label: "Credit Card" },
];

type ApplePayStage = "idle" | "sheet" | "faceId" | "success";

interface Props { onNext: () => void; onBack: () => void; }

export function PaymentScreen({ onNext, onBack }: Props) {
  const [method, setMethod]     = useState("apple");
  const [cardNum, setCardNum]   = useState("4242 4242 4242 4242");
  const [expiry, setExpiry]     = useState("12/28");
  const [cvv, setCvv]           = useState("123");
  const [showCvv, setShowCvv]   = useState(false);
  const [appleStage, setApple]  = useState<ApplePayStage>("idle");

  const handlePay = () => {
    if (method === "apple") setApple("sheet");
    else onNext();
  };

  useEffect(() => {
    if (appleStage === "sheet")   { const t = setTimeout(() => setApple("faceId"),  1800); return () => clearTimeout(t); }
    if (appleStage === "faceId")  { const t = setTimeout(() => setApple("success"), 1400); return () => clearTimeout(t); }
    if (appleStage === "success") { const t = setTimeout(() => onNext(),              900); return () => clearTimeout(t); }
  }, [appleStage, onNext]);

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
          <p style={{ color: N8, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 20 }}>Payment</p>
          <div className="w-11" />
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-5 py-4" style={{ WebkitOverflowScrolling: "touch" }}>
        <div className="flex flex-col gap-4">

          {/* Booking summary card */}
          <div className="rounded-[7px] overflow-hidden" style={{ background: N8, border: `1px solid ${N6}`, boxShadow: "0 2px 10px rgba(0,0,0,0.07)" }}>
            <div className="px-4 py-3" style={{ background: "#EDEFFE", borderBottom: `1px solid ${N6}` }}>
              <div className="flex items-center gap-2 mb-1">
                <MapPin size={15} color={P1} />
                <p style={{ color: N1, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 15 }}>Lot No. 202</p>
                <span className="ml-auto px-3 py-0.5 rounded-full" style={{ background: P1, color: S2, fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700 }}>B1 · Green</span>
              </div>
              <p style={{ color: N3, fontFamily: "Inter, sans-serif", fontSize: 12, marginLeft: 23 }}>Park3, Green zone, Gate 1</p>
            </div>
            <div className="px-4 py-3 grid grid-cols-2 gap-3">
              {[
                { label: "Date",     value: "Apr 20, 2026" },
                { label: "Time",     value: "12:00 PM" },
                { label: "Duration", value: "2 hours" },
                { label: "Floor",    value: "Ground Floor" },
                { label: "Plate",    value: "8273KDB" },
                { label: "Spot",     value: "B1 · Green" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p style={{ color: N4, fontFamily: "Inter, sans-serif", fontSize: 11 }}>{label}</p>
                  <p style={{ color: N2, fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 500 }}>{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Price breakdown */}
          <div className="rounded-[7px] px-4 py-4" style={{ background: N8, border: `1px solid ${N6}`, boxShadow: "0 2px 10px rgba(0,0,0,0.07)" }}>
            <div className="flex items-center justify-between mb-2">
              <p style={{ color: N3, fontFamily: "Inter, sans-serif", fontSize: 14 }}>Parking fee (2h × 10 SAR)</p>
              <div className="flex items-center gap-1">
                <SARSymbol size={12} color={N2} />
                <p style={{ color: N2, fontFamily: "Inter, sans-serif", fontSize: 14 }}>20.00</p>
              </div>
            </div>
            <div style={{ height: 1, background: N6, margin: "8px 0" }} />
            <div className="flex items-center justify-between">
              <p style={{ color: N1, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 16 }}>Total</p>
              <div className="flex items-center gap-1.5">
                <SARSymbol size={15} color={P1} />
                <p style={{ color: P1, fontFamily: "Readex Pro, sans-serif", fontWeight: 800, fontSize: 20 }}>20.00</p>
              </div>
            </div>
          </div>

          {/* Payment method tabs */}
          <div>
            <p style={{ color: N3, fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 13, marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.5 }}>
              Payment Method
            </p>
            <div className="flex gap-3">
              {PAYMENT_METHODS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMethod(m.id)}
                  className="flex-1 flex flex-col items-center gap-2 py-3.5 rounded-[7px] transition-all"
                  style={
                    method === m.id
                      ? { background: "#EDEFFE", border: `1.5px solid ${P1}`, boxShadow: "0 4px 16px rgba(0,16,129,0.12)" }
                      : { background: N8, border: `1.5px solid ${N6}` }
                  }
                >
                  {m.id === "apple" ? (
                    <AppleMark active={method === m.id} />
                  ) : (
                    <CreditCard size={22} color={method === m.id ? P1 : N4} />
                  )}
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: method === m.id ? P1 : N4, fontWeight: method === m.id ? 600 : 400 }}>
                    {m.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Card fields */}
          {method === "card" && (
            <div className="flex flex-col gap-3">
              <div>
                <p style={{ color: N3, fontFamily: "Inter, sans-serif", fontSize: 13, marginBottom: 6 }}>Card number</p>
                <div className="flex items-center gap-3 px-4 h-12 rounded-[7px]" style={{ background: N8, border: `1px solid ${N6}` }}>
                  <CreditCard size={16} color={N4} />
                  <input
                    className="flex-1 bg-transparent outline-none tracking-widest"
                    style={{ color: N1, fontFamily: "Inter, sans-serif", fontSize: 14 }}
                    value={cardNum}
                    onChange={(e) => setCardNum(e.target.value)}
                    maxLength={19}
                    placeholder="0000 0000 0000 0000"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-1">
                  <p style={{ color: N3, fontFamily: "Inter, sans-serif", fontSize: 13, marginBottom: 6 }}>Expiry</p>
                  <input
                    className="w-full px-4 h-12 rounded-[7px] outline-none"
                    style={{ background: N8, border: `1px solid ${N6}`, color: N1, fontFamily: "Inter, sans-serif", fontSize: 14 }}
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    placeholder="MM/YY"
                    maxLength={5}
                  />
                </div>
                <div className="flex-1">
                  <p style={{ color: N3, fontFamily: "Inter, sans-serif", fontSize: 13, marginBottom: 6 }}>CVV</p>
                  <div className="flex items-center gap-2 px-4 h-12 rounded-[7px]" style={{ background: N8, border: `1px solid ${N6}` }}>
                    <input
                      className="flex-1 bg-transparent outline-none"
                      style={{ color: N1, fontFamily: "Inter, sans-serif", fontSize: 14 }}
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                      maxLength={4}
                      type={showCvv ? "text" : "password"}
                      placeholder="···"
                    />
                    <button onClick={() => setShowCvv(!showCvv)}>
                      {showCvv ? <EyeOff size={14} color={N4} /> : <Eye size={14} color={N4} />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {method === "apple" && (
            <div className="flex items-center gap-3 px-4 py-3.5 rounded-[7px]" style={{ background: "#EDEFFE", border: `1px solid ${N6}` }}>
              <AppleMark active />
              <p style={{ color: N3, fontFamily: "Inter, sans-serif", fontSize: 13 }}>
                Authenticate with Face ID or Touch ID to complete payment
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Pay button */}
      <div className="px-5 pb-3 pt-3" style={{ borderTop: `1px solid ${N6}`, background: N8 }}>
        {method === "apple" ? (
          <button
            onClick={handlePay}
            className="w-full h-14 rounded-[7px] flex items-center justify-center gap-2.5 active:opacity-80 transition-opacity"
            style={{ background: "#000", border: `1px solid ${N6}` }}
          >
            <svg width="17" height="21" viewBox="0 0 17 21" fill="white">
              <path d="M13.67 10.84c-.02-2.14 1.75-3.17 1.83-3.22-1-1.46-2.55-1.66-3.1-1.68-1.32-.13-2.58.78-3.25.78-.67 0-1.7-.76-2.8-.74-1.44.02-2.77.84-3.51 2.13C1.2 10.48 2.25 15 3.8 17.44c.77 1.2 1.68 2.54 2.88 2.49 1.16-.05 1.6-.75 3-.75 1.41 0 1.8.75 3.03.73 1.25-.02 2.03-1.22 2.79-2.43.89-1.4 1.25-2.75 1.27-2.82-.03-.01-2.47-.95-2.1-3.82zM11.57 4.57c.64-.77 1.07-1.84.95-2.91-.92.04-2.04.61-2.7 1.38-.59.68-1.11 1.77-.97 2.81 1.02.08 2.07-.52 2.72-1.28z" />
            </svg>
            <span style={{ color: N8, fontWeight: 600, fontSize: 17 }}>Pay</span>
            <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 15, display: "flex", alignItems: "center", gap: 3 }}>
              <SARSymbol size={12} color="rgba(255,255,255,0.7)" /> 20.00
            </span>
          </button>
        ) : (
          <button
            onClick={handlePay}
            className="w-full h-14 rounded-[7px] flex items-center justify-center gap-2 active:opacity-80 transition-opacity"
            style={{ background: P1_GRAD, color: N8, fontFamily: "Readex Pro, sans-serif", fontWeight: 700, fontSize: 16, boxShadow: "0 8px 28px rgba(0,16,129,0.28)" }}
          >
            Pay <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}><SARSymbol size={14} color={N8} /> 20.00</span>
          </button>
        )}
        <div className="flex justify-center mt-2">
          <div className="w-32 h-1 rounded-full" style={{ background: N6 }} />
        </div>
      </div>

      {/* iOS Apple Pay Sheet */}
      <AnimatePresence>
        {appleStage !== "idle" && (
          <>
            <motion.div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.45)", zIndex: 50 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.div
              className="absolute bottom-0 left-0 right-0 rounded-t-[7px] overflow-hidden"
              style={{ zIndex: 51, background: "#f2f2f7" }}
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 300 }}
            >
              <div className="w-10 h-1.5 rounded-full mx-auto mt-3 mb-1" style={{ background: "#C7C7CC" }} />

              {/* Merchant row */}
              <div className="flex items-center justify-between px-5 py-3" style={{ borderBottom: "1px solid rgba(0,0,0,0.08)" }}>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: P1_GRAD }}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="white">
                      <path d="M14 7H6L4 13h12L14 7zm-6 2v2H6.5V9H8zm3.5 0v2h-3V9h3zm2 0h1.5v2H13.5V9z" />
                      <circle cx="7" cy="15" r="1.5" fill="white" />
                      <circle cx="13" cy="15" r="1.5" fill="white" />
                    </svg>
                  </div>
                  <div>
                    <p style={{ color: "#000", fontWeight: 600, fontSize: 15 }}>Parking Reservation</p>
                    <p style={{ color: "#8E8E93", fontSize: 12 }}>Park3, Lot 202</p>
                  </div>
                </div>
                <div className="text-right">
                  <p style={{ color: "#8E8E93", fontSize: 11, marginBottom: 1 }}>Amount</p>
                  <div className="flex items-center gap-1 justify-end">
                    <SARSymbol size={13} color="#000" />
                    <p style={{ color: "#000", fontWeight: 700, fontSize: 18 }}>20.00</p>
                  </div>
                </div>
              </div>

              {/* Card row */}
              <div className="flex items-center gap-3 px-5 py-4" style={{ borderBottom: "1px solid rgba(0,0,0,0.08)" }}>
                <div className="w-12 h-8 rounded-lg flex items-center justify-center" style={{ background: "#1A1F71" }}>
                  <span style={{ color: "#fff", fontSize: 10, fontWeight: 800, letterSpacing: -0.3 }}>VISA</span>
                </div>
                <div className="flex-1">
                  <p style={{ color: "#000", fontSize: 15, fontWeight: 500 }}>Visa •••• 4242</p>
                  <p style={{ color: "#8E8E93", fontSize: 12 }}>Debit · Apple Wallet</p>
                </div>
                <svg width="9" height="15" viewBox="0 0 9 15" fill="none">
                  <path d="M1 1.5l6.5 6-6.5 6" stroke="#C7C7CC" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>

              {/* Auth area */}
              <div className="flex flex-col items-center px-5 py-5 gap-3">
                {appleStage === "sheet" && (
                  <motion.div className="flex flex-col items-center gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div className="flex items-center gap-3">
                      <div className="flex flex-col items-end gap-1.5">
                        <motion.div
                          style={{ width: 6, height: 20, background: "#E5E5EA", borderRadius: 3 }}
                          animate={{ scaleY: [1, 0.8, 1, 0.8, 1], background: ["#E5E5EA", S2, "#E5E5EA", S2, "#E5E5EA"] }}
                          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.4 }}
                        />
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-20 rounded-xl relative" style={{ background: "#1C1C1E", border: "2px solid #3A3A3C" }}>
                          <div className="absolute inset-1.5 rounded-lg" style={{ background: "#2C2C2E" }} />
                        </div>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <motion.div style={{ width: 6, height: 14, background: "#E5E5EA", borderRadius: 3 }} animate={{ scaleY: [1, 0.8, 1] }} transition={{ duration: 1.6, repeat: Infinity, delay: 0.2 }} />
                        <motion.div style={{ width: 6, height: 14, background: "#E5E5EA", borderRadius: 3 }} animate={{ scaleY: [1, 0.8, 1] }} transition={{ duration: 1.6, repeat: Infinity, delay: 0.35 }} />
                      </div>
                    </div>
                    <p style={{ color: "#3C3C43", fontSize: 14, textAlign: "center" }}>Double‑Click to Pay</p>
                  </motion.div>
                )}

                {appleStage === "faceId" && (
                  <motion.div className="flex flex-col items-center gap-3" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}>
                    <div className="relative flex items-center justify-center" style={{ width: 68, height: 68 }}>
                      <motion.div className="absolute inset-0 rounded-2xl border-2" style={{ borderColor: P1 }} animate={{ scale: [0.85, 1, 0.85], opacity: [0.4, 1, 0.4] }} transition={{ duration: 1, repeat: Infinity }} />
                      {["M0 10 L0 4 Q0 0 4 0 L10 0","M58 0 L64 0 Q68 0 68 4 L68 10","M68 58 L68 64 Q68 68 64 68 L58 68","M10 68 L4 68 Q0 68 0 64 L0 58"].map((d, i) => (
                        <svg key={i} className="absolute inset-0" width="68" height="68" fill="none">
                          <motion.path d={d} stroke={P1} strokeWidth="3" strokeLinecap="round" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.12 }} />
                        </svg>
                      ))}
                      <motion.div className="absolute left-3 right-3" style={{ height: 2, background: `linear-gradient(90deg, transparent, ${P1}, transparent)`, top: 20 }} animate={{ top: [16, 52, 16] }} transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }} />
                      <svg width="32" height="28" viewBox="0 0 32 28" fill="none" style={{ position: "relative", zIndex: 1 }}>
                        <ellipse cx="11" cy="11" rx="3" ry="3.5" fill="#3C3C43" />
                        <ellipse cx="21" cy="11" rx="3" ry="3.5" fill="#3C3C43" />
                        <path d="M8 21 Q16 26 24 21" stroke="#3C3C43" strokeWidth="2" strokeLinecap="round" fill="none" />
                      </svg>
                    </div>
                    <p style={{ color: "#3C3C43", fontSize: 14, textAlign: "center" }}>Scanning Face ID…</p>
                  </motion.div>
                )}

                {appleStage === "success" && (
                  <motion.div className="flex flex-col items-center gap-2" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 22 }}>
                    <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "#34C759" }}>
                      <motion.svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                        <motion.path d="M6 17 L13 24 L26 9" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, delay: 0.1 }} />
                      </motion.svg>
                    </div>
                    <p style={{ color: "#34C759", fontWeight: 600, fontSize: 15 }}>Payment confirmed</p>
                  </motion.div>
                )}
              </div>

              {appleStage === "sheet" && (
                <button onClick={() => setApple("idle")} className="w-full py-4 flex items-center justify-center" style={{ borderTop: "1px solid rgba(0,0,0,0.08)" }}>
                  <span style={{ color: "#007AFF", fontSize: 17 }}>Cancel</span>
                </button>
              )}
              <div className="h-6" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function AppleMark({ active }: { active: boolean }) {
  return (
    <svg width="20" height="24" viewBox="0 0 17 21" fill={active ? "#001081" : "#A3A3A8"}>
      <path d="M13.67 10.84c-.02-2.14 1.75-3.17 1.83-3.22-1-1.46-2.55-1.66-3.1-1.68-1.32-.13-2.58.78-3.25.78-.67 0-1.7-.76-2.8-.74-1.44.02-2.77.84-3.51 2.13C1.2 10.48 2.25 15 3.8 17.44c.77 1.2 1.68 2.54 2.88 2.49 1.16-.05 1.6-.75 3-.75 1.41 0 1.8.75 3.03.73 1.25-.02 2.03-1.22 2.79-2.43.89-1.4 1.25-2.75 1.27-2.82-.03-.01-2.47-.95-2.1-3.82zM11.57 4.57c.64-.77 1.07-1.84.95-2.91-.92.04-2.04.61-2.7 1.38-.59.68-1.11 1.77-.97 2.81 1.02.08 2.07-.52 2.72-1.28z" />
    </svg>
  );
}
