"use client";

import React, { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Artwork, CartItem } from "@/types";

interface CartContextValue {
  items:       CartItem[];
  total:       number;
  count:       number;
  isOpen:      boolean;
  add:         (artwork: Artwork) => void;
  remove:      (id: string) => void;
  clear:       () => void;
  openCart:    () => void;
  closeCart:   () => void;
  has:         (id: string) => boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items,  setItems]  = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const add = useCallback((artwork: Artwork) => {
    setItems((prev) => {
      if (prev.find((i) => i.artwork.id === artwork.id)) return prev;
      return [...prev, { artwork, quantity: 1 }];
    });
    setIsOpen(true);
  }, []);

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.artwork.id !== id));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const has = useCallback((id: string) => items.some((i) => i.artwork.id === id), [items]);

  const total = items.reduce((sum, i) => sum + i.artwork.price, 0);
  const count = items.length;

  return (
    <CartContext.Provider value={{
      items, total, count, isOpen,
      add, remove, clear,
      openCart:  () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      has,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
