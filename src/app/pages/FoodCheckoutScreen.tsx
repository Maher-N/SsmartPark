import { useState } from "react";
import { createPortal } from "react-dom";
import { useLocation, useNavigate } from "react-router";
import { ChevronLeft, Clock, CreditCard, CheckCircle2, X, Scan } from "lucide-react";
import { RiyalSign } from "../components/RiyalSign";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useFoodCart, type CartItem } from "../context/FoodCartContext";

const BLUE = "#001081";
const VIBRANCY = "#525DC1";
const MINT = "#1FED93";

/* ─── Apple Pay Logo ───────────────────────────────────── */
function ApplePayLogo({ size = 16, color = "white" }: { size?: number; color?: string }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
      {/* Apple silhouette SVG */}
      <svg width={size * (45.2965 / 55.837)} height={size} viewBox="0 0 45.2965 55.837" fill={color}>
        <path d="M41.444 48.8542C39.1269 52.3158 36.6703 55.6937 32.9294 55.7496C29.1886 55.8333 27.9882 53.5442 23.7449 53.5442C19.4736 53.5442 18.1615 55.6937 14.616 55.8333C10.9589 55.9729 8.19519 52.1483 5.85019 48.7704C1.07644 41.875 -2.58064 29.1729 2.33269 20.6304C4.76144 16.3871 9.11644 13.7071 13.8344 13.6233C17.4078 13.5675 20.8136 16.0521 23.019 16.0521C25.1965 16.0521 29.3282 13.065 33.6553 13.5117C35.4699 13.5954 40.5507 14.2375 43.8169 19.0392C43.5657 19.2067 37.759 22.6125 37.8149 29.6754C37.8986 38.1062 45.2128 40.9258 45.2965 40.9537C45.2128 41.1492 44.124 44.9737 41.444 48.8542ZM25.5036 4.1875C27.5415 1.87042 30.9194 0.111667 33.7111 0C34.074 3.26625 32.7619 6.56042 30.8078 8.90542C28.8815 11.2783 25.699 13.1208 22.5724 12.8696C22.1536 9.65917 23.7169 6.30917 25.5036 4.1875Z" />
      </svg>
      <span style={{ color, fontSize: size * 0.95, fontWeight: 600, fontFamily: "-apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif", letterSpacing: -0.3 }}>
        Pay
      </span>
    </div>
  );
}

