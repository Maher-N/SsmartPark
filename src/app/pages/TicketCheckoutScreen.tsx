/**
 * TicketCheckoutScreen — Step 2 of 3: Order Summary + Payment
 * Features: line items, promo discount, VAT, Apple Pay / card selection,
 * terms agreement, security badge, payment processing state
 */

import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import {
  ArrowLeft, ChevronRight, Edit2, Shield,
  CreditCard, Lock, CheckCircle2, AlertCircle, Loader2,
} from "lucide-react";
import { TICKETS } from "../data/ticketsData";
import { RiyalSign } from "../components/RiyalSign";

const BLUE = "#001081";
const MINT = "#1FED93";
const BG   = "#F0F2FA";

const ADD_ON_LABELS: Record<string, string> = {
  "fast-track": "Fast Track Entry",
  "audio": "Guided Audio Tour",
  "parking": "Parking Pass",
  "locker": "Locker Rental",
};
const ADD_ON_PRICES: Record<string, number> = {
  "fast-track": 15,
  "audio": 10,
  "parking": 25,
  "locker": 8,
};

type PayMethod = "apple" | "visa" | "wallet";
type PayState  = "idle" | "processing" | "error";

export function TicketCheckoutScreen() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    ticketId = "ar-garden",
    date     = "2026-05-20",
    time     = "6:30 PM",
    adults   = 2,
    children = 1,
    seniors  = 0,
    family   = 0,
    addOns   = [],
    discount = 0,
    subTotal = 115,
  } = location.state || {};

  const ticket = TICKETS.find((t) => t.id === ticketId) ?? TICKETS[0];

  const [payMethod, setPayMethod] = useState<PayMethod>("apple");
  const [agreed,    setAgreed]    = useState(false);
  const [payState,  setPayState]  = useState<PayState>("idle");

  /* ── Recalculate totals ───────────────────────────────── */
  const adultLine   = adults   * ticket.price;
  const childLine   = children * ticket.childPrice;
  const seniorLine  = seniors  * ticket.seniorPrice;
  const familyLine  = family   * ticket.familyPrice;
  const addonLine   = (addOns as string[]).reduce((s: number, id: string) => s + (ADD_ON_PRICES[id] ?? 0), 0);
  const gross       = adultLine + childLine + seniorLine + familyLine + addonLine;
  const vat         = Math.round(gross * 0.15 * 100) / 100;
  const total       = gross + vat - discount;
  const totalGuests = adults + children + seniors + (family * 4);

  /* ── Date formatter ──────────────────────────────────── */
  const dateLabel = (() => {
    try {
      const d = new Date(date);
      return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
    } catch { return date; }
  })();

  /* ── Pay handler ─────────────────────────────────────── */
  const handlePay = () => {
    if (!agreed) return;
    setPayState("processing");
    setTimeout(() => {
      navigate("/tickets/success", {
        state: {
          ticketId,
          date: dateLabel,
          time,
          guests: totalGuests,
          total,
          payMethod,
        },
      });
    }, 2200);
  };

  /* ── Payment method button ───────────────────────────── */
  const PayBtn = ({ id, label, icon }: { id: PayMethod; label: React.ReactNode; icon: React.ReactNode }) => (
    <button
      type="button"
      onClick={() => setPayMethod(id)}
      aria-pressed={payMethod === id}
      aria-label={`Pay with ${typeof label === "string" ? label : id}`}
      className="flex items-center gap-3 transition-transform active:scale-[0.98]"
      style={{
        height: 56,
        padding: "0 16px",
        borderRadius: 7,
        border: payMethod === id ? `2px solid ${BLUE}` : "1.5px solid #EAEDF7",
        background: payMethod === id ? "#EEF0FB" : "white",
        cursor: "pointer",
        flex: "1 1 0",
        minWidth: 0,
      }}
    >
      <div
        style={{
          width: 28, height: 28,
          borderRadius: 6,
          background: payMethod === id ? BLUE : "#F0F2FA",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
        }}
        aria-hidden="true"
      >
        {icon}
      </div>
      <span style={{ fontSize: 12, fontWeight: 700, color: payMethod === id ? BLUE : "#374151", flex: 1 }}>
        {label}
      </span>
      {payMethod === id && (
        <div
          style={{ width: 18, height: 18, borderRadius: "50%", background: BLUE, display: "flex", alignItems: "center", justifyContent: "center" }}
          aria-hidden="true"
        >
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: MINT }} />
        </div>
      )}
    </button>
  );

  return (
    <div className="flex flex-col min-h-full" style={{ background: BG, fontFamily: "Inter, sans-serif" }}>

      {/* ══ HEADER ══════════════════════════════════════════ */}
      <div
        className="shrink-0"
        style={{
          background: `linear-gradient(135deg, ${BLUE} 0%, #525DC1 100%)`,
          position: "sticky",
          top: 0,
          zIndex: 20,
        }}
      >
        <div className="flex items-center px-4 pt-4 pb-3 gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back to ticket selection"
            className="flex items-center justify-center shrink-0"
            style={{
              width: 44, height: 44,
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.25)",
              cursor: "pointer",
              borderRadius: 7,
            }}
          >
            <ArrowLeft size={20} color="white" aria-hidden="true" />
          </button>
          <div className="flex-1">
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", margin: 0 }}>Step 2 of 3 · Review & Pay</p>
            <h1 style={{ fontSize: 18, fontWeight: 700, color: "white", margin: 0, fontFamily: "Readex Pro, Inter, sans-serif" }}>
              Order Summary
            </h1>
          </div>
        </div>

        {/* Progress bar */}
        <div className="px-4 pb-4">
          <div style={{ height: 4, background: "rgba(255,255,255,0.2)", borderRadius: 2 }} aria-hidden="true">
            <div style={{ width: "66%", height: "100%", background: MINT, borderRadius: 2 }} />
          </div>
        </div>
      </div>

      {/* ══ SCROLLABLE CONTENT ══════════════════════════════ */}
      <div className="flex-1 pb-36" style={{ overflowY: "auto" }}>

        {/* ── Ticket summary card ─────────────────────────── */}
        <div className="px-4 pt-4 mb-3">
          <div
            style={{
              background: "white",
              borderRadius: 7,
              border: "1.5px solid #EAEDF7",
              boxShadow: "0 2px 8px rgba(0,16,129,0.06)",
              overflow: "hidden",
            }}
          >
            <div className="flex items-center gap-3 p-4">
              <img
                src={ticket.image}
                alt={ticket.title}
                style={{ width: 64, height: 64, borderRadius: 7, objectFit: "cover", flexShrink: 0 }}
              />
              <div className="flex-1">
                <p style={{ fontSize: 15, fontWeight: 700, color: BLUE, margin: 0 }}>{ticket.title}</p>
                <p style={{ fontSize: 12, color: "#9CA3AF", margin: "3px 0 0" }}>
                  {dateLabel} · {time}
                </p>
                <p style={{ fontSize: 12, color: "#6B7280", margin: "1px 0 0" }}>
                  {totalGuests} guest{totalGuests !== 1 ? "s" : ""} · {ticket.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label="Edit ticket selection"
                className="flex items-center justify-center"
                style={{
                  width: 36, height: 36,
                  background: "#F0F2FA",
                  border: "1.5px solid #EAEDF7",
                  borderRadius: 7,
                  cursor: "pointer",
                }}
              >
                <Edit2 size={15} color={BLUE} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* ── Price breakdown ─────────────────────────────── */}
        <div className="px-4 mb-3">
          <div
            style={{
              background: "white",
              borderRadius: 7,
              border: "1.5px solid #EAEDF7",
              boxShadow: "0 2px 8px rgba(0,16,129,0.06)",
              padding: "16px",
            }}
          >
            <p style={{ fontSize: 14, fontWeight: 700, color: BLUE, margin: "0 0 12px" }}>
              Price Breakdown
            </p>

            {/* Line items */}
            {[
              adults   > 0 && { label: `Adult × ${adults}`,            amount: adultLine },
              children > 0 && { label: `Child × ${children}`,          amount: childLine },
              seniors  > 0 && { label: `Senior × ${seniors}`,          amount: seniorLine },
              family   > 0 && { label: `Family Package × ${family}`,   amount: familyLine },
              ...(addOns as string[]).map((id: string) => ({
                label: ADD_ON_LABELS[id] ?? id,
                amount: ADD_ON_PRICES[id] ?? 0,
              })),
            ]
              .filter(Boolean)
              .map((item: any, i: number) => (
                <div key={i} className="flex items-center justify-between py-2" style={{ borderBottom: "1px solid #F0F2FA" }}>
                  <span style={{ fontSize: 13, color: "#374151" }}>{item.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#212121" }}>
                    {item.amount === 0 ? "Free" : <span style={{ display: "inline-flex", alignItems: "center", gap: 1 }}><RiyalSign size={12} color="black" />{item.amount}</span>}
                  </span>
                </div>
              ))}

            {/* Discount */}
            {discount > 0 && (
              <div className="flex items-center justify-between py-2" style={{ borderBottom: "1px solid #F0F2FA" }}>
                <span style={{ fontSize: 13, color: "#10774A", fontWeight: 600 }}>Promo (PARK20 −20%)</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#10774A" }}>−<span style={{ display: "inline-flex", alignItems: "center", gap: 1 }}><RiyalSign size={12} color="dark-green" />{discount}</span></span>
              </div>
            )}

            {/* VAT */}
            <div className="flex items-center justify-between py-2" style={{ borderBottom: "1px solid #F0F2FA" }}>
              <span style={{ fontSize: 13, color: "#6B7280" }}>VAT (15%)</span>
              <span style={{ fontSize: 13, color: "#6B7280", display: "inline-flex", alignItems: "center", gap: 1 }}><RiyalSign size={12} color="gray" />{vat}</span>
            </div>

            {/* Total */}
            <div className="flex items-center justify-between pt-3">
              <span style={{ fontSize: 16, fontWeight: 800, color: BLUE }}>Total</span>
              <span style={{ fontSize: 20, fontWeight: 800, color: BLUE }}>
                {total <= 0 ? "Free" : <span style={{ display: "inline-flex", alignItems: "center", gap: 2 }}><RiyalSign size={18} color="blue" />{total}</span>}
              </span>
            </div>
          </div>
        </div>

        {/* ── Payment Method ──────────────────────────────── */}
        <div className="px-4 mb-3">
          <div
            style={{
              background: "white",
              borderRadius: 7,
              border: "1.5px solid #EAEDF7",
              boxShadow: "0 2px 8px rgba(0,16,129,0.06)",
              padding: "16px",
            }}
          >
            <p style={{ fontSize: 14, fontWeight: 700, color: BLUE, margin: "0 0 12px" }}>
              Payment Method
            </p>

            <div className="flex flex-col gap-2">
              {/* Apple Pay */}
              <button
                type="button"
                onClick={() => setPayMethod("apple")}
                aria-pressed={payMethod === "apple"}
                aria-label="Pay with Apple Pay"
                className="w-full flex items-center gap-3 transition-transform active:scale-[0.98]"
                style={{
                  height: 60,
                  paddingLeft: 16,
                  paddingRight: 16,
                  borderRadius: 7,
                  border: payMethod === "apple" ? `2px solid ${BLUE}` : "1.5px solid #EAEDF7",
                  background: payMethod === "apple" ? BLUE : "white",
                  cursor: "pointer",
                }}
              >
                {/* Apple Pay icon */}
                <div
                  style={{
                    width: 40, height: 28,
                    background: payMethod === "apple" ? "rgba(255,255,255,0.15)" : "#000",
                    borderRadius: 5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                  aria-hidden="true"
                >
                  <svg width="28" height="14" viewBox="0 0 32 14" fill="none">
                    <path d="M6.4 2.8C5.9 3.4 5.1 3.8 4.3 3.7c-0.1-0.8 0.3-1.6 0.8-2.2C5.6 0.9 6.4 0.5 7.2 0.5 7.2 1.3 6.9 2.1 6.4 2.8Z" fill="white"/>
                    <path d="M7.2 3.9C6.1 3.8 5.1 4.5 4.6 4.5c-0.6 0-1.4-0.6-2.3-0.5-1.2 0-2.3 0.7-2.9 1.7C-1.8 8.2-0.7 12.1 1.5 14c1.1 1.0 2.1 1.0 3.2 0c0.5-0.5 1.2-0.5 1.7 0 1.0 1.0 2.1 1.0 3.2 0C10.7 13 12 11.1 12 9.5c0-2.2-1.7-3.5-3.2-3.4C8.3 6.1 7.8 3.9 7.2 3.9Z" fill="white"/>
                    <text x="15" y="10" fontSize="8" fontWeight="bold" fill="white" fontFamily="system-ui">Pay</text>
                  </svg>
                </div>
                <div className="flex-1 text-left">
                  <p style={{ fontSize: 14, fontWeight: 700, color: payMethod === "apple" ? "white" : "#212121", margin: 0 }}>
                    Apple Pay
                  </p>
                  <p style={{ fontSize: 11, color: payMethod === "apple" ? "rgba(255,255,255,0.75)" : "#9CA3AF", margin: 0 }}>
                    Touch ID · Instant checkout
                  </p>
                </div>
                {payMethod === "apple" ? (
                  <CheckCircle2 size={20} color={MINT} aria-hidden="true" />
                ) : (
                  <div style={{ width: 20, height: 20, borderRadius: "50%", border: "2px solid #D1D5DB" }} aria-hidden="true" />
                )}
              </button>

              {/* Saved card */}
              <PayBtn
                id="visa"
                label="Visa •••• 4242"
                icon={<CreditCard size={15} color={payMethod === "visa" ? "white" : BLUE} />}
              />

              {/* Wallet */}
              <PayBtn
                id="wallet"
                label={<>Smart Park Wallet (<RiyalSign size={11} color={payMethod === "wallet" ? "white" : "blue"} /> 240)</>}
                icon={
                  <svg width="15" height="15" viewBox="0 0 20 20" fill="none">
                    <rect x="1" y="4" width="18" height="13" rx="2" stroke={payMethod === "wallet" ? "white" : BLUE} strokeWidth="1.8" />
                    <circle cx="14" cy="10.5" r="2" fill={payMethod === "wallet" ? "white" : BLUE} />
                    <path d="M1 8h18" stroke={payMethod === "wallet" ? "white" : BLUE} strokeWidth="1.5" />
                  </svg>
                }
              />
            </div>

            {/* Security note */}
            <div className="flex items-center gap-2 mt-3">
              <Lock size={12} color="#9CA3AF" aria-hidden="true" />
              <span style={{ fontSize: 11, color: "#9CA3AF" }}>
                Secured by 256-bit SSL encryption. Your payment is safe.
              </span>
            </div>
          </div>
        </div>

        {/* ── Terms ────────────────────────────────────────── */}
        <div className="px-4 mb-4">
          <button
            type="button"
            onClick={() => setAgreed(!agreed)}
            aria-pressed={agreed}
            aria-label="I agree to the terms and conditions"
            className="w-full flex items-start gap-3 text-left"
            style={{ background: "transparent", border: "none", cursor: "pointer", padding: 0 }}
          >
            <div
              style={{
                width: 22, height: 22,
                borderRadius: 5,
                border: agreed ? "none" : "2px solid #D1D5DB",
                background: agreed ? BLUE : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0, marginTop: 1,
              }}
              aria-hidden="true"
            >
              {agreed && <CheckCircle2 size={14} color="white" />}
            </div>
            <p style={{ fontSize: 12, color: "#6B7280", margin: 0, lineHeight: 1.6 }}>
              I agree to the{" "}
              <span style={{ color: BLUE, fontWeight: 600 }}>Terms & Conditions</span>
              {" "}and{" "}
              <span style={{ color: BLUE, fontWeight: 600 }}>Cancellation Policy</span>.
              Tickets are non-transferable. Free cancellation up to 24 hours before the visit.
            </p>
          </button>
        </div>

        {/* Error state */}
        {payState === "error" && (
          <div className="px-4 mb-4">
            <div
              className="flex items-start gap-3 p-4"
              style={{ background: "#FEF2F2", borderRadius: 7, border: "1.5px solid #FCA5A5" }}
            >
              <AlertCircle size={18} color="#DC2626" aria-hidden="true" />
              <div>
                <p style={{ fontSize: 13, fontWeight: 700, color: "#DC2626", margin: 0 }}>Payment failed</p>
                <p style={{ fontSize: 12, color: "#9CA3AF", margin: "2px 0 0" }}>
                  Your payment was not processed. Please check your details or try another method.
                </p>
                <button
                  type="button"
                  onClick={() => setPayState("idle")}
                  style={{ fontSize: 12, fontWeight: 700, color: "#DC2626", background: "transparent", border: "none", cursor: "pointer", padding: "4px 0 0", textDecoration: "underline" }}
                >
                  Try again
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ══ STICKY FOOTER ═══════════════════════════════════ */}
      <div
        className="shrink-0 px-4 pt-4 pb-6"
        style={{
          position: "fixed",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "100%",
          maxWidth: 430,
          background: "white",
          borderTop: "1px solid #EAEDF7",
          boxShadow: "0 -4px 20px rgba(0,16,129,0.10)",
          zIndex: 20,
        }}
      >
        <div className="flex items-center gap-3">
          <div>
            <p style={{ fontSize: 11, color: "#9CA3AF", margin: 0 }}>Total amount</p>
            <p style={{ fontSize: 22, fontWeight: 800, color: BLUE, margin: 0 }}>
              {total <= 0 ? "Free" : <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}><RiyalSign size={20} color="blue" />{total}</span>}
            </p>
          </div>

          <button
            type="button"
            onClick={handlePay}
            disabled={!agreed || payState === "processing"}
            aria-label={
              payState === "processing"
                ? "Processing payment…"
                : payMethod === "apple"
                ? "Pay with Apple Pay"
                : "Confirm and pay"
            }
            className="flex-1 flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
            style={{
              height: 52,
              background: !agreed || payState === "processing" ? "#D1D5DB" : BLUE,
              border: "none",
              borderRadius: 7,
              cursor: !agreed || payState === "processing" ? "not-allowed" : "pointer",
            }}
          >
            {payState === "processing" ? (
              <>
                <Loader2 size={18} color="white" style={{ animation: "spin 1s linear infinite" }} aria-hidden="true" />
                <span style={{ fontSize: 15, fontWeight: 700, color: "white" }}>Processing…</span>
              </>
            ) : (
              <>
                {payMethod === "apple" && (
                  <Shield size={16} color={MINT} aria-hidden="true" />
                )}
                <span style={{ fontSize: 15, fontWeight: 700, color: "white" }}>
                  {payMethod === "apple" ? "Pay with Apple Pay" : "Confirm & Pay"}
                </span>
                <Lock size={14} color="rgba(255,255,255,0.7)" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}