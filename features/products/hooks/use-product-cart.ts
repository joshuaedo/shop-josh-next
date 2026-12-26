import { useEffect, useState } from 'react';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { ProductCard } from '@/lib/catalogue';
import { toast } from '@/hooks/use-toast';

export type CartItem = ProductCard & { quantity: number };

interface ProductCartShop {
  items: CartItem[];
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  addItem: (product: ProductCard) => void;
  changeQuantity: (id: string, by: number) => void;
  removeItem: (id: string) => void;
  removeAll: () => void;
}

const useProductCart = create(
  persist<ProductCartShop, [], [], Pick<ProductCartShop, 'items'>>(
    (set, get) => ({
      items: [],
      isOpen: false,
      setIsOpen: (isOpen) => set({ isOpen }),
      addItem: ({ id, name, slug, price, category, images }) => {
        if (get().items.some((item) => item.id === id)) {
          toast({ title: 'Product already in cart' });
          return;
        }
        const item = { id, name, slug, price, category, images, quantity: 1 };
        set({ items: [...get().items, item] });
        toast({ title: 'Product added to cart' });
      },
      changeQuantity: (id, by) =>
        set({
          items: get().items.map((item) =>
            item.id === id
              ? { ...item, quantity: Math.max(1, item.quantity + by) }
              : item
          ),
        }),
      removeItem: (id) =>
        set({ items: get().items.filter((item) => item.id !== id) }),
      removeAll: () => set({ items: [] }),
    }),
    {
      name: 'product-cart-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: ({ items }) => ({ items }),
    }
  )
);

/** The saved cart, empty until the page is running so it matches the built page. */
export const useCartItems = () => {
  const items = useProductCart((state) => state.items);
  const [isReady, setIsReady] = useState(false);
  useEffect(() => setIsReady(true), []);
  return isReady ? items : [];
};

export default useProductCart;
