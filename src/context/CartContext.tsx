import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartItem, CartCustomization, Product } from "../types";
import { getProductById } from "../data/products";
import { getPriceForQuantity } from "../data/products";
import { calculateDeliveryCharge } from "../utils/format";

const CART_KEY = "tapbridge_cart";
const MAX_QUANTITY = 50;

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  deliveryCharge: number;
  total: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (
    product: Product,
    quantity: number,
    selectedVariations?: Record<string, string>,
    customization?: CartCustomization
  ) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  removeItem: (cartItemId: string) => void;
  clearCart: () => void;
  getLineTotal: (item: CartItem) => number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const loadCart = (): CartItem[] => {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        typeof item?.cartItemId === "string" &&
        typeof item?.productId === "string" &&
        Number.isInteger(item?.quantity) &&
        item.quantity > 0 &&
        item.quantity <= MAX_QUANTITY &&
        !!getProductById(item.productId)
    );
  } catch {
    return [];
  }
};

const customizationSignature = (c?: CartCustomization) =>
  c
    ? [c.businessName, c.reviewUrl, c.templateId, c.logoDataUrl ? "logo" : ""].join("|")
    : "";

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(loadCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      // Storage can be full or unavailable (e.g. private mode). The cart still
      // works in memory for this session without pretending it was persisted.
    }
  }, [items]);

  const getLineTotal = useCallback((item: CartItem) => {
    const product = getProductById(item.productId);
    if (!product) return 0;
    return getPriceForQuantity(product, item.quantity);
  }, []);

  const addItem: CartContextValue["addItem"] = useCallback(
    (product, quantity, selectedVariations, customization) => {
      const safeQuantity = Math.min(Math.max(1, Math.floor(quantity)), MAX_QUANTITY);
      setItems((prev) => {
        const signature = customizationSignature(customization);
        const variationsKey = JSON.stringify(selectedVariations ?? {});
        const existing = prev.find(
          (item) =>
            item.productId === product.id &&
            JSON.stringify(item.selectedVariations ?? {}) === variationsKey &&
            customizationSignature(item.customization) === signature
        );
        if (existing) {
          return prev.map((item) =>
            item.cartItemId === existing.cartItemId
              ? {
                  ...item,
                  quantity: Math.min(item.quantity + safeQuantity, MAX_QUANTITY),
                }
              : item
          );
        }
        const newItem: CartItem = {
          cartItemId: `ci_${Date.now().toString(36)}_${Math.random()
            .toString(36)
            .slice(2, 7)}`,
          productId: product.id,
          quantity: safeQuantity,
          selectedVariations,
          customization,
          unitPrice: Math.round(
            getPriceForQuantity(product, safeQuantity) / safeQuantity
          ),
        };
        return [...prev, newItem];
      });
      setIsCartOpen(true);
    },
    []
  );

  const updateQuantity = useCallback((cartItemId: string, quantity: number) => {
    const safe = Math.floor(quantity);
    if (!Number.isFinite(safe)) return;
    setItems((prev) => {
      if (safe <= 0) {
        return prev.filter((item) => item.cartItemId !== cartItemId);
      }
      return prev.map((item) =>
        item.cartItemId === cartItemId
          ? { ...item, quantity: Math.min(safe, MAX_QUANTITY) }
          : item
      );
    });
  }, []);

  const removeItem = useCallback((cartItemId: string) => {
    setItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + getLineTotal(item), 0),
    [items, getLineTotal]
  );
  const deliveryCharge = useMemo(
    () => calculateDeliveryCharge(subtotal),
    [subtotal]
  );

  const value: CartContextValue = {
    items,
    totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal,
    deliveryCharge,
    total: subtotal + deliveryCharge,
    isCartOpen,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    getLineTotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};