"use client";

import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState({});

  function addToCart(product, qty = 1) {
    setCart(prev => {
      const entry = prev[product.id] || { product, qty: 0 };
      return { ...prev, [product.id]: { product, qty: entry.qty + qty } };
    });
  }

  function removeFromCart(productId, qty = 1) {
    setCart(prev => {
      const entry = prev[productId];
      if (!entry) return prev;
      const newQty = entry.qty - qty;
      if (newQty > 0) {
        return { ...prev, [productId]: { ...entry, qty: newQty } };
      } else {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
    });
  }

  function clearCart() {
    setCart({});
  }

  const total = Object.values(cart).reduce(
    (acc, e) => acc + e.product.price * e.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart, total }}
    >
      {children}
    </CartContext.Provider>
  );
}
