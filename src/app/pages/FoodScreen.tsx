import { useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router";
import { ChevronLeft, Search, ShoppingCart, Plus, Minus, X, Check, Utensils } from "lucide-react";
import { RiyalSign } from "../components/RiyalSign";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useFoodCart, type Meal, type MealVariant } from "../context/FoodCartContext";

const BLUE = "#001081";
const VIBRANCY = "#525DC1";
const MINT = "#1FED93";

const CUISINES = [
  { id: "all",     name: "All",     image: "" },
  { id: "burgers", name: "Burgers", image: "https://images.unsplash.com/photo-1625331725309-83e4f3c1373b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW1idXJnZXIlMjBmYXN0JTIwZm9vZCUyMGxvZ298ZW58MXx8fHwxNzc4NjUyMDIzfDA&ixlib=rb-4.1.0&q=80&w=200" },
  { id: "pizza",   name: "Pizza",   image: "https://images.unsplash.com/photo-1582162431507-ef8fa9ce25dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMGxvZ298ZW58MXx8fHwxNzc4NTAzOTM5fDA&ixlib=rb-4.1.0&q=80&w=200" },
  { id: "healthy", name: "Healthy", image: "https://images.unsplash.com/photo-1651352651327-adc2c800bc60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxhZCUyMGxvZ298ZW58MXx8fHwxNzc4NjUyMDIzfDA&ixlib=rb-4.1.0&q=80&w=200" },
  { id: "mexican", name: "Mexican", image: "https://images.unsplash.com/photo-1762117497365-014826424b90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWNvJTIwbG9nb3xlbnwxfHx8fDE3Nzg2NTIwMjN8MA&ixlib=rb-4.1.0&q=80&w=200" },
  { id: "sushi",   name: "Sushi",   image: "https://images.unsplash.com/photo-1651786837200-1fdd09ce3269?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMGxvZ298ZW58MXx8fHwxNzc4NjUyMDIzfDA&ixlib=rb-4.1.0&q=80&w=200" },
  { id: "coffee",  name: "Coffee",  image: "https://images.unsplash.com/photo-1771042101866-9cc184fa2777?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBjdXAlMjBsb2dvfGVufDF8fHx8MTc3ODY1MjAyM3ww&ixlib=rb-4.1.0&q=80&w=200" },
];

