"use client";

import { createContext, useContext, useEffect, useMemo, useReducer } from "react";

const CartContext = createContext();

function cartReducer(state, action) {
  switch (action.type) {
    case "INITIALIZE":
      return action.payload || [];
    case "ADD": {
      const { product, quantity = 1 } = action.payload;
      const existing = state.find((item) => item.id === product.id);
      if (existing) {
        return state.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...state, { ...product, quantity }];
    }
    case "REMOVE":
      return state.filter((item) => item.id !== action.payload);
    case "UPDATE_QTY": {
      const { id, quantity } = action.payload;
      return state.map((item) => (item.id === id ? { ...item, quantity } : item));
    }
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("wb_cart_v1");
      if (raw) {
        dispatch({ type: "INITIALIZE", payload: JSON.parse(raw) });
      }
    } catch (err) {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("wb_cart_v1", JSON.stringify(cart));
    } catch (err) {
      // ignore
    }
  }, [cart]);

  const api = useMemo(() => {
    return {
      items: cart,
      addToCart: (product, quantity = 1) =>
        dispatch({ type: "ADD", payload: { product, quantity } }),
      removeFromCart: (id) => dispatch({ type: "REMOVE", payload: id }),
      updateQuantity: (id, quantity) =>
        dispatch({ type: "UPDATE_QTY", payload: { id, quantity } }),
      clearCart: () => dispatch({ type: "CLEAR" }),
      count: cart.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    };
  }, [cart]);

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}


