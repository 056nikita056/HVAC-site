"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";

import { useCartStore } from "@/store/cartStore";

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  useEffect(() => {
    if (useCartStore.persist.hasHydrated()) {
      return;
    }

    void useCartStore.persist.rehydrate();
  }, []);

  return <>{children}</>;
}
