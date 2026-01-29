"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { type MenuItem } from '@/lib/menu-data';

export type Language = 'en' | 'es' | 'pt' | 'fr' | 'zh' | 'ru' | 'ko';
export type Currency = 'MXN' | 'USD' | 'EUR' | 'BRL' | 'CNY' | 'RUB' | 'KRW';

export interface CartItem extends MenuItem {
  quantity: number;
}

interface AppContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  cart: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  formatCurrency: (amount: number, currency: Currency) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const exchangeRates = {
  MXN: 1,
  USD: 1 / 18,
  EUR: 1 / 20,
  BRL: 1 / 3.5,
  CNY: 1 / 2.5,
  RUB: 1 / 0.2,
  KRW: 1 / 0.013,
};

const languageLocales: Record<Language, string> = {
  en: 'en-US',
  es: 'es-MX',
  pt: 'pt-BR',
  zh: 'zh-CN',
  ru: 'ru-RU',
  fr: 'fr-FR',
  ko: 'ko-KR'
};


export const AppContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('es');
  const [currency, setCurrency] = useState<Currency>('MXN');
  const [cart, setCart] = useState<CartItem[]>([]);
  
  // A guard to ensure we are on the client before using browser-specific APIs
  const [isClient, setIsClient] = useState(false)
  useEffect(() => {
    setIsClient(true)
  }, [])

  const addToCart = (item: MenuItem) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
  };
  
  const updateCartQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };
  
  const formatCurrency = (amount: number, currency: Currency) => {
    if (!isClient) return '...'; // Return a placeholder during SSR
    
    const convertedAmount = amount * exchangeRates[currency];
    return new Intl.NumberFormat(languageLocales[language], {
      style: 'currency',
      currency: currency,
    }).format(convertedAmount);
  };

  const value = {
    language,
    setLanguage,
    currency,
    setCurrency,
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    getCartTotal,
    formatCurrency,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppContextProvider');
  }
  return context;
};
