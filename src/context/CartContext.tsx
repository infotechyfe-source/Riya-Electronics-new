"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "./AuthContext";

type CartItem = {
  id: string;
  name: string;
  price: number;
  image?: string;
  quantity: number;
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (product: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, type: "inc" | "dec") => void;
  clearCart: () => void;
  total: number;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth(); // 🔥 IMPORTANT
  const [cart, setCart] = useState<CartItem[]>([]);

  // 🔹 Load cart
  useEffect(() => {
    const loadCart = async () => {
      if (user) {
        // ✅ Load from Supabase
        const { data } = await supabase
          .from("cart_items")
          .select("*")
          .eq("user_id", user.id);

        if (data) setCart(data);
      } else {
        // ✅ Load from localStorage
        const saved = localStorage.getItem("riya_cart");
        if (saved) setCart(JSON.parse(saved));
      }
    };

    loadCart();
  }, [user]);

  // 🔹 Save cart
  useEffect(() => {
    const saveCart = async () => {
      if (user) {
        // 🔥 Save to Supabase (replace all)
        await supabase.from("cart_items").delete().eq("user_id", user.id);

        if (cart.length > 0) {
          await supabase.from("cart_items").insert(
            cart.map((item) => ({
              ...item,
              user_id: user.id,
            }))
          );
        }
      } else {
        localStorage.setItem("riya_cart", JSON.stringify(cart));
      }
    };

    saveCart();
  }, [cart, user]);

  // 🔹 Add
  const addToCart = (product: Omit<CartItem, "quantity">) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // 🔹 Remove
  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // 🔹 Update qty
  const updateQuantity = (id: string, type: "inc" | "dec") => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const qty =
              type === "inc" ? item.quantity + 1 : item.quantity - 1;
            return { ...item, quantity: qty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  // 🔹 Clear
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("riya_cart");
  };

  // 🔹 Total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}