/* ─── Apple Pay Wallet Sheet ───────────────────────────── */
function ApplePaySheet({
  total,
  onCancel,
  onSuccess,
}: {
  total: number;
  onCancel: () => void;
  onSuccess: () => void;
}) {
  const [phase, setPhase] = useState<"idle" | "scanning" | "done">("idle");
  const phoneRoot = document.getElementById("phone-frame-root");

  const handleAuthenticate = () => {
    setPhase("scanning");
    setTimeout(() => {
      setPhase("done");
      setTimeout(onSuccess, 700);
    }, 1800);
  };

  const sheet = (
    <div
      className="absolute inset-0 z-[60] flex flex-col justify-end"
      style={{ background: "rgba(0,0,0,0.72)", backdropFilter: "blur(8px)" }}
    >
      <div
        style={{
          background: "#FFFFFF",
          borderRadius: "24px 24px 0 0",
          paddingBottom: 32,
          overflow: "hidden",
        }}
      >
        {/* Drag handle */}
        <div style={{ display: "flex", justifyContent: "center", paddingTop: 10, paddingBottom: 4 }}>
          <div style={{ width: 36, height: 4, background: "rgba(0,0,0,0.12)", borderRadius: 99 }} />
        </div>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 20px 0" }}>
          <button
            onClick={onCancel}
            style={{ background: "#F2F2F7", border: "none", borderRadius: 99, padding: "6px 16px", color: "#1C1C1E", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
          >
            Cancel
          </button>
          {/* Apple Pay wordmark — black on light */}
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <svg width={21 * (45.2965 / 55.837)} height="21" viewBox="0 0 45.2965 55.837" fill="#1C1C1E">
              <path d="M41.444 48.8542C39.1269 52.3158 36.6703 55.6937 32.9294 55.7496C29.1886 55.8333 27.9882 53.5442 23.7449 53.5442C19.4736 53.5442 18.1615 55.6937 14.616 55.8333C10.9589 55.9729 8.19519 52.1483 5.85019 48.7704C1.07644 41.875 -2.58064 29.1729 2.33269 20.6304C4.76144 16.3871 9.11644 13.7071 13.8344 13.6233C17.4078 13.5675 20.8136 16.0521 23.019 16.0521C25.1965 16.0521 29.3282 13.065 33.6553 13.5117C35.4699 13.5954 40.5507 14.2375 43.8169 19.0392C43.5657 19.2067 37.759 22.6125 37.8149 29.6754C37.8986 38.1062 45.2128 40.9258 45.2965 40.9537C45.2128 41.1492 44.124 44.9737 41.444 48.8542ZM25.5036 4.1875C27.5415 1.87042 30.9194 0.111667 33.7111 0C34.074 3.26625 32.7619 6.56042 30.8078 8.90542C28.8815 11.2783 25.699 13.1208 22.5724 12.8696C22.1536 9.65917 23.7169 6.30917 25.5036 4.1875Z" />
            </svg>
            <span style={{ color: "#1C1C1E", fontSize: 22, fontWeight: 600, fontFamily: "-apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif", letterSpacing: -0.5 }}>
              Pay
            </span>
          </div>
          <div style={{ width: 60 }} />
        </div>

        {/* Card visual */}
        <div style={{ margin: "20px 20px 0" }}>
          <div
            style={{
              background: `linear-gradient(135deg, ${BLUE} 0%, ${VIBRANCY} 100%)`,
              borderRadius: 14,
              padding: "16px 18px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
              <div>
                <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 10, margin: 0, letterSpacing: 0.6, textTransform: "uppercase" }}>
                  Smart Park Food Court
                </p>
                <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 11, margin: "3px 0 0", letterSpacing: 0.3 }}>
                  Mada ···· 4291
                </p>
              </div>
              {/* Contactless */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 4a8 8 0 0 1 0 16" stroke="rgba(255,255,255,0.4)" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M12 7a5 5 0 0 1 0 10" stroke="rgba(255,255,255,0.6)" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M12 10a2 2 0 0 1 0 4" stroke="rgba(255,255,255,0.85)" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
              <RiyalSign size={18} color="white" />
              <span style={{ color: "white", fontSize: 26, fontWeight: 700, letterSpacing: -1 }}>
                {total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: "#F2F2F7", margin: "24px 20px 0" }} />

        {/* Face ID area */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "24px 20px 8px" }}>

          {/* Face ID icon with scan animation */}
          <button
            onClick={handleAuthenticate}
            disabled={phase !== "idle"}
            style={{ background: "none", border: "none", cursor: phase === "idle" ? "pointer" : "default", padding: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}
          >
            <div style={{ position: "relative", width: 88, height: 88 }}>

              {/* Base Face ID SVG — gray (idle) or green (done) */}
              <svg width="88" height="88" viewBox="0 0 100 100" fill="none">
                {/* Corner brackets */}
                <path d="M22 5 L5 5 L5 22"  stroke={phase === "done" ? MINT : "#C7C7CC"} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 0.3s" }} />
                <path d="M78 5 L95 5 L95 22" stroke={phase === "done" ? MINT : "#C7C7CC"} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 0.3s" }} />
                <path d="M22 95 L5 95 L5 78" stroke={phase === "done" ? MINT : "#C7C7CC"} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 0.3s" }} />
                <path d="M78 95 L95 95 L95 78" stroke={phase === "done" ? MINT : "#C7C7CC"} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 0.3s" }} />
                {/* Left brow arc */}
                <path d="M27 39 Q35 31 43 39" stroke={phase === "done" ? MINT : "#C7C7CC"} strokeWidth="3.5" strokeLinecap="round" fill="none" style={{ transition: "stroke 0.3s" }} />
                {/* Right brow arc */}
                <path d="M57 39 Q65 31 73 39" stroke={phase === "done" ? MINT : "#C7C7CC"} strokeWidth="3.5" strokeLinecap="round" fill="none" style={{ transition: "stroke 0.3s" }} />
                {/* Nose */}
                <path d="M50 45 L45 58 Q50 61 55 58" stroke={phase === "done" ? MINT : "#C7C7CC"} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" style={{ transition: "stroke 0.3s" }} />
                {/* Mouth */}
                <path d="M36 70 Q50 80 64 70" stroke={phase === "done" ? MINT : "#C7C7CC"} strokeWidth="3.5" strokeLinecap="round" fill="none" style={{ transition: "stroke 0.3s" }} />
              </svg>

              {/* Green reveal layer — clips from top during scan */}
              {phase === "scanning" && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    animation: "faceIdReveal 1.5s ease-in-out infinite",
                  }}
                >
                  <svg width="88" height="88" viewBox="0 0 100 100" fill="none">
                    <path d="M22 5 L5 5 L5 22"  stroke={MINT} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M78 5 L95 5 L95 22" stroke={MINT} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M22 95 L5 95 L5 78" stroke={MINT} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M78 95 L95 95 L95 78" stroke={MINT} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M27 39 Q35 31 43 39" stroke={MINT} strokeWidth="3.5" strokeLinecap="round" fill="none" />
                    <path d="M57 39 Q65 31 73 39" stroke={MINT} strokeWidth="3.5" strokeLinecap="round" fill="none" />
                    <path d="M50 45 L45 58 Q50 61 55 58" stroke={MINT} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <path d="M36 70 Q50 80 64 70" stroke={MINT} strokeWidth="3.5" strokeLinecap="round" fill="none" />
                  </svg>
                </div>
              )}

              {/* Horizontal scan line */}
              {phase === "scanning" && (
                <div
                  style={{
                    position: "absolute",
                    left: -4,
                    right: -4,
                    height: 2,
                    borderRadius: 2,
                    background: `linear-gradient(90deg, transparent, ${MINT}99, ${MINT}, ${MINT}99, transparent)`,
                    boxShadow: `0 0 10px 2px ${MINT}66`,
                    animation: "faceIdScanLine 1.5s ease-in-out infinite",
                    pointerEvents: "none",
                  }}
                />
              )}

              {/* Done checkmark overlay */}
              {phase === "done" && (
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: MINT, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <CheckCircle2 size={22} color={BLUE} />
                  </div>
                </div>
              )}
            </div>

            {/* Status label */}
            <p style={{ color: phase === "idle" ? "#3C3C43" : phase === "scanning" ? BLUE : "#10774A", fontSize: 14, fontWeight: 600, margin: 0, textAlign: "center", transition: "color 0.3s" }}>
              {phase === "idle" ? "Pay with Face ID" : phase === "scanning" ? "Scanning…" : "Authenticated"}
            </p>
          </button>

          <p style={{ color: "#AEAEB2", fontSize: 11, margin: "10px 0 0", textAlign: "center" }}>
            {phase === "idle" ? "Tap to authenticate" : ""}
          </p>
        </div>

        <style>{`
          @keyframes faceIdReveal {
            0%   { clip-path: inset(0 0 100% 0); }
            70%  { clip-path: inset(0 0 0%   0); }
            100% { clip-path: inset(0 0 0%   0); }
          }
          @keyframes faceIdScanLine {
            0%   { top: 0px;  opacity: 1; }
            70%  { top: 84px; opacity: 1; }
            90%  { top: 88px; opacity: 0; }
            100% { top: 88px; opacity: 0; }
          }
        `}</style>
      </div>
    </div>
  );

  return phoneRoot ? createPortal(sheet, phoneRoot) : null;
}

