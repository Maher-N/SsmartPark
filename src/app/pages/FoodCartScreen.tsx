import { useNavigate } from "react-router";
import { ChevronLeft, Trash2, Plus, Minus, ShoppingCart } from "lucide-react";
import { RiyalSign } from "../components/RiyalSign";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useFoodCart, type CartItem } from "../context/FoodCartContext";

const BLUE = "#001081";
const VIBRANCY = "#525DC1";
const MINT = "#1FED93";

function CartItemRow({ item }: { item: CartItem }) {
  const { updateQuantity, removeItem } = useFoodCart();
  const lineTotal = item.unitPrice * item.quantity;

  return (
    <div className="flex gap-3 py-4" style={{ borderBottom: "1px solid #F3F4F6" }}>
      <div style={{ width: 72, height: 72, borderRadius: 7, overflow: "hidden", background: "#E5E7EB", flexShrink: 0 }}>
        <ImageWithFallback src={item.meal.image} alt={item.meal.name} className="w-full h-full object-cover" />
      </div>

      <div className="flex-1 min-w-0">
        <p style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: 0, lineHeight: 1.3 }}>
          {item.meal.name}
        </p>
        {item.variantLabel && (
          <p style={{ fontSize: 12, color: VIBRANCY, margin: "2px 0 0", fontWeight: 600 }}>
            {item.variantLabel}
          </p>
        )}
        <p style={{ fontSize: 12, color: "#9CA3AF", margin: "2px 0 0" }}>{item.meal.restaurant}</p>

        <div className="flex items-center justify-between mt-3">
          {/* Stepper — "-" has a right border to separate it from the white qty area */}
          <div className="flex items-center" style={{ border: `1.5px solid #E5E7EB`, borderRadius: 7, overflow: "hidden" }}>
            <button
              onClick={() => updateQuantity(item.key, item.quantity - 1)}
              aria-label="Decrease quantity"
              style={{ width: 32, height: 32, background: "white", border: "none", borderRight: "1.5px solid #E5E7EB", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
            >
              <Minus size={13} color={BLUE} />
            </button>
            <span style={{ width: 34, textAlign: "center", fontSize: 14, fontWeight: 700, color: "#111827", flexShrink: 0 }}>
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.key, item.quantity + 1)}
              aria-label="Increase quantity"
              style={{ width: 32, height: 32, background: BLUE, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
            >
              <Plus size={13} color="white" />
            </button>
          </div>

          <span style={{ fontSize: 15, fontWeight: 800, color: BLUE, display: "inline-flex", alignItems: "center", gap: 3 }}>
            <RiyalSign size={13} color="blue" />{lineTotal}
          </span>
        </div>
      </div>

      <button
        onClick={() => removeItem(item.key)}
        style={{ background: "none", border: "none", cursor: "pointer", padding: 4, alignSelf: "flex-start", flexShrink: 0 }}
        aria-label="Remove item"
      >
        <Trash2 size={16} color="#EF4444" />
      </button>
    </div>
  );
}

