/**
 * TicketSelectionScreen — Step 1 of checkout
 * Choose date, time slot, ticket types, and add-ons
 * Features: AI best-time suggestion, quantity selectors, promo code
 */

import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import {
  ArrowLeft, Minus, Plus, Sparkles, Tag, ChevronRight, Check,
} from "lucide-react";
import { TICKETS } from "../data/ticketsData";
import { RiyalSign } from "../components/RiyalSign";

const BLUE = "#001081";
const MINT = "#1FED93";
const BG   = "#F0F2FA";

/* ── Date helpers ─────────────────────────────────────── */
const TODAY = new Date("2026-05-12T00:00:00");
const DAYS  = ["SUN","MON","TUE","WED","THU","FRI","SAT"];
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function getDateRange() {
  return Array.from({ length: 10 }, (_, i) => {
    const d = new Date(TODAY);
    d.setDate(TODAY.getDate() + i);
    return {
      key: d.toISOString().slice(0, 10),
      day: DAYS[d.getDay()],
      date: d.getDate(),
      month: MONTHS[d.getMonth()],
      isToday: i === 0,
    };
  });
}
const DATE_RANGE = getDateRange();

const TIME_SLOTS = [
  { time: "9:00 AM", available: true,  crowd: "low" },
  { time: "10:00 AM", available: true,  crowd: "medium" },
  { time: "11:30 AM", available: true,  crowd: "high" },
  { time: "1:00 PM",  available: false, crowd: "high" },
  { time: "2:30 PM",  available: true,  crowd: "medium" },
  { time: "4:00 PM",  available: true,  crowd: "medium" },
  { time: "6:30 PM",  available: true,  crowd: "low", aiPick: true },
  { time: "8:00 PM",  available: true,  crowd: "low" },
];

const ADD_ONS = [
  { id: "fast-track", label: "Fast Track Entry",    price: 15, desc: "Skip the queue" },
  { id: "audio",      label: "Guided Audio Tour",   price: 10, desc: "Self-guided audio narration" },
  { id: "parking",    label: "Parking Pass",         price: 25, desc: "Nearest car park" },
  { id: "locker",     label: "Locker Rental",        price: 8,  desc: "Secure storage on-site" },
];