const MEALS: Meal[] = [
  {
    id: "m1",
    name: "Classic Cheeseburger",
    restaurant: "Burger House",
    price: 35,
    cuisine: "burgers",
    image: "https://images.unsplash.com/photo-1656439659132-24c68e36b553?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXN0JTIwZm9vZCUyMGJ1cmdlcnxlbnwxfHx8fDE3Nzg2MzQ2MTV8MA&ixlib=rb-4.1.0&q=80&w=400",
    variants: [
      { id: "sm", label: "Regular", priceAdjust: 0 },
      { id: "lg", label: "Large + Fries", priceAdjust: 12 },
      { id: "xl", label: "Meal Deal", priceAdjust: 18 },
    ],
  },
  {
    id: "m2",
    name: "Pepperoni Slice",
    restaurant: "Pizza Corner",
    price: 18,
    cuisine: "pizza",
    image: "https://images.unsplash.com/photo-1544982503-9f984c14501a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHNsaWNlfGVufDF8fHx8MTc3ODU3NDU4N3ww&ixlib=rb-4.1.0&q=80&w=400",
    variants: [
      { id: "1sl", label: "1 Slice", priceAdjust: 0 },
      { id: "2sl", label: "2 Slices", priceAdjust: 16 },
      { id: "wp",  label: "Whole Pizza", priceAdjust: 54 },
    ],
  },
  {
    id: "m3",
    name: "Avocado Chicken Salad",
    restaurant: "Green Bowls",
    price: 42,
    cuisine: "healthy",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxhZCUyMGJvd2x8ZW58MXx8fHwxNzc4NTA3NjkxfDA&ixlib=rb-4.1.0&q=80&w=400",
  },
  {
    id: "m4",
    name: "Spicy Beef Tacos",
    restaurant: "El Camino",
    price: 28,
    cuisine: "mexican",
    image: "https://images.unsplash.com/photo-1707604341704-74abdc25e52a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWNvJTIwbWV4aWNhbiUyMGZvb2R8ZW58MXx8fHwxNzc4NTczODg3fDA&ixlib=rb-4.1.0&q=80&w=400",
    variants: [
      { id: "2tc", label: "2 Tacos", priceAdjust: 0 },
      { id: "3tc", label: "3 Tacos", priceAdjust: 12 },
    ],
  },
  {
    id: "m5",
    name: "Crispy Fried Chicken",
    restaurant: "Cluck & Go",
    price: 45,
    cuisine: "burgers",
    image: "https://images.unsplash.com/photo-1670688866261-db6697858df8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllZCUyMGNoaWNrZW4lMjBidWNrZXR8ZW58MXx8fHwxNzc4NjUyMDE4fDA&ixlib=rb-4.1.0&q=80&w=400",
  },
  {
    id: "m6",
    name: "Salmon Sushi Roll",
    restaurant: "Tokyo Bites",
    price: 55,
    cuisine: "sushi",
    image: "https://images.unsplash.com/photo-1664882589261-498d42a9ad44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMHBsYXRlfGVufDF8fHx8MTc3ODY1MjAxOHww&ixlib=rb-4.1.0&q=80&w=400",
    variants: [
      { id: "6pc",  label: "6 Pieces",  priceAdjust: 0 },
      { id: "12pc", label: "12 Pieces", priceAdjust: 48 },
    ],
  },
  {
    id: "m7",
    name: "Iced Caramel Latte",
    restaurant: "Brew & Co.",
    price: 22,
    cuisine: "coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2VkJTIwbGF0dGV8ZW58MXx8fHwxNzc4NjUyMDIzfDA&ixlib=rb-4.1.0&q=80&w=400",
    variants: [
      { id: "hot",  label: "Hot",  priceAdjust: 0 },
      { id: "iced", label: "Iced", priceAdjust: 3 },
    ],
  },
  {
    id: "m8",
    name: "Veggie Power Bowl",
    restaurant: "Green Bowls",
    price: 38,
    cuisine: "healthy",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWdnaWUlMjBib3dsfGVufDF8fHx8MTc3ODY1MjAyM3ww&ixlib=rb-4.1.0&q=80&w=400",
  },
];

