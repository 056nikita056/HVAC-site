import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

export interface CartItem {
  productId: number;
  slug: string;
  name: string;
  imageUrl: string;
  price: number;
  priceWithInstall: number;
  withInstallation: boolean;
  quantity: number;
}

export type CartProduct = Omit<CartItem, "quantity" | "withInstallation"> & {
  quantity?: number;
};

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: CartProduct, withInstallation: boolean) => void;
  removeItem: (productId: number, withInstallation: boolean) => void;
  updateQuantity: (
    productId: number,
    withInstallation: boolean,
    quantity: number
  ) => void;
  toggleInstallation: (productId: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

const findCartItemIndex = (
  items: CartItem[],
  productId: number,
  withInstallation: boolean
) =>
  items.findIndex(
    (item) =>
      item.productId === productId && item.withInstallation === withInstallation
  );

export const useCartStore = create<CartState>()(
  persist(
    immer((set) => ({
      items: [],
      isOpen: false,
      addItem: (product, withInstallation) =>
        set((state) => {
          const quantity = product.quantity ?? 1;
          const existingIndex = findCartItemIndex(
            state.items,
            product.productId,
            withInstallation
          );

          if (existingIndex >= 0) {
            state.items[existingIndex].quantity += quantity;
            return;
          }

          state.items.push({
            ...product,
            withInstallation,
            quantity
          });
        }),
      removeItem: (productId, withInstallation) =>
        set((state) => {
          state.items = state.items.filter(
            (item) =>
              item.productId !== productId ||
              item.withInstallation !== withInstallation
          );
        }),
      updateQuantity: (productId, withInstallation, quantity) =>
        set((state) => {
          const itemIndex = findCartItemIndex(
            state.items,
            productId,
            withInstallation
          );

          if (itemIndex < 0) {
            return;
          }

          if (quantity <= 0) {
            state.items.splice(itemIndex, 1);
            return;
          }

          state.items[itemIndex].quantity = quantity;
        }),
      toggleInstallation: (productId) =>
        set((state) => {
          const itemIndex = state.items.findIndex(
            (item) => item.productId === productId
          );

          if (itemIndex < 0) {
            return;
          }

          const item = state.items[itemIndex];
          const nextWithInstallation = !item.withInstallation;
          const targetIndex = findCartItemIndex(
            state.items,
            productId,
            nextWithInstallation
          );

          if (targetIndex >= 0) {
            state.items[targetIndex].quantity += item.quantity;
            state.items.splice(itemIndex, 1);
            return;
          }

          item.withInstallation = nextWithInstallation;
        }),
      clearCart: () =>
        set((state) => {
          state.items = [];
        }),
      openCart: () =>
        set((state) => {
          state.isOpen = true;
        }),
      closeCart: () =>
        set((state) => {
          state.isOpen = false;
        })
    })),
    {
      name: "klimat72_cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items
      }),
      skipHydration: true
    }
  )
);

export const cartSelectors = {
  totalItems: (state: CartState) =>
    state.items.reduce((total, item) => total + item.quantity, 0),
  totalPrice: (state: CartState) =>
    state.items.reduce(
      (total, item) =>
        total +
        (item.withInstallation ? item.priceWithInstall : item.price) *
          item.quantity,
      0
    ),
  installationTotal: (state: CartState) =>
    state.items.reduce(
      (total, item) =>
        total +
        (item.withInstallation ? item.priceWithInstall - item.price : 0) *
          item.quantity,
      0
    )
};

export const useCartTotalItems = () =>
  useCartStore(cartSelectors.totalItems);

export const useCartTotalPrice = () =>
  useCartStore(cartSelectors.totalPrice);

export const useCartInstallationTotal = () =>
  useCartStore(cartSelectors.installationTotal);