/* ── Quantity counter ─────────────────────────────────── */
function Counter({
  label, sublabel, price, qty, onDec, onInc, min = 0, max = 10,
}: {
  label: string; sublabel: string; price: React.ReactNode;
  qty: number; onDec: () => void; onInc: () => void;
  min?: number; max?: number;
}) {
  return (
    <div className="flex items-center justify-between py-3" style={{ borderBottom: "1px solid #F0F2FA" }}>
      <div>
        <p style={{ fontSize: 14, fontWeight: 600, color: "#212121", margin: 0 }}>{label}</p>
        <p style={{ fontSize: 12, color: "#9CA3AF", margin: "2px 0 0" }}>{sublabel} · {price}</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onDec}
          aria-label={`Decrease ${label}`}
          disabled={qty <= min}
          className="flex items-center justify-center"
          style={{
            width: 36, height: 36, borderRadius: 7,
            background: qty <= min ? "#F0F2FA" : "#EEF0FB",
            border: "none", cursor: qty <= min ? "not-allowed" : "pointer",
          }}
        >
          <Minus size={16} color={qty <= min ? "#D1D5DB" : BLUE} aria-hidden="true" />
        </button>
        <span
          aria-live="polite"
          aria-label={`${qty} ${label}`}
          style={{ fontSize: 18, fontWeight: 800, color: BLUE, minWidth: 24, textAlign: "center" }}
        >
          {qty}
        </span>
        <button
          type="button"
          onClick={onInc}
          aria-label={`Increase ${label}`}
          disabled={qty >= max}
          className="flex items-center justify-center"
          style={{
            width: 36, height: 36, borderRadius: 7,
            background: qty >= max ? "#F0F2FA" : BLUE,
            border: "none", cursor: qty >= max ? "not-allowed" : "pointer",
          }}
        >
          <Plus size={16} color={qty >= max ? "#D1D5DB" : "white"} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function TicketSelectionScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const ticketId = location.state?.ticketId ?? "ar-garden";
  const ticket   = TICKETS.find((t) => t.id === ticketId) ?? TICKETS[0];

  const [selectedDate, setSelectedDate] = useState(DATE_RANGE[1].key);
  const [selectedTime, setSelectedTime] = useState("");
  const [adults,   setAdults]   = useState(1);
  const [children, setChildren] = useState(0);
  const [seniors,  setSeniors]  = useState(0);
  const [family,   setFamily]   = useState(0);
  const [addOns,   setAddOns]   = useState<Set<string>>(new Set());
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState(false);

  const toggleAddOn = (id: string) => {
    setAddOns((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const applyPromo = () => {
    if (promoCode.toUpperCase() === "PARK20") {
      setPromoApplied(true);
      setPromoError(false);
    } else {
      setPromoError(true);
      setPromoApplied(false);
    }
  };

  /* ── Total calculation ────────────────────────────────── */
  const subTotal =
    adults   * ticket.price +
    children * ticket.childPrice +
    seniors  * ticket.seniorPrice +
    family   * ticket.familyPrice +
    ADD_ONS.filter((a) => addOns.has(a.id)).reduce((sum, a) => sum + a.price, 0);

  const discount  = promoApplied ? Math.round(subTotal * 0.2) : 0;
  const afterDiscount = subTotal - discount;
  const totalGuests = adults + children + seniors + family * 4;
  const canContinue = (adults + children + seniors + family) > 0 && selectedTime !== "";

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
            aria-label="Go back"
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
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", margin: 0 }}>Step 1 of 3 · Select Tickets</p>
            <h1 style={{ fontSize: 18, fontWeight: 700, color: "white", margin: 0, fontFamily: "Readex Pro, Inter, sans-serif" }}>
              {ticket.title}
            </h1>
          </div>
        </div>

        {/* Progress bar */}
        <div className="px-4 pb-4">
          <div style={{ height: 4, background: "rgba(255,255,255,0.2)", borderRadius: 2 }} aria-hidden="true">
            <div style={{ width: "33%", height: "100%", background: MINT, borderRadius: 2 }} />
          </div>
        </div>
      </div>

      {/* ══ SCROLLABLE CONTENT ══════════════════════════════ */}
      <div className="flex-1 pb-36" style={{ overflowY: "auto" }}>

        {/* ── AI Best Time Suggestion ─────────────────────── */}
        <div className="px-4 pt-4 mb-3">
          <div
            className="flex items-center gap-3 p-3"
            style={{
              background: "linear-gradient(135deg, #EEF0FB 0%, #E8EAF6 100%)",
              border: "1.5px solid #C2C7E9",
              borderRadius: 7,
            }}
          >
            <div
              style={{ width: 36, height: 36, background: BLUE, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
              aria-hidden="true"
            >
              <Sparkles size={16} color={MINT} />
            </div>
            <div>
              <p style={{ fontSize: 12, fontWeight: 700, color: BLUE, margin: 0 }}>AI Smart Pick</p>
              <p style={{ fontSize: 13, color: "#374151", margin: "1px 0 0" }}>
                Best slot: <strong style={{ color: "#10774A" }}>6:30 PM</strong> — Low crowd · Clear weather
              </p>
            </div>
          </div>
        </div>

        {/* ── Date Picker ─────────────────────────────────── */}
        <div className="px-4 mb-4">
          <div
            style={{
              background: "white",
              borderRadius: 7,
              border: "1.5px solid #EAEDF7",
              boxShadow: "0 2px 8px rgba(0,16,129,0.05)",
              overflow: "hidden",
            }}
          >
            <p style={{ fontSize: 14, fontWeight: 700, color: BLUE, padding: "14px 16px 10px", margin: 0 }}>
              Select Date
            </p>
            <div
              className="flex gap-2 no-scrollbar"
              style={{
                overflowX: "auto",
                paddingLeft: 14,
                paddingRight: 14,
                paddingBottom: 16,
                scrollSnapType: "x mandatory",
              }}
            >
              {DATE_RANGE.map((d) => (
                <button
                  key={d.key}
                  type="button"
                  onClick={() => setSelectedDate(d.key)}
                  aria-pressed={selectedDate === d.key}
                  aria-label={`${d.day} ${d.date} ${d.month}`}
                  className="flex flex-col items-center justify-center"
                  style={{
                    flexShrink: 0,
                    scrollSnapAlign: "start",
                    width: 54,
                    height: 68,
                    borderRadius: 7,
                    border: selectedDate === d.key ? "none" : "1.5px solid #EAEDF7",
                    background: selectedDate === d.key ? BLUE : "white",
                    cursor: "pointer",
                  }}
                >
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: selectedDate === d.key ? "rgba(255,255,255,0.75)" : "#9CA3AF",
                      letterSpacing: "0.4px",
                    }}
                  >
                    {d.isToday ? "TODAY" : d.day}
                  </span>
                  <span
                    style={{
                      fontSize: 22,
                      fontWeight: 800,
                      color: selectedDate === d.key ? "white" : BLUE,
                      lineHeight: 1.1,
                    }}
                  >
                    {d.date}
                  </span>
                  <span style={{ fontSize: 10, color: selectedDate === d.key ? "rgba(255,255,255,0.7)" : "#9CA3AF" }}>
                    {d.month}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Time Slot ──────────────────────────────────── */}
        <div className="px-4 mb-4">
          <div
            style={{
              background: "white",
              borderRadius: 7,
              border: "1.5px solid #EAEDF7",
              boxShadow: "0 2px 8px rgba(0,16,129,0.05)",
              padding: "14px 16px 16px",
            }}
          >
            <p style={{ fontSize: 14, fontWeight: 700, color: BLUE, margin: "0 0 12px" }}>
              Select Time
            </p>
            <div className="grid grid-cols-2 gap-2">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot.time}
                  type="button"
                  onClick={() => slot.available && setSelectedTime(slot.time)}
                  aria-pressed={selectedTime === slot.time}
                  aria-disabled={!slot.available}
                  aria-label={`${slot.time}${slot.aiPick ? " — AI recommended" : ""}`}
                  className="flex items-center justify-between px-3"
                  style={{
                    height: 44,
                    borderRadius: 7,
                    border: selectedTime === slot.time
                      ? `2px solid ${BLUE}`
                      : slot.aiPick
                      ? `2px solid ${MINT}`
                      : "1.5px solid #EAEDF7",
                    background: selectedTime === slot.time
                      ? BLUE
                      : slot.available ? "white" : "#F9FAFB",
                    cursor: slot.available ? "pointer" : "not-allowed",
                    opacity: slot.available ? 1 : 0.5,
                    position: "relative",
                  }}
                >
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: selectedTime === slot.time
                        ? "white"
                        : slot.available ? "#212121" : "#9CA3AF",
                    }}
                  >
                    {slot.time}
                  </span>
                  {slot.aiPick && selectedTime !== slot.time && (
                    <Sparkles size={13} color={BLUE} aria-hidden="true" />
                  )}
                  {selectedTime === slot.time && (
                    <Check size={13} color="white" aria-hidden="true" />
                  )}
                  {!slot.available && (
                    <span style={{ fontSize: 9, fontWeight: 700, color: "#DC2626", background: "#FEE2E2", padding: "1px 5px", borderRadius: 3 }}>
                      FULL
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Ticket Types ────────────────────────────────── */}
        <div className="px-4 mb-4">
          <div
            style={{
              background: "white",
              borderRadius: 7,
              border: "1.5px solid #EAEDF7",
              boxShadow: "0 2px 8px rgba(0,16,129,0.05)",
              padding: "14px 16px 8px",
            }}
          >
            <p style={{ fontSize: 14, fontWeight: 700, color: BLUE, margin: "0 0 4px" }}>
              Ticket Types
            </p>
            <Counter
              label="Adult"
              sublabel="Age 18+"
              price={ticket.price === 0 ? "Free" : <><RiyalSign size={11} color="blue" />{ticket.price}</>}
              qty={adults}
              onDec={() => setAdults(Math.max(0, adults - 1))}
              onInc={() => setAdults(adults + 1)}
              min={0}
            />
            <Counter
              label="Child"
              sublabel="Age 5–17"
              price={ticket.childPrice === 0 ? "Free" : <><RiyalSign size={11} color="blue" />{ticket.childPrice}</>}
              qty={children}
              onDec={() => setChildren(Math.max(0, children - 1))}
              onInc={() => setChildren(children + 1)}
            />
            <Counter
              label="Senior"
              sublabel="Age 65+"
              price={ticket.seniorPrice === 0 ? "Free" : <><RiyalSign size={11} color="blue" />{ticket.seniorPrice}</>}
              qty={seniors}
              onDec={() => setSeniors(Math.max(0, seniors - 1))}
              onInc={() => setSeniors(seniors + 1)}
            />
            {ticket.familyPrice > 0 && (
              <Counter
                label="Family Package"
                sublabel="2 Adults + 2 Children"
                price={<><RiyalSign size={11} color="blue" />{ticket.familyPrice}</>}
                qty={family}
                onDec={() => setFamily(Math.max(0, family - 1))}
                onInc={() => setFamily(family + 1)}
                min={0}
                max={3}
              />
            )}
          </div>
        </div>

        {/* ── Add-ons ─────────────────────────────────────── */}
        <div className="px-4 mb-4">
          <div
            style={{
              background: "white",
              borderRadius: 7,
              border: "1.5px solid #EAEDF7",
              boxShadow: "0 2px 8px rgba(0,16,129,0.05)",
              padding: "14px 16px 16px",
            }}
          >
            <p style={{ fontSize: 14, fontWeight: 700, color: BLUE, margin: "0 0 12px" }}>
              Add-ons
            </p>
            <div className="flex flex-col gap-2">
              {ADD_ONS.map((ao) => (
                <button
                  key={ao.id}
                  type="button"
                  onClick={() => toggleAddOn(ao.id)}
                  aria-pressed={addOns.has(ao.id)}
                  aria-label={`${ao.label} — ${ao.price} SAR`}
                  className="w-full flex items-center gap-3 text-left"
                  style={{
                    height: 54,
                    paddingLeft: 12,
                    paddingRight: 12,
                    borderRadius: 7,
                    border: addOns.has(ao.id) ? `2px solid ${BLUE}` : "1.5px solid #EAEDF7",
                    background: addOns.has(ao.id) ? "#EEF0FB" : "white",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      width: 22, height: 22,
                      borderRadius: 5,
                      border: addOns.has(ao.id) ? "none" : "2px solid #D1D5DB",
                      background: addOns.has(ao.id) ? BLUE : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                    aria-hidden="true"
                  >
                    {addOns.has(ao.id) && <Check size={13} color="white" />}
                  </div>
                  <div className="flex-1">
                    <p style={{ fontSize: 13, fontWeight: 600, color: "#212121", margin: 0 }}>{ao.label}</p>
                    <p style={{ fontSize: 11, color: "#9CA3AF", margin: 0 }}>{ao.desc}</p>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: BLUE, flexShrink: 0, display: "inline-flex", alignItems: "center", gap: 1 }}>
                    +<RiyalSign size={12} color="blue" />{ao.price}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Promo Code ──────────────────────────────────── */}
        <div className="px-4 mb-4">
          <div
            style={{
              background: "white",
              borderRadius: 7,
              border: promoApplied ? "1.5px solid #10774A" : "1.5px solid #EAEDF7",
              boxShadow: "0 2px 8px rgba(0,16,129,0.05)",
              padding: "14px 16px",
            }}
          >
            <p style={{ fontSize: 14, fontWeight: 700, color: BLUE, margin: "0 0 10px" }}>
              Promo Code
            </p>
            {promoApplied ? (
              <div className="flex items-center gap-3">
                <div style={{ width: 32, height: 32, background: "#E9FDF4", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }} aria-hidden="true">
                  <Tag size={16} color="#10774A" />
                </div>
                <div className="flex-1">
                  <p style={{ fontSize: 13, fontWeight: 700, color: "#10774A", margin: 0 }}>
                    PARK20 applied — 20% off!
                  </p>
                  <p style={{ fontSize: 11, color: "#9CA3AF", margin: 0, display: "flex", alignItems: "center", gap: 2 }}><RiyalSign size={10} color="gray" />{discount} saved</p>
                </div>
                <button
                  type="button"
                  onClick={() => { setPromoApplied(false); setPromoCode(""); }}
                  aria-label="Remove promo code"
                  style={{ background: "transparent", border: "none", cursor: "pointer", fontSize: 12, color: "#DC2626", fontWeight: 600 }}
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <div
                  className="flex items-center gap-2 flex-1"
                  style={{
                    height: 44,
                    background: "#F9FAFB",
                    border: promoError ? "1.5px solid #DC2626" : "1.5px solid #EAEDF7",
                    borderRadius: 7,
                    paddingLeft: 12,
                  }}
                >
                  <Tag size={15} color="#9CA3AF" aria-hidden="true" />
                  <input
                    type="text"
                    placeholder="Enter promo code"
                    value={promoCode}
                    onChange={(e) => { setPromoCode(e.target.value.toUpperCase()); setPromoError(false); }}
                    aria-label="Promo code"
                    style={{
                      flex: 1, background: "transparent", border: "none", outline: "none",
                      fontSize: 13, color: "#212121", fontFamily: "Inter, sans-serif",
                      letterSpacing: "0.5px",
                    }}
                  />
                </div>
                <button
                  type="button"
                  onClick={applyPromo}
                  disabled={!promoCode}
                  aria-label="Apply promo code"
                  style={{
                    height: 44, paddingLeft: 16, paddingRight: 16,
                    background: promoCode ? BLUE : "#D1D5DB",
                    border: "none", borderRadius: 7,
                    fontSize: 13, fontWeight: 700, color: "white",
                    cursor: promoCode ? "pointer" : "not-allowed",
                  }}
                >
                  Apply
                </button>
              </div>
            )}
            {promoError && (
              <p style={{ fontSize: 12, color: "#DC2626", margin: "6px 0 0" }}>
                Invalid promo code. Try PARK20 for 20% off.
              </p>
            )}
          </div>
        </div>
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
        {/* Summary row */}
        <div className="flex items-center justify-between mb-3">
          <div>
            <p style={{ fontSize: 11, color: "#9CA3AF", margin: 0 }}>
              {totalGuests} guest{totalGuests !== 1 ? "s" : ""} · {selectedTime || "No time selected"}
            </p>
            <p style={{ fontSize: 20, fontWeight: 800, color: BLUE, margin: 0, display: "flex", alignItems: "center", gap: 2 }}>
              {afterDiscount === 0 ? "Free" : <><RiyalSign size={18} color="blue" />{afterDiscount}</>}
            </p>
          </div>
          {!canContinue && (
            <span style={{ fontSize: 11, color: "#9CA3AF" }}>
              {adults + children + seniors + family === 0 ? "Add guests" : "Choose a time"}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() =>
            canContinue &&
            navigate("/tickets/checkout", {
              state: {
                ticketId: ticket.id,
                date: selectedDate,
                time: selectedTime,
                adults,
                children,
                seniors,
                family,
                addOns: Array.from(addOns),
                discount,
                subTotal: afterDiscount,
              },
            })
          }
          aria-label="Continue to order summary"
          aria-disabled={!canContinue}
          className="w-full flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
          style={{
            height: 52,
            background: canContinue ? BLUE : "#D1D5DB",
            border: "none",
            borderRadius: 7,
            cursor: canContinue ? "pointer" : "not-allowed",
          }}
        >
          <span style={{ fontSize: 15, fontWeight: 700, color: "white" }}>Review Order</span>
          <ChevronRight size={18} color="white" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}