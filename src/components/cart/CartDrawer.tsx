import { useEffect } from "react";
import { ArrowRight, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { getProductById } from "../../data/products";
import { formatINR } from "../../utils/format";
import { Button, EmptyState, QuantitySelector } from "../common";

export const CartDrawer = () => {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    subtotal,
    deliveryCharge,
    total,
    getLineTotal,
  } = useCart();

  useEffect(() => {
    document.body.style.overflow = isCartOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeCart]);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <button
        type="button"
        aria-label="Close cart"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={closeCart}
      />
      <aside className="drawer-enter absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0a0a0c] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/8 px-5 py-5">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-5 w-5 text-zinc-300" />
            <h2 className="text-base font-semibold text-white">Your Cart</h2>
            <span className="text-xs text-zinc-500">
              ({items.length} {items.length === 1 ? "item" : "items"})
            </span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 overflow-y-auto p-5">
            <EmptyState
              icon={<ShoppingBag className="h-6 w-6" />}
              title="Your cart is empty"
              description="Explore our NFC + QR products and add your customized product to get started."
              action={
                <Button to="/shop" onClick={closeCart}>
                  Explore Products
                </Button>
              }
            />
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {items.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <div
                    key={item.cartItemId}
                    className="rounded-2xl border border-white/8 bg-white/[0.02] p-4"
                  >
                    <div className="flex gap-4">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-20 w-20 shrink-0 rounded-xl object-cover"
                        loading="lazy"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-medium text-white">
                              {product.name}
                            </h3>
                            {item.selectedVariations &&
                              Object.entries(item.selectedVariations).map(
                                ([key, value]) => (
                                  <p key={key} className="mt-0.5 text-xs capitalize text-zinc-500">
                                    {key}: {value}
                                  </p>
                                )
                              )}
                            {item.customization?.businessName && (
                              <p className="mt-0.5 truncate text-xs text-zinc-500">
                                For: {item.customization.businessName}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.cartItemId)}
                            aria-label={`Remove ${product.name}`}
                            className="text-zinc-600 transition hover:text-red-400"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-3 flex items-center justify-between gap-2">
                          <QuantitySelector
                            size="sm"
                            value={item.quantity}
                            onChange={(q) => updateQuantity(item.cartItemId, q)}
                          />
                          <span className="text-sm font-semibold text-white">
                            {formatINR(getLineTotal(item))}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-white/8 p-5">
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between text-zinc-400">
                  <dt>Subtotal</dt>
                  <dd className="text-zinc-200">{formatINR(subtotal)}</dd>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <dt>Delivery</dt>
                  <dd className="text-zinc-200">
                    {deliveryCharge === 0 ? "Free" : formatINR(deliveryCharge)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-white/8 pt-3 text-base font-semibold text-white">
                  <dt>Total</dt>
                  <dd>{formatINR(total)}</dd>
                </div>
              </dl>
              <Button to="/checkout" fullWidth className="mt-5" onClick={closeCart}>
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </Button>
              <button
                type="button"
                onClick={closeCart}
                className="mt-3 w-full text-center text-xs text-zinc-500 transition hover:text-white"
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
};

