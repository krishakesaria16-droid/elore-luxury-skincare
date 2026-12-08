import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem, Product } from '../types';

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  couponCode: string | null;
  discountRate: number;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  total: number;
  totalItems: number;
  freeShippingThreshold: number;
  lastAddedProduct: Product | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (product: Product, quantity?: number, openOnAdd?: boolean) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { valid: boolean; message: string };
  removeCoupon: () => void;
}

const CART_STORAGE_KEY = 'elore_cart_v1';
const COUPON_STORAGE_KEY = 'elore_coupon_v1';
const FREE_SHIPPING_THRESHOLD = 2999;
const STANDARD_SHIPPING = 199;

const DEMO_COUPONS: Record<string, number> = {
  ELORE10: 0.1,
  RITUAL15: 0.15,
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [couponCode, setCouponCode] = useState<string | null>(() => {
    try {
      return localStorage.getItem(COUPON_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastAddedProduct, setLastAddedProduct] = useState<Product | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    try {
      if (couponCode) {
        localStorage.setItem(COUPON_STORAGE_KEY, couponCode);
      } else {
        localStorage.removeItem(COUPON_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [couponCode]);

  const addToCart = (product: Product, quantity = 1, openOnAdd = true) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    setLastAddedProduct(product);
    if (openOnAdd) setIsDrawerOpen(true);
    window.setTimeout(() => setLastAddedProduct(null), 2600);
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: Math.min(10, quantity) }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    setCouponCode(null);
  };

  const applyCoupon = (rawCode: string) => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      return { valid: false, message: 'Please enter a privilege code.' };
    }
    if (DEMO_COUPONS[normalized]) {
      setCouponCode(normalized);
      const pct = Math.round(DEMO_COUPONS[normalized] * 100);
      return {
        valid: true,
        message: `Sample code ${normalized} applied (${pct}% privilege).`,
      };
    }
    return {
      valid: false,
      message: 'Invalid code. Try demo code ELORE10 or RITUAL15.',
    };
  };

  const removeCoupon = () => setCouponCode(null);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const discountRate = couponCode ? DEMO_COUPONS[couponCode] ?? 0 : 0;
  const discountAmount = Math.round(subtotal * discountRate);
  const netSubtotal = Math.max(0, subtotal - discountAmount);
  const shippingFee =
    items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
  const total = netSubtotal + shippingFee;
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        couponCode,
        discountRate,
        subtotal,
        discountAmount,
        shippingFee,
        total,
        totalItems,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        lastAddedProduct,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
