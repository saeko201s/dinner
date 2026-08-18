'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Dish, ExtraOption } from '@/data/menuData';

export interface CartItem {
  cartItemId: string;
  dish: Dish;
  quantity: number;
  cookingLevel?: string;
  selectedExtras: ExtraOption[];
  specialInstructions?: string;
  itemTotalPrice: number;
}

interface MenuContextType {
  cart: CartItem[];
  addToCart: (
    dish: Dish,
    quantity?: number,
    cookingLevel?: string,
    selectedExtras?: ExtraOption[],
    specialInstructions?: string
  ) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  clearCart: () => void;
  totalCartPrice: number;
  totalCartItemsCount: number;
  formatPrice: (priceInIqd: number) => string;
  favorites: string[];
  toggleFavorite: (dishId: string) => void;
  isFavorite: (dishId: string) => boolean;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const MenuProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Load favorites from localStorage
  useEffect(() => {
    try {
      const savedFavs = localStorage.getItem('lumiere_iq_favorites');
      if (savedFavs) setFavorites(JSON.parse(savedFavs));
    } catch {}
  }, []);

  const toggleFavorite = (dishId: string) => {
    setFavorites((prev) => {
      const updated = prev.includes(dishId)
        ? prev.filter((id) => id !== dishId)
        : [...prev, dishId];
      try {
        localStorage.setItem('lumiere_iq_favorites', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const isFavorite = (dishId: string) => favorites.includes(dishId);

  // Format price in Iraqi Dinar (IQD)
  const formatPrice = (priceInIqd: number): string => {
    return `${priceInIqd.toLocaleString('en-US')} د.ع`;
  };

  const addToCart = (
    dish: Dish,
    quantity = 1,
    cookingLevel?: string,
    selectedExtras: ExtraOption[] = [],
    specialInstructions = ''
  ) => {
    const extrasTotal = selectedExtras.reduce((sum, extra) => sum + extra.price, 0);
    const unitPrice = dish.price + extrasTotal;
    const itemTotalPrice = unitPrice * quantity;
    const cartItemId = `${dish.id}-${cookingLevel || 'default'}-${selectedExtras.map((e) => e.id).sort().join('_')}`;

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.cartItemId === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        const newQty = updated[existingIndex].quantity + quantity;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty,
          itemTotalPrice: unitPrice * newQty,
        };
        return updated;
      }
      return [
        ...prev,
        {
          cartItemId,
          dish,
          quantity,
          cookingLevel,
          selectedExtras,
          specialInstructions,
          itemTotalPrice,
        },
      ];
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.cartItemId === cartItemId) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null;
            const extrasTotal = item.selectedExtras.reduce((sum, extra) => sum + extra.price, 0);
            const unitPrice = item.dish.price + extrasTotal;
            return {
              ...item,
              quantity: newQty,
              itemTotalPrice: unitPrice * newQty,
            };
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null);
    });
  };

  const clearCart = () => setCart([]);

  const totalCartPrice = cart.reduce((sum, item) => sum + item.itemTotalPrice, 0);
  const totalCartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MenuContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalCartPrice,
        totalCartItemsCount,
        formatPrice,
        favorites,
        toggleFavorite,
        isFavorite,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};

export const useMenu = () => {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error('useMenu must be used within a MenuProvider');
  }
  return context;
};