/* ─── Credit card form ─────────────────────────────────── */
function CardForm() {
  const [cardNum, setCardNum] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [focused, setFocused] = useState<string | null>(null);

  const formatCardNum = (v: string) =>
    v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

  const formatExpiry = (v: string) => {
    const digits = v.replace(/\D/g, "").slice(0, 4);
    return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  };

  const inputStyle = (name: string): React.CSSProperties => ({
    width: "100%",
    height: 48,
    padding: "0 14px",
    borderRadius: 7,
    border: `1.5px solid ${focused === name ? BLUE : "#E5E7EB"}`,
    background: "#F9FAFB",
    fontSize: 14,
    color: "#111827",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.15s",
    fontFamily: "Inter, sans-serif",
  });

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: 11,
    fontWeight: 600,
    color: "#6B7280",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  };

  /* Masked display for card visual */
  const displayNum = cardNum
    ? cardNum.replace(/\d(?=\d{4})/g, "·")
    : "···· ···· ···· ····";

  return (
    <div style={{ marginTop: 4 }}>
      {/* Card preview */}
      

      {/* Fields */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div>
          <label style={labelStyle}>Card Number</label>
          <input
            type="text"
            inputMode="numeric"
            placeholder="0000 0000 0000 0000"
            value={cardNum}
            onChange={e => setCardNum(formatCardNum(e.target.value))}
            onFocus={() => setFocused("num")}
            onBlur={() => setFocused(null)}
            style={inputStyle("num")}
          />
        </div>
        <div>
          <label style={labelStyle}>Cardholder Name</label>
          <input
            type="text"
            placeholder="Name on card"
            value={cardName}
            onChange={e => setCardName(e.target.value.toUpperCase())}
            onFocus={() => setFocused("name")}
            onBlur={() => setFocused(null)}
            style={inputStyle("name")}
          />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div>
            <label style={labelStyle}>Expiry Date</label>
            <input
              type="text"
              inputMode="numeric"
              placeholder="MM/YY"
              value={expiry}
              onChange={e => setExpiry(formatExpiry(e.target.value))}
              onFocus={() => setFocused("exp")}
              onBlur={() => setFocused(null)}
              style={inputStyle("exp")}
            />
          </div>
          <div>
            <label style={labelStyle}>CVV</label>
            <input
              type="text"
              inputMode="numeric"
              placeholder="···"
              maxLength={4}
              value={cvv}
              onChange={e => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
              onFocus={() => setFocused("cvv")}
              onBlur={() => setFocused(null)}
              style={{ ...inputStyle("cvv"), letterSpacing: cvv ? 4 : 0 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Main screen ──────────────────────────────────────── */
export function FoodCheckoutScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { clearCart } = useFoodCart();

  const cartItems: CartItem[] = location.state?.cartItems ?? [];
  const [paymentMethod, setPaymentMethod] = useState<"card" | "apple_pay">("apple_pay");
  const [showApplePay, setShowApplePay] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col min-h-full items-center justify-center p-6" style={{ background: "#F0F2FA", fontFamily: "Inter, sans-serif" }}>
        <p>No items in cart</p>
        <button onClick={() => navigate("/food")} style={{ padding: "10px 20px", background: BLUE, color: "white", borderRadius: 7, marginTop: 10 }}>
          Browse Food
        </button>
      </div>
    );
  }

  const subtotal = cartItems.reduce((acc, i) => acc + i.unitPrice * i.quantity, 0);
  const vat = subtotal * 0.15;
  const total = subtotal + vat;

  const handleCardPay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      navigate("/food/success", { state: { cartItems, total: total.toFixed(2) } });
    }, 1500);
  };

  const handlePayPress = () => {
    if (paymentMethod === "apple_pay") {
      setShowApplePay(true);
    } else {
      handleCardPay();
    }
  };

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "#F0F2FA", fontFamily: "Inter, sans-serif" }}>

      {/* Header */}
      <div className="shrink-0 flex items-center gap-3 px-4 py-4" style={{ background: BLUE }}>
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="flex items-center justify-center"
          style={{ width: 40, height: 40, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", cursor: "pointer", borderRadius: 7 }}
        >
          <ChevronLeft size={20} color="white" />
        </button>
        <h1 style={{ fontSize: 18, fontWeight: 700, color: "white", margin: 0, fontFamily: "Readex Pro, Inter, sans-serif" }}>
          Checkout
        </h1>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: "auto", minHeight: 0 }}>

        {/* Order Summary */}
        <div className="bg-white p-4 mb-3">
          <h2 style={{ fontSize: 15, fontWeight: 700, color: BLUE, fontFamily: "Readex Pro, Inter, sans-serif", margin: "0 0 14px" }}>
            Order Summary
          </h2>
          <div className="flex flex-col gap-3">
            {cartItems.map(item => (
              <div key={item.key} className="flex gap-3 items-center">
                <div style={{ width: 52, height: 52, borderRadius: 7, overflow: "hidden", background: "#E5E7EB", flexShrink: 0 }}>
                  <ImageWithFallback src={item.meal.image} alt={item.meal.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p style={{ fontSize: 13, fontWeight: 700, color: "#111827", margin: 0, lineHeight: 1.3 }}>
                    {item.meal.name}
                  </p>
                  {item.variantLabel && (
                    <p style={{ fontSize: 11, color: VIBRANCY, margin: "1px 0 0", fontWeight: 600 }}>
                      {item.variantLabel}
                    </p>
                  )}
                  <p style={{ fontSize: 11, color: "#9CA3AF", margin: "1px 0 0" }}>× {item.quantity}</p>
                </div>
                <span style={{ fontSize: 14, fontWeight: 800, color: BLUE, display: "inline-flex", alignItems: "center", gap: 2, flexShrink: 0 }}>
                  <RiyalSign size={12} color="blue" />{(item.unitPrice * item.quantity).toFixed(0)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Pickup */}
        <div className="bg-white p-4 mb-3">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center justify-center rounded-full" style={{ width: 32, height: 32, background: `${MINT}30` }}>
              <Clock size={16} color="#10774A" />
            </div>
            <div>
              <h2 style={{ fontSize: 15, fontWeight: 700, color: "#111827", margin: 0 }}>Pick up only</h2>
              <p style={{ fontSize: 13, color: "#6B7280", margin: 0 }}>Ready in 15–20 minutes</p>
            </div>
          </div>
          <div className="p-3" style={{ background: "#F9FAFB", borderRadius: 7, border: "1px solid #E5E7EB" }}>
            <p style={{ fontSize: 13, color: "#4B5563", margin: 0, lineHeight: 1.4 }}>
              Your order will be prepared at the <strong>Food Court</strong> in Zone B. We'll notify you when it's ready.
            </p>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white p-4 mb-3">
          <h2 style={{ fontSize: 15, fontWeight: 700, color: BLUE, fontFamily: "Readex Pro, Inter, sans-serif", margin: "0 0 14px" }}>
            Payment Method
          </h2>
          <div className="flex flex-col gap-3">

            {/* Apple Pay option */}
            <button
              onClick={() => setPaymentMethod("apple_pay")}
              className="flex items-center gap-3 w-full p-3 text-left"
              style={{
                borderRadius: 7,
                border: `1.5px solid ${paymentMethod === "apple_pay" ? BLUE : "#E5E7EB"}`,
                background: paymentMethod === "apple_pay" ? `${BLUE}08` : "white",
                cursor: "pointer",
              }}
            >
              {/* Apple Pay logo tile */}
              <div
                className="flex items-center justify-center"
                style={{ width: 48, height: 36, background: "black", borderRadius: 7, flexShrink: 0 }}
              >
                <ApplePayLogo size={15} color="white" />
              </div>
              <span style={{ flex: 1, fontSize: 15, fontWeight: 600, color: "#111827" }}>Apple Pay</span>
              {paymentMethod === "apple_pay" && <CheckCircle2 size={20} color={BLUE} fill={MINT} />}
            </button>

            {/* Credit/Debit Card option */}
            <button
              onClick={() => setPaymentMethod("card")}
              className="flex items-center gap-3 w-full p-3 text-left"
              style={{
                borderRadius: 7,
                border: `1.5px solid ${paymentMethod === "card" ? BLUE : "#E5E7EB"}`,
                background: paymentMethod === "card" ? `${BLUE}08` : "white",
                cursor: "pointer",
              }}
            >
              <div className="flex items-center justify-center" style={{ width: 48, height: 36, background: "#F3F4F6", borderRadius: 7, flexShrink: 0 }}>
                <CreditCard size={20} color="#4B5563" />
              </div>
              <span style={{ flex: 1, fontSize: 15, fontWeight: 600, color: "#111827" }}>Credit / Debit Card</span>
              {paymentMethod === "card" && <CheckCircle2 size={20} color={BLUE} fill={MINT} />}
            </button>
          </div>

          {/* Credit card form — only shown when card is selected */}
          {paymentMethod === "card" && (
            <div style={{ marginTop: 16 }}>
              <CardForm />
            </div>
          )}
        </div>

        {/* Bill */}
        <div className="bg-white p-4 mb-3">
          <div className="flex justify-between items-center mb-2">
            <span style={{ fontSize: 14, color: "#6B7280" }}>
              Subtotal ({cartItems.reduce((a, i) => a + i.quantity, 0)} items)
            </span>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#111827", display: "inline-flex", alignItems: "center", gap: 2 }}>
              <RiyalSign size={12} color="black" />{subtotal.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center mb-4">
            <span style={{ fontSize: 14, color: "#6B7280" }}>VAT (15%)</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#111827", display: "inline-flex", alignItems: "center", gap: 2 }}>
              <RiyalSign size={12} color="black" />{vat.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center pt-3" style={{ borderTop: "1px dashed #E5E7EB" }}>
            <span style={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>Total</span>
            <span style={{ fontSize: 20, fontWeight: 800, color: BLUE, display: "inline-flex", alignItems: "center", gap: 2 }}>
              <RiyalSign size={17} color="blue" />{total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Footer — fixed, never scrolls */}
      <div className="shrink-0 bg-white px-5 py-4" style={{ boxShadow: "0 -4px 16px rgba(0,0,0,0.08)" }}>
        <button
          onClick={handlePayPress}
          disabled={isProcessing}
          className="w-full flex items-center justify-center gap-2"
          style={{
            height: 52,
            background: "black",
            color: "white",
            borderRadius: 7,
            border: "none",
            fontSize: 16,
            fontWeight: 600,
            cursor: isProcessing ? "not-allowed" : "pointer",
            opacity: isProcessing ? 0.7 : 1,
            fontFamily: paymentMethod === "apple_pay" ? "-apple-system, BlinkMacSystemFont, sans-serif" : "Inter, sans-serif",
          }}
        >
          {isProcessing ? (
            "Processing…"
          ) : paymentMethod === "apple_pay" ? (
            <ApplePayLogo size={20} color="white" />
          ) : (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "Inter, sans-serif", background: "none" }}>
              Pay <RiyalSign size={15} color="white" />{total.toFixed(2)}
            </span>
          )}
        </button>
      </div>

      {/* Apple Pay simulation sheet */}
      {showApplePay && (
        <ApplePaySheet
          total={total}
          onCancel={() => setShowApplePay(false)}
          onSuccess={() => {
            setShowApplePay(false);
            clearCart();
            navigate("/food/success", { state: { cartItems, total: total.toFixed(2) } });
          }}
        />
      )}
    </div>
  );
}
