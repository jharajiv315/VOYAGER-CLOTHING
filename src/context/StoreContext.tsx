"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";
import { Product, getPriceForSize } from "@/data/catalog";

export interface CartItem {
  product: Product;
  size: string;
  colorName: string;
  colorImage: string;
  unitPrice: number;
  quantity: number;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  cartOpen: boolean;
  wishlistOpen: boolean;
  searchOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  addToCart: (
    product: Product,
    size: string,
    quantity?: number,
    colorName?: string,
    colorImage?: string,
    unitPrice?: number
  ) => void;
  removeFromCart: (productId: string, size: string, colorName?: string) => void;
  updateQuantity: (
    productId: string,
    size: string,
    delta: number,
    colorName?: string
  ) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  cartCount: number;
  cartSubtotal: number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("voyager_cart_v3");
      const savedWish = localStorage.getItem("voyager_wishlist_v1");
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWish) setWishlist(JSON.parse(savedWish));
    } catch {
      // Ignore storage failures
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("voyager_cart_v3", JSON.stringify(cart));
      localStorage.setItem("voyager_wishlist_v1", JSON.stringify(wishlist));
    } catch {
      // Ignore storage failures
    }
  }, [cart, wishlist, hydrated]);

  const addToCart = useCallback(
    (
      product: Product,
      size: string,
      quantity = 1,
      colorName?: string,
      colorImage?: string,
      unitPrice?: number
    ) => {
      const resolvedColor = colorName || product.color;
      const resolvedImage = colorImage || product.image;
      const resolvedPrice = unitPrice ?? getPriceForSize(product.price, size);

      setCart((prev) => {
        const idx = prev.findIndex(
          (item) =>
            item.product.id === product.id &&
            item.size === size &&
            item.colorName === resolvedColor
        );
        if (idx > -1) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: updated[idx].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            product,
            size,
            colorName: resolvedColor,
            colorImage: resolvedImage,
            unitPrice: resolvedPrice,
            quantity,
          },
        ];
      });
      setCartOpen(true);
    },
    []
  );

  const removeFromCart = useCallback(
    (productId: string, size: string, colorName?: string) => {
      setCart((prev) =>
        prev.filter(
          (item) =>
            !(
              item.product.id === productId &&
              item.size === size &&
              (!colorName || item.colorName === colorName)
            )
        )
      );
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: string, size: string, delta: number, colorName?: string) => {
      setCart((prev) =>
        prev
          .map((item) => {
            if (
              item.product.id === productId &&
              item.size === size &&
              (!colorName || item.colorName === colorName)
            ) {
              const nextQty = item.quantity + delta;
              return nextQty > 0 ? { ...item, quantity: nextQty } : null;
            }
            return item;
          })
          .filter(Boolean) as CartItem[]
      );
    },
    []
  );

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce(
        (acc, item) =>
          acc + (item.unitPrice ?? item.product.price) * item.quantity,
        0
      ),
    [cart]
  );

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      cartOpen,
      wishlistOpen,
      searchOpen,
      setCartOpen,
      setWishlistOpen,
      setSearchOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      cartCount,
      cartSubtotal,
    }),
    [
      cart,
      wishlist,
      cartOpen,
      wishlistOpen,
      searchOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      cartCount,
      cartSubtotal,
    ]
  );

  return (
    <MotionConfig reducedMotion="user">
      <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
    </MotionConfig>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
