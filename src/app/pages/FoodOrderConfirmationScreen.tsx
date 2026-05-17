import { useMemo } from "react";
import { useLocation, useNavigate } from "react-router";
import { CheckCircle2, Navigation, Home } from "lucide-react";
import { RiyalSign } from "../components/RiyalSign";
import type { CartItem } from "../context/FoodCartContext";

const BLUE = "#001081";
const MINT = "#1FED93";

export function FoodOrderConfirmationScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const cartItems: CartItem[] = location.state?.cartItems ?? [];
  const total: string = location.state?.total ?? "0.00";

  const orderNumber = useMemo(() => Math.floor(1000 + Math.random() * 9000), []);

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col min-h-full items-center justify-center p-6" style={{ background: "#F0F2FA", fontFamily: "Inter, sans-serif" }}>
        <p>No order details</p>
        <button onClick={() => navigate("/")} style={{ padding: "10px 20px", background: BLUE, color: "white", borderRadius: 7, marginTop: 10 }}>
          Go Home
        </button>
      </div>
    );
  }

  const firstRestaurant = cartItems[0]?.meal.restaurant ?? "Food Court";

  return (
    <div className="flex flex-col min-h-full" style={{ background: "#F0F2FA", fontFamily: "Inter, sans-serif" }}>
      <div className="flex-1 flex flex-col items-center pt-14 px-5 pb-6">
        {/* Success icon — decorative, heading conveys the meaning */}
        <div
          className="mb-5 rounded-full flex items-center justify-center"
          aria-hidden="true"
          style={{ width: 80, height: 80, background: `${MINT}20` }}
        >
          <CheckCircle2 size={48} color={MINT} aria-hidden="true" />
        </div>

        <h1 style={{ fontSize: 24, fontWeight: 800, color: BLUE, fontFamily: "Readex Pro, Inter, sans-serif", margin: "0 0 6px", textAlign: "center" }}>
          Order Confirmed!
        </h1>
        <p style={{ fontSize: 14, color: "#6B7280", textAlign: "center", marginBottom: 28, lineHeight: 1.5 }}>
          Your {cartItems.reduce((a, i) => a + i.quantity, 0)} item(s) from{" "}
          <strong>{firstRestaurant}</strong>{cartItems.length > 1 ? " & more" : ""} are being prepared.
        </p>

        {/* Receipt card */}
        <div className="w-full bg-white p-5 mb-5 relative overflow-hidden" style={{ borderRadius: 7, boxShadow: "0 4px 16px rgba(0,0,0,0.06)" }}>
          {/* Receipt cutouts */}
          <div className="absolute top-1/2 left-0 w-6 h-6 rounded-full" style={{ background: "#F0F2FA", transform: "translate(-50%, -50%)" }} />
          <div className="absolute top-1/2 right-0 w-6 h-6 rounded-full" style={{ background: "#F0F2FA", transform: "translate(50%, -50%)" }} />

          <div className="flex justify-between items-center pb-5 mb-5" style={{ borderBottom: "1px dashed #E5E7EB" }}>
            <div>
              <span style={{ display: "block", fontSize: 11, color: "#9CA3AF", marginBottom: 2 }}>Order Number</span>
              <span style={{ fontSize: 18, fontWeight: 700, color: "#111827" }}>#{orderNumber}</span>
            </div>
            <div className="text-right">
              <span style={{ display: "block", fontSize: 11, color: "#9CA3AF", marginBottom: 2 }}>Total Paid</span>
              <span style={{ fontSize: 18, fontWeight: 800, color: BLUE, display: "flex", alignItems: "center", gap: 2, justifyContent: "flex-end" }}>
                <RiyalSign size={16} color="blue" />{total}
              </span>
            </div>
          </div>

          {/* Items summary */}
          <div className="flex flex-col gap-2 pb-5 mb-5" style={{ borderBottom: "1px dashed #E5E7EB" }}>
            {cartItems.map(item => (
              <div key={item.key} className="flex justify-between items-center">
                <span style={{ fontSize: 13, color: "#374151" }}>
                  {item.meal.name}
                  {item.variantLabel ? ` (${item.variantLabel})` : ""}
                  {" "}× {item.quantity}
                </span>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#374151", display: "inline-flex", alignItems: "center", gap: 2 }}>
                  <RiyalSign size={11} color="black" />{(item.unitPrice * item.quantity).toFixed(0)}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <div>
              <span style={{ display: "block", fontSize: 11, color: "#9CA3AF", marginBottom: 2 }}>Pickup Location</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Food Court, Zone B</span>
            </div>
            <div>
              <span style={{ display: "block", fontSize: 11, color: "#9CA3AF", marginBottom: 2 }}>Estimated Time</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>15 – 20 minutes</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => navigate("/navigation")}
          className="w-full flex items-center justify-center gap-2 mb-3"
          style={{ height: 52, background: BLUE, color: "white", borderRadius: 7, border: "none", fontSize: 15, fontWeight: 700, cursor: "pointer" }}
        >
          <Navigation size={18} color="white" />
          Navigate to Food Court
        </button>

        <button
          onClick={() => navigate("/")}
          className="w-full flex items-center justify-center gap-2"
          style={{ height: 52, background: "transparent", color: BLUE, borderRadius: 7, border: `1.5px solid ${BLUE}`, fontSize: 15, fontWeight: 700, cursor: "pointer" }}
        >
          <Home size={18} color={BLUE} />
          Back to Home
        </button>
      </div>
    </div>
  );
}
