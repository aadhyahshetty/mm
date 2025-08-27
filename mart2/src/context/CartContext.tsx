import { createContext, useContext, useState, ReactNode } from "react";
import type { Product } from "../data/products";

type CartItem = {
  product: Product;
  qty: number;
};

type CartContextType = {
  items: CartItem[];
  addToCart: (product: Product, qty?: number) => void;
  add: (product: Product, qty?: number) => void;   // alias for ProductCard
  remove: (id: number) => void;
  change: (id: number, qty: number) => void;
  clear: () => void;
  total: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (product: Product, qty: number = 1) => {
    setItems((prev) => {
      const found = prev.find((ci) => ci.product.id === product.id);
      if (found) {
        return prev.map((ci) =>
          ci.product.id === product.id ? { ...ci, qty: ci.qty + qty } : ci
        );
      }
      return [...prev, { product, qty }];
    });
  };

  const add = addToCart; // ✅ alias

  const remove = (id: number) =>
    setItems((prev) => prev.filter((ci) => ci.product.id !== id));

  const change = (id: number, qty: number) =>
    setItems((prev) =>
      prev.map((ci) =>
        ci.product.id === id ? { ...ci, qty } : ci
      )
    );

  const clear = () => setItems([]);

  const total = items.reduce((sum, ci) => sum + ci.product.price * ci.qty, 0);

  return (
    <CartContext.Provider
      value={{ items, addToCart, add, remove, change, clear, total }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
