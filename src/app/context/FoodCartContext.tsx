import { createContext, useContext, useState, ReactNode } from "react";

export type MealVariant = {
  id: string;
  label: string;
  priceAdjust: number;
};

export type Meal = {
  id: string;
  name: string;
  restaurant: string;
  price: number;
  image: string;
  cuisine: string;
  variants?: MealVariant[];
};

export type CartItem = {
  key: string;
  meal: Meal;
  quantity: number;
  variantId?: string;
  variantLabel?: string;
  unitPrice: number;
};

interface FoodCartContextType {
  items: CartItem[];
  addItem: (meal: Meal, quantity: number, variantId?: string, variantLabel?: string, priceAdjust?: number) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const FoodCartContext = createContext<FoodCartContextType | null>(null);

export function FoodCartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (
    meal: Meal,
    quantity = 1,
    variantId?: string,
    variantLabel?: string,
    priceAdjust = 0,
  ) => {
    const key = `${meal.id}-${variantId ?? "default"}`;
    setItems(prev => {
      const existing = prev.find(i => i.key === key);
      if (existing) {
        return prev.map(i =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i,
        );
      }
      return [
        ...prev,
        { key, meal, quantity, variantId, variantLabel, unitPrice: meal.price + priceAdjust },
      ];
    });
  };

  const updateQuantity = (key: string, quantity: number) => {
    setItems(prev =>
      quantity <= 0
        ? prev.filter(i => i.key !== key)
        : prev.map(i => (i.key === key ? { ...i, quantity } : i)),
    );
  };

  const removeItem = (key: string) => {
    setItems(prev => prev.filter(i => i.key !== key));
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((acc, i) => acc + i.quantity, 0);
  const totalPrice = items.reduce((acc, i) => acc + i.unitPrice * i.quantity, 0);

  return (
    <FoodCartContext.Provider
      value={{ items, addItem, updateQuantity, removeItem, clearCart, totalItems, totalPrice }}
    >
      {children}
    </FoodCartContext.Provider>
  );
}

export function useFoodCart() {
  const ctx = useContext(FoodCartContext);
  if (!ctx) throw new Error("useFoodCart must be used within FoodCartProvider");
  return ctx;
}