export function FoodCartScreen() {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useFoodCart();

  const vat = totalPrice * 0.15;
  const total = totalPrice + vat;

  if (items.length === 0) {
    return (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "#F0F2FA", fontFamily: "Inter, sans-serif" }}>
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
            My Cart
          </h1>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <div className="flex items-center justify-center rounded-full mb-5" style={{ width: 80, height: 80, background: `${BLUE}10` }}>
            <ShoppingCart size={36} color={BLUE} />
          </div>
          <p style={{ fontSize: 18, fontWeight: 700, color: "#111827", margin: 0 }}>Your cart is empty</p>
          <p style={{ fontSize: 14, color: "#9CA3AF", textAlign: "center", marginTop: 6, marginBottom: 24 }}>
            Add some delicious food to get started
          </p>
          <button
            onClick={() => navigate("/food")}
            style={{ height: 48, paddingLeft: 32, paddingRight: 32, background: BLUE, borderRadius: 7, border: "none", cursor: "pointer", color: "white", fontSize: 15, fontWeight: 700 }}
          >
            Browse Food
          </button>
        </div>
      </div>
    );
  }

  return (
    /* height:100% + flex col → footer never scrolls away */
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "#F0F2FA", fontFamily: "Inter, sans-serif" }}>

      {/* Header */}
      <div className="shrink-0 flex items-center justify-between px-4 py-4" style={{ background: BLUE }}>
        <div className="flex items-center gap-3">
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
            My Cart
          </h1>
        </div>
        <button
          onClick={clearCart}
          style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.25)", borderRadius: 7, padding: "6px 12px", cursor: "pointer", color: "white", fontSize: 12, fontWeight: 600 }}
        >
          Clear all
        </button>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: "auto", minHeight: 0 }}>
        {/* Items */}
        <div className="bg-white px-4" style={{ marginBottom: 10 }}>
          <div style={{ borderBottom: "1px solid #F3F4F6", paddingBottom: 12, paddingTop: 16 }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: "#374151", margin: 0 }}>
              Order from <span style={{ color: BLUE }}>Food Court · Zone B</span>
            </p>
          </div>
          {items.map(item => (
            <CartItemRow key={item.key} item={item} />
          ))}
          <button
            onClick={() => navigate("/food")}
            className="flex items-center gap-2 py-3"
            style={{ background: "none", border: "none", cursor: "pointer", color: VIBRANCY, fontSize: 13, fontWeight: 600 }}
          >
            <Plus size={14} color={VIBRANCY} />
            Add more items
          </button>
        </div>

        {/* Pickup note */}
        <div className="bg-white px-4 py-4" style={{ marginBottom: 10 }}>
          <div className="p-3" style={{ background: `${MINT}20`, borderRadius: 7, border: `1px solid ${MINT}60` }}>
            <p style={{ fontSize: 13, color: "#10774A", margin: 0, lineHeight: 1.4 }}>
              Ready in <strong>15–20 minutes</strong>. Pick up at the Food Court, Zone B.
            </p>
          </div>
        </div>

        {/* Bill */}
        <div className="bg-white px-4 py-4" style={{ marginBottom: 10 }}>
          <p style={{ fontSize: 15, fontWeight: 700, color: BLUE, margin: "0 0 16px", fontFamily: "Readex Pro, Inter, sans-serif" }}>
            Bill Summary
          </p>
          <div className="flex justify-between items-center mb-3">
            <span style={{ fontSize: 14, color: "#6B7280" }}>Subtotal ({items.reduce((a, i) => a + i.quantity, 0)} items)</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#111827", display: "inline-flex", alignItems: "center", gap: 2 }}>
              <RiyalSign size={12} color="black" />{totalPrice.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center mb-4">
            <span style={{ fontSize: 14, color: "#6B7280" }}>VAT (15%)</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#111827", display: "inline-flex", alignItems: "center", gap: 2 }}>
              <RiyalSign size={12} color="black" />{vat.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center pt-4" style={{ borderTop: "1px dashed #E5E7EB" }}>
            <span style={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>Total</span>
            <span style={{ fontSize: 20, fontWeight: 800, color: BLUE, display: "inline-flex", alignItems: "center", gap: 2 }}>
              <RiyalSign size={17} color="blue" />{total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Footer — fixed at bottom, never scrolls */}
      <div className="shrink-0 bg-white px-4 py-4" style={{ boxShadow: "0 -4px 16px rgba(0,0,0,0.08)" }}>
        <button
          onClick={() => navigate("/food/checkout", { state: { cartItems: items, total: total.toFixed(2) } })}
          className="w-full flex items-center justify-between px-5"
          style={{ height: 52, background: BLUE, color: "white", borderRadius: 7, border: "none", fontSize: 16, fontWeight: 700, cursor: "pointer" }}
        >
          <span
            className="flex items-center justify-center"
            style={{ width: 26, height: 26, background: MINT, borderRadius: 5, fontSize: 12, fontWeight: 800, color: BLUE }}
          >
            {items.reduce((a, i) => a + i.quantity, 0)}
          </span>
          <span>Proceed to Checkout</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 2 }}>
            <RiyalSign size={14} color="white" />{total.toFixed(2)}
          </span>
        </button>
      </div>
    </div>
  );
}