/* ─── Variant bottom sheet ─────────────────────────────── */
function VariantSheet({
  meal,
  onClose,
  onAdd,
}: {
  meal: Meal;
  onClose: () => void;
  onAdd: (variantId: string, variantLabel: string, priceAdjust: number, qty: number) => void;
}) {
  const [selectedVariant, setSelectedVariant] = useState<MealVariant>(meal.variants![0]);
  const [qty, setQty] = useState(1);
  const finalPrice = meal.price + selectedVariant.priceAdjust;

  const phoneRoot = document.getElementById("phone-frame-root");

  const sheet = (
    <div
      className="absolute inset-0 z-50 flex flex-col justify-end"
      style={{ background: "rgba(0,0,0,0.5)" }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="w-full bg-white flex flex-col"
        style={{ borderRadius: "14px 14px 0 0", maxHeight: "85%", overflowY: "auto" }}
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div style={{ width: 36, height: 4, background: "#E5E7EB", borderRadius: 99 }} />
        </div>

        {/* Meal preview */}
        <div className="flex items-center gap-3 px-5 py-4" style={{ borderBottom: "1px solid #F3F4F6" }}>
          <div style={{ width: 72, height: 72, borderRadius: 7, overflow: "hidden", background: "#E5E7EB", flexShrink: 0 }}>
            <ImageWithFallback src={meal.image} alt={meal.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <p style={{ fontSize: 16, fontWeight: 700, color: "#111827", margin: 0 }}>{meal.name}</p>
            <p style={{ fontSize: 13, color: "#6B7280", margin: "2px 0 0" }}>{meal.restaurant}</p>
            <p style={{ fontSize: 15, fontWeight: 800, color: BLUE, margin: "4px 0 0", display: "flex", alignItems: "center", gap: 3 }}>
              <RiyalSign size={13} color="blue" />{finalPrice}
            </p>
          </div>
          <button
            onClick={onClose}
            style={{ width: 32, height: 32, borderRadius: "50%", background: "#F3F4F6", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
          >
            <X size={16} color="#6B7280" />
          </button>
        </div>

        {/* Variants */}
        <div className="px-5 py-4" style={{ borderBottom: "1px solid #F3F4F6" }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: "#374151", marginBottom: 12 }}>Choose your option</p>
          <div className="flex flex-col gap-2">
            {meal.variants!.map(v => {
              const isSelected = selectedVariant.id === v.id;
              return (
                <button
                  key={v.id}
                  onClick={() => setSelectedVariant(v)}
                  className="flex items-center justify-between w-full px-4"
                  style={{
                    height: 52,
                    borderRadius: 7,
                    border: `1.5px solid ${isSelected ? BLUE : "#E5E7EB"}`,
                    background: isSelected ? `${BLUE}08` : "white",
                    cursor: "pointer",
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 600, color: isSelected ? BLUE : "#374151" }}>{v.label}</span>
                  <div className="flex items-center gap-3">
                    {v.priceAdjust > 0 && (
                      <span style={{ fontSize: 13, color: "#6B7280", display: "flex", alignItems: "center", gap: 2 }}>
                        +<RiyalSign size={11} color="gray" />{v.priceAdjust}
                      </span>
                    )}
                    <div
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        border: `2px solid ${isSelected ? BLUE : "#D1D5DB"}`,
                        background: isSelected ? BLUE : "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {isSelected && <Check size={11} color="white" strokeWidth={3} />}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quantity + Add */}
        <div className="px-5 py-4 flex items-center gap-3">
          <div className="flex items-center gap-1" style={{ border: `1.5px solid #E5E7EB`, borderRadius: 7, overflow: "hidden" }}>
            <button
              onClick={() => setQty(q => Math.max(1, q - 1))}
              style={{ width: 40, height: 44, background: "white", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <Minus size={16} color={BLUE} />
            </button>
            <span style={{ width: 36, textAlign: "center", fontSize: 16, fontWeight: 700, color: "#111827" }}>{qty}</span>
            <button
              onClick={() => setQty(q => q + 1)}
              style={{ width: 40, height: 44, background: "white", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <Plus size={16} color={BLUE} />
            </button>
          </div>
          <button
            onClick={() => onAdd(selectedVariant.id, selectedVariant.label, selectedVariant.priceAdjust, qty)}
            className="flex-1 flex items-center justify-center gap-2"
            style={{ height: 48, background: BLUE, borderRadius: 7, border: "none", cursor: "pointer", color: "white", fontSize: 15, fontWeight: 700 }}
          >
            Add to Cart · <RiyalSign size={13} color="white" />{(finalPrice * qty).toFixed(0)}
          </button>
        </div>
        {/* safe area */}
        <div style={{ height: 8 }} />
      </div>
    </div>
  );

  return phoneRoot ? createPortal(sheet, phoneRoot) : null;
}

/* ─── Meal card ────────────────────────────────────────── */
function MealCard({ meal, onAddVariant }: { meal: Meal; onAddVariant: (meal: Meal) => void }) {
  const { items, addItem, updateQuantity } = useFoodCart();
  const key = `${meal.id}-default`;
  const cartItem = items.find(i => i.key === key);
  const totalMealQty = items.filter(i => i.meal.id === meal.id).reduce((acc, i) => acc + i.quantity, 0);

  const handleAdd = () => {
    if (meal.variants?.length) {
      onAddVariant(meal);
    } else {
      addItem(meal, 1);
    }
  };

  return (
    <div
      className="flex flex-col overflow-hidden"
      style={{ background: "white", borderRadius: 7, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
    >
      <div style={{ height: 120, background: "#E5E7EB", position: "relative" }}>
        <ImageWithFallback src={meal.image} alt={meal.name} className="w-full h-full object-cover" />
        {totalMealQty > 0 && (
          <div
            className="absolute top-2 right-2 flex items-center justify-center"
            style={{ width: 20, height: 20, background: MINT, borderRadius: "50%", fontSize: 11, fontWeight: 800, color: BLUE }}
          >
            {totalMealQty}
          </div>
        )}
      </div>
      <div className="p-3 flex flex-col flex-1">
        <span style={{ fontSize: 11, color: "#6B7280", fontWeight: 500, marginBottom: 2 }}>{meal.restaurant}</span>
        <span style={{ fontSize: 14, fontWeight: 700, color: "#111827", lineHeight: 1.3, marginBottom: 8, flex: 1 }}>{meal.name}</span>
        {meal.variants?.length && (
          <span style={{ fontSize: 10, color: VIBRANCY, fontWeight: 600, marginBottom: 6 }}>
            {meal.variants.length} options
          </span>
        )}
        <div className="flex items-center justify-between mt-auto">
          <span style={{ fontSize: 15, fontWeight: 800, color: BLUE, display: "inline-flex", alignItems: "center", gap: 3 }}>
            <RiyalSign size={13} color="blue" />{meal.price}
          </span>

          {/* No variants and item already in cart → stepper */}
          {!meal.variants?.length && cartItem ? (
            <div className="flex items-center" style={{ border: `1.5px solid ${BLUE}`, borderRadius: 7, overflow: "hidden" }}>
              <button
                onClick={() => updateQuantity(key, cartItem.quantity - 1)}
                aria-label="Decrease quantity"
                style={{ width: 28, height: 28, background: "white", border: "none", borderRight: `1.5px solid ${BLUE}40`, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <Minus size={12} color={BLUE} />
              </button>
              <span style={{ width: 28, textAlign: "center", fontSize: 13, fontWeight: 700, color: BLUE }}>{cartItem.quantity}</span>
              <button
                onClick={() => updateQuantity(key, cartItem.quantity + 1)}
                aria-label="Increase quantity"
                style={{ width: 28, height: 28, background: BLUE, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <Plus size={12} color="white" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              className="flex items-center justify-center gap-1 px-3"
              style={{ height: 32, background: BLUE, borderRadius: 7, border: "none", cursor: "pointer", color: "white", fontSize: 13, fontWeight: 600 }}
            >
              <Plus size={13} color="white" />
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Main screen ──────────────────────────────────────── */
export function FoodScreen() {
  const navigate = useNavigate();
  const { totalItems } = useFoodCart();

  const [selectedCuisine, setSelectedCuisine] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [variantMeal, setVariantMeal] = useState<Meal | null>(null);

  const { addItem } = useFoodCart();

  const filtered = MEALS.filter(m => {
    const matchesCuisine = selectedCuisine === "all" || m.cuisine === selectedCuisine;
    const matchesSearch =
      !searchText ||
      m.name.toLowerCase().includes(searchText.toLowerCase()) ||
      m.restaurant.toLowerCase().includes(searchText.toLowerCase());
    return matchesCuisine && matchesSearch;
  });

  const handleVariantAdd = (variantId: string, variantLabel: string, priceAdjust: number, qty: number) => {
    if (!variantMeal) return;
    addItem(variantMeal, qty, variantId, variantLabel, priceAdjust);
    setVariantMeal(null);
  };

  return (
    <div className="flex flex-col min-h-full" style={{ background: "#F0F2FA", fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <div
        className="shrink-0 flex items-center justify-between px-4 py-4"
        style={{ background: BLUE, position: "sticky", top: 0, zIndex: 20 }}
      >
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
            Food Court
          </h1>
        </div>

        {/* Cart button */}
        <button
          type="button"
          onClick={() => navigate("/food/cart")}
          aria-label="View cart"
          className="flex items-center justify-center"
          style={{ width: 40, height: 40, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", cursor: "pointer", borderRadius: 7, position: "relative" }}
        >
          <ShoppingCart size={20} color="white" />
          {totalItems > 0 && (
            <span
              className="absolute flex items-center justify-center"
              style={{
                top: -6, right: -6,
                width: 18, height: 18,
                background: MINT,
                borderRadius: "50%",
                fontSize: 10,
                fontWeight: 800,
                color: BLUE,
                border: `2px solid ${BLUE}`,
              }}
            >
              {totalItems > 9 ? "9+" : totalItems}
            </span>
          )}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-8">
        {/* Search */}
        <div className="px-4 py-4" style={{ background: "white" }}>
          <div
            className="flex items-center gap-2 px-3"
            style={{
              height: 48,
              background: "#FFFFFF",
              borderRadius: 10,
              border: `1.5px solid ${isSearchFocused ? BLUE : "#D1D5DB"}`,
              boxShadow: "none",
              transition: "border-color 120ms ease",
            }}
          >
            <Search size={18} color={isSearchFocused ? BLUE : "#9CA3AF"} />
            <input
              type="text"
              placeholder="Search food, restaurants..."
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              className="flex-1 bg-transparent border-none outline-none focus:outline-none focus:ring-0"
              style={{
                fontSize: 15,
                color: "#111827",
                border: "none",
                outline: "none",
                boxShadow: "none",
                WebkitAppearance: "none",
                appearance: "none",
              }}
            />
            {searchText ? (
              <button
                type="button"
                aria-label="Clear search"
                onMouseDown={e => e.preventDefault()}
                onClick={() => setSearchText("")}
                style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex" }}
              >
                <X size={16} color="#9CA3AF" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Cuisines */}
        <div className="py-4" style={{ background: "white", marginBottom: 10 }}>
          <div className="px-4 mb-3">
            <h2 style={{ fontSize: 15, fontWeight: 700, color: BLUE, fontFamily: "Readex Pro, Inter, sans-serif", margin: 0 }}>
              Cuisines
            </h2>
          </div>
          <div
            className="overflow-x-auto no-scrollbar"
            style={{ scrollSnapType: "x mandatory" }}
          >
            <div className="flex px-4" style={{ gap: 16, width: "max-content" }}>
              {CUISINES.map(c => {
                const isSelected = selectedCuisine === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCuisine(c.id)}
                    className="flex flex-col items-center"
                    style={{ gap: 7, background: "none", border: "none", cursor: "pointer", scrollSnapAlign: "start", padding: 0 }}
                  >
                    {/* Outer ring — fixed 72×72, only background changes — no layout shift */}
                    <div
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: "50%",
                        padding: 4,
                        background: isSelected
                          ? `linear-gradient(135deg, ${MINT}, ${VIBRANCY})`
                          : "#EAECF4",
                        flexShrink: 0,
                        transition: "background 0.2s",
                      }}
                    >
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          borderRadius: "50%",
                          overflow: "hidden",
                          background: isSelected ? "white" : "#F8F9FC",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          border: "2px solid white",
                          boxSizing: "border-box",
                        }}
                      >
                        {c.id === "all" ? (
                          <Utensils size={26} color={isSelected ? BLUE : "#9CA3AF"} strokeWidth={1.8} />
                        ) : (
                          <ImageWithFallback src={c.image} alt={c.name} className="w-full h-full object-cover" />
                        )}
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: isSelected ? 700 : 500,
                        color: isSelected ? BLUE : "#6B7280",
                        transition: "color 0.15s",
                      }}
                    >
                      {c.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Meals Grid */}
        <div className="px-4 py-4">
          <h2 style={{ fontSize: 15, fontWeight: 700, color: BLUE, fontFamily: "Readex Pro, Inter, sans-serif", margin: "0 0 14px" }}>
            {selectedCuisine === "all" ? "Popular near you" : CUISINES.find(c => c.id === selectedCuisine)?.name}
            {filtered.length > 0 && <span style={{ fontWeight: 400, color: "#9CA3AF", fontSize: 13 }}> · {filtered.length} items</span>}
          </h2>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center py-12">
              <span style={{ fontSize: 36, marginBottom: 12 }}>🔍</span>
              <p style={{ fontSize: 15, color: "#6B7280", textAlign: "center" }}>No results found</p>
              <p style={{ fontSize: 13, color: "#9CA3AF", textAlign: "center", marginTop: 4 }}>Try a different search or cuisine</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {filtered.map(meal => (
                <MealCard key={meal.id} meal={meal} onAddVariant={setVariantMeal} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Floating cart bar */}
      {totalItems > 0 && (
        <div className="px-4 pb-4" style={{ position: "sticky", bottom: 0, background: "transparent", pointerEvents: "none" }}>
          <button
            onClick={() => navigate("/food/cart")}
            className="w-full flex items-center justify-between px-4"
            style={{
              height: 52,
              background: BLUE,
              borderRadius: 7,
              border: "none",
              cursor: "pointer",
              pointerEvents: "all",
              boxShadow: "0 4px 20px rgba(0,16,129,0.35)",
            }}
          >
            <span
              className="flex items-center justify-center"
              style={{ width: 24, height: 24, background: MINT, borderRadius: 5, fontSize: 12, fontWeight: 800, color: BLUE }}
            >
              {totalItems}
            </span>
            <span style={{ fontSize: 15, fontWeight: 700, color: "white" }}>View Cart</span>
            <ShoppingCart size={18} color="white" />
          </button>
        </div>
      )}

      {/* Variant sheet overlay */}
      {variantMeal && (
        <VariantSheet
          meal={variantMeal}
          onClose={() => setVariantMeal(null)}
          onAdd={handleVariantAdd}
        />
      )}
    </div>
  );
}